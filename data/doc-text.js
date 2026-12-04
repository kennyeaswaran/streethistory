// data/doc-text.js — reading and editing a DOCUMENT FILE as text, shared by
// utilities/documents-tool.html and tests/test-documents-tool.js. Pure
// functions, no DOM, no fs: loadable in the browser with a <script> tag and
// requirable in Node, the same arrangement as data/doc-geometry.js.
//
// A document file (documents/<id>/<id>.js) is hand-written JavaScript: section
// comments, notes broken across lines, a row explained by the comment above
// it. Those are worth as much as the data, so a tool that changes one row must
// not re-serialise the file. Everything here works on the SOURCE TEXT: find
// where each row sits, change the few characters that record a decision, and
// then prove, by evaluating the file before and after, that the document
// differs in exactly that one way. utilities/names-tool.html does the same for
// data/names.js; its header has the longer argument.
//
// What it can change today: one row's `confirmed` flag and its `confirmedOn`
// date (MODEL-SPEC §5.5), and a change row's stretch (its `scope`, `street`,
// `fromCross` and `toCross`, §5.6). Editing excerpts and the rest of a row is
// ROADMAP §2's "wanted later", and would be added here with the same proof.

(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.DocText = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // --- evaluating a document file -------------------------------------------
  // The same move the names tool and the map tool make: everything from
  // `module.exports =` on is one object literal.
  function evalDocument(text) {
    const k = text.indexOf("module.exports");
    if (k < 0) throw new Error("no module.exports in this file");
    const body = text.slice(k).replace(/^module\.exports\s*=\s*/, "").replace(/;\s*$/, "");
    return new Function("return (" + body + ")")();
  }

  // --- knowing what each character of the source is -------------------------
  // kind[i]: 0 code, 1 comment, 2 inside a string, 3 the quote that OPENS a
  // string. depth[i]: how many brackets are open before character i. Counted
  // from `from`, so depth 0 is "outside the exported object".
  //
  // A regular-expression literal would confuse this (its quotes and slashes
  // are not strings or comments). Document files are data and have none; if
  // one ever does, the edit below fails its own proof and nothing is written.
  function analyse(text, from) {
    const n = text.length, kind = new Uint8Array(n), depth = new Int16Array(n);
    let d = 0, i = from;
    while (i < n) {
      const ch = text[i], nx = text[i + 1];
      if (ch === "/" && nx === "/") {
        let e = text.indexOf("\n", i); if (e < 0) e = n;
        for (; i < e; i++) { kind[i] = 1; depth[i] = d; }
        continue;
      }
      if (ch === "/" && nx === "*") {
        let e = text.indexOf("*/", i + 2); e = e < 0 ? n : e + 2;
        for (; i < e; i++) { kind[i] = 1; depth[i] = d; }
        continue;
      }
      if (ch === '"' || ch === "'" || ch === "`") {
        kind[i] = 3; depth[i] = d; i++;
        while (i < n && text[i] !== ch) {
          if (text[i] === "\\") { kind[i] = 2; depth[i] = d; i++; }
          if (i < n) { kind[i] = 2; depth[i] = d; i++; }
        }
        if (i < n) { kind[i] = 2; depth[i] = d; i++; }   // the closing quote
        continue;
      }
      depth[i] = d;
      if (ch === "{" || ch === "[" || ch === "(") d++;
      else if (ch === "}" || ch === "]" || ch === ")") { d--; depth[i] = d; }
      i++;
    }
    return { kind, depth };
  }
  // A key written bare (rows:) starts in code; written quoted ("rows":) it
  // starts at an opening quote. Anything else is a word inside a comment or a
  // sentence, which is where "confirmed: false" also turns up in these files.
  const keyStartsHere = (a, i, text) =>
    a.kind[i] === 3 || (a.kind[i] === 0 && !/[\w$]/.test(text[i - 1] || ""));

  // --- where the rows are ---------------------------------------------------
  // -> { from, arrayOpen, arrayClose, rows: [{ start, end }] }, `end` exclusive.
  // The same for any top-level array of objects (`rows`, `excerpts`); the
  // items come back under the name `rows` whichever it is.
  function rowSpans(text) { return arraySpans(text, "rows"); }
  function arraySpans(text, key) {
    const from = text.indexOf("module.exports");
    if (from < 0) throw new Error("no module.exports in this file");
    const a = analyse(text, from);
    const re = new RegExp(`(["']?)${key}\\1\\s*:\\s*\\[`, "g");
    re.lastIndex = from;
    let m, open = -1, quoted = false;
    while ((m = re.exec(text))) {
      if (a.depth[m.index] === 1 && keyStartsHere(a, m.index, text)) { open = m.index + m[0].length - 1; quoted = !!m[1]; break; }
    }
    if (open < 0) throw new Error(`no \`${key}: [\` at the top level of the exported object`);
    const D = a.depth[open] + 1;          // depth of things directly inside the array
    const rows = [];
    let start = -1, close = -1;
    for (let i = open + 1; i < text.length; i++) {
      if (a.kind[i] !== 0) continue;
      const ch = text[i];
      if (ch === "{" && a.depth[i] === D) start = i;
      else if (ch === "}" && a.depth[i] === D && start >= 0) { rows.push({ start, end: i + 1 }); start = -1; }
      else if (ch === "]" && a.depth[i] === D - 1) { close = i; break; }
    }
    if (close < 0) throw new Error(`the ${key} array never closes`);
    return { from, arrayOpen: open, arrayClose: close, rows, quoted, _a: a };
  }

  // One direct property of one row: `key: value` where value is true, false,
  // null, a quoted string, or an object in braces (an end of a stretch given
  // as a point). -> { keyStart, valueStart, valueEnd, raw, quotedKey }
  const LITERAL = /(?:true|false|null|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/y;
  function findProp(text, spans, span, key) {
    const a = spans._a, D = a.depth[span.start] + 1;
    const re = new RegExp(`(["']?)${key}\\1\\s*:\\s*`, "g");
    re.lastIndex = span.start;
    let m;
    while ((m = re.exec(text)) && m.index < span.end) {
      if (a.depth[m.index] !== D || !keyStartsHere(a, m.index, text)) continue;
      // `confirmed` must not match the front of `confirmedOn`
      const afterKey = m.index + m[1].length + key.length;
      if (!m[1] && /[\w$]/.test(text[afterKey] || "")) continue;
      const valueStart = m.index + m[0].length;
      let valueEnd = -1;
      LITERAL.lastIndex = valueStart;
      const lit = LITERAL.exec(text);
      if (lit) valueEnd = valueStart + lit[0].length;
      else if (text[valueStart] === "{" && a.kind[valueStart] === 0) {
        // The brace that closes this one: the next `}` in code at its depth.
        for (let i = valueStart + 1; i < span.end; i++)
          if (a.kind[i] === 0 && text[i] === "}" && a.depth[i] === a.depth[valueStart]) { valueEnd = i + 1; break; }
      }
      if (valueEnd < 0) continue;          // a number, an array: not something this edits
      return { keyStart: m.index, valueStart, valueEnd, raw: text.slice(valueStart, valueEnd), quotedKey: !!m[1] };
    }
    return null;
  }

  // Key order does not matter to what a document SAYS, so comparisons ignore it.
  function stable(v) {
    if (Array.isArray(v)) return "[" + v.map(stable).join(",") + "]";
    if (v && typeof v === "object")
      return "{" + Object.keys(v).sort().map(k => JSON.stringify(k) + ":" + stable(v[k])).join(",") + "}";
    return JSON.stringify(v === undefined ? null : v);
  }

  // --- confirming one row ---------------------------------------------------
  // Returns the new text, or throws with a sentence a person can act on.
  // `value` true confirms (and records `date`, YYYY-MM-DD); false takes it back.
  //
  // THE PROOF, run before anything is returned:
  //   1. every byte outside this row's braces is unchanged;
  //   2. the file still evaluates;
  //   3. the document it evaluates to is the old one with this row's
  //      `confirmed` and `confirmedOn` changed, and nothing else.
  // A caller writes the result to disk only because all three held.
  function setConfirmed(text, index, value, date) {
    if (value && !/^\d{4}-\d{2}-\d{2}$/.test(date || "")) throw new Error("a confirmation needs its date, YYYY-MM-DD");
    const before = evalDocument(text);
    const spans = rowSpans(text);
    if (spans.rows.length !== (before.rows || []).length)
      throw new Error(`this file's rows could not be told apart in its source (found ${spans.rows.length}, ` +
                      `the document has ${(before.rows || []).length}) — edit it by hand`);
    const span = spans.rows[index];
    if (!span) throw new Error(`no row ${index} in this document`);
    const asked = (before.rows || [])[index];
    if (value && asked && asked.kind === "state" && asked.street == null)
      throw new Error("this row puts a name on a street and does not yet say which street — choose its stretch first");
    const c = findProp(text, spans, span, "confirmed");
    if (!c) throw new Error("this row has no `confirmed` flag — it was authored directly, not proposed (MODEL-SPEC §5.5)");
    if (value && c.raw !== "false") throw new Error("this row is already confirmed");
    if (!value && c.raw !== "true") throw new Error("this row is not confirmed");

    const on = findProp(text, spans, span, "confirmedOn");
    const q = c.quotedKey ? '"' : "";
    let out;
    if (value) {
      const stamp = `${q}confirmedOn${q}: "${date}"`;
      if (on) {                       // a date left behind by hand: replace it
        const edits = [[c.valueStart, c.valueEnd, "true"], [on.valueStart, on.valueEnd, `"${date}"`]]
          .sort((x, y) => y[0] - x[0]);
        out = text;
        for (const [s, e, r] of edits) out = out.slice(0, s) + r + out.slice(e);
      } else {
        out = text.slice(0, c.valueStart) + "true, " + stamp + text.slice(c.valueEnd);
      }
    } else {
      out = text.slice(0, c.valueStart) + "false" + text.slice(c.valueEnd);
      if (on) {
        // Remove the property with the comma that introduces it, so taking a
        // confirmation back restores the line exactly as it was.
        const shift = "false".length - (c.valueEnd - c.valueStart);
        const ks = on.keyStart + (on.keyStart > c.valueStart ? shift : 0);
        const ve = on.valueEnd + (on.valueEnd > c.valueStart ? shift : 0);
        let s = ks;
        while (s > 0 && /\s/.test(out[s - 1])) s--;
        if (out[s - 1] === ",") s--;
        else {                        // first property of the row: take the comma after it
          s = ks; let e = ve;
          while (/\s/.test(out[e] || "")) e++;
          if (out[e] === ",") { out = out.slice(0, s) + out.slice(e + 1).replace(/^[ \t]+/, ""); s = -1; }
        }
        if (s >= 0) out = out.slice(0, s) + out.slice(ve);
      }
    }

    // 1. nothing outside the row moved
    const tail = text.length - span.end;
    if (out.slice(0, span.start) !== text.slice(0, span.start) || out.slice(out.length - tail) !== text.slice(span.end))
      throw new Error("the edit reached outside the row — nothing written");
    // 2. and 3. the document is the old one with this one change
    let after;
    try { after = evalDocument(out); }
    catch (e) { throw new Error("the edited file no longer evaluates — nothing written (" + e.message + ")"); }
    const want = JSON.parse(JSON.stringify(before));
    want.rows[index].confirmed = !!value;
    if (value) want.rows[index].confirmedOn = date; else delete want.rows[index].confirmedOn;
    if (stable(JSON.parse(JSON.stringify(after))) !== stable(want))
      throw new Error("the edited file says something other than the one change asked for — nothing written");
    return out;
  }

  // --- the stretch of a change row ------------------------------------------
  // The two ways an end is written that are not a name or null (MODEL-SPEC
  // §5.4 and §5.6): a point on the street, and an end not known yet.
  const isPointEnd = c => !!c && typeof c === "object" && Array.isArray(c.ll) && c.ll.length === 2 && c.ll.every(Number.isFinite);
  const isUnknownEnd = c => !!c && typeof c === "object" && c.unknown === true;

  // Small moves on one row's own properties. Each takes the text and returns
  // it changed, finding the row afresh, so they can be chained without keeping
  // positions in step by hand.
  // (`arr`: the array the item is in, "rows" unless said.)
  const propOf = (text, index, key, arr) => { const spans = arraySpans(text, arr || "rows"); return findProp(text, spans, spans.rows[index], key); };
  function setValue(text, index, key, raw) {
    const p = propOf(text, index, key);
    return text.slice(0, p.valueStart) + raw + text.slice(p.valueEnd);
  }
  function insertAfter(text, index, key, insertion) {
    const p = propOf(text, index, key);
    return text.slice(0, p.valueEnd) + insertion + text.slice(p.valueEnd);
  }
  // Take a property out with the comma that goes with it: the one after it,
  // and the whole line if it stood alone there; or the one before it, if it
  // was the row's last.
  function removeProp(text, index, key, arr) {
    const p = propOf(text, index, key, arr);
    let s = p.keyStart, e = p.valueEnd, f = e;
    const blank = ch => ch === " " || ch === "\t";
    while (blank(text[f])) f++;
    if (text[f] === ",") {
      e = f + 1; while (blank(text[e])) e++;
      let ls = s; while (ls > 0 && blank(text[ls - 1])) ls--;
      if ((ls === 0 || text[ls - 1] === "\n") && text[e] === "\n") { s = ls; e++; }
      return text.slice(0, s) + text.slice(e);
    }
    let b = s; while (b > 0 && /\s/.test(text[b - 1])) b--;
    return text[b - 1] === "," ? text.slice(0, b - 1) + text.slice(e) : text.slice(0, s) + text.slice(e);
  }
  // The indentation a new line of the row should take: that of the line the
  // property is on, or two deeper when that line is the one the row opens on.
  const indentOf = (text, pos) => {
    const ls = text.lastIndexOf("\n", pos - 1) + 1, lead = text.slice(ls).match(/^[ \t]*/)[0];
    return text[ls + lead.length] === "{" ? lead + "  " : lead;
  };

  // Give a change row its stretch (`stretch` = { street, fromCross, toCross }),
  // or take the stretch away again (`stretch` = null), which leaves it
  // `extent-unresolved` with nothing recorded. Each end is one of
  //     "6th Street"                      a cross street
  //     null                              the street's own end on that side
  //     { ll: [lat, lng], note: "…" }     a point on the street (note optional)
  //     { unknown: true }                 not known yet
  //
  // A STRETCH WITH AN END NOT KNOWN IS NOT A STRETCH YET. The row stays
  // `extent-unresolved`, which draws nothing, and carries what is known, so
  // the work done so far is kept. It becomes `extent` when both ends are known.
  //
  // Only for a row whose document STATES a stretch: `extent` or
  // `extent-unresolved`. A `whole-name` row has none to write, because the
  // document named none (MODEL-SPEC §5.6), and this refuses.
  //
  // A ROW WHOSE GROUND CHANGES IS A PROPOSAL AGAIN. The stretch is research,
  // and whoever confirmed the row before did not confirm this ground, so when
  // the row is or becomes `extent`, `confirmed` goes back to false and
  // `confirmedOn` is removed. Recording what is known on a row that still
  // draws nothing changes no ground, and leaves its confirmation alone.
  //
  // The same proof as setConfirmed: nothing outside the row moves, the file
  // still evaluates, and the document is the old one with exactly these
  // fields of this row changed.
  function setStretch(text, index, stretch) {
    const before = evalDocument(text);
    const spans = rowSpans(text);
    if (spans.rows.length !== (before.rows || []).length)
      throw new Error(`this file's rows could not be told apart in its source — edit it by hand`);
    const span = spans.rows[index], row = (before.rows || [])[index];
    if (!span || !row) throw new Error(`no row ${index} in this document`);
    // A STATE ROW (a name on a street) keeps its ends in `from` and `to`, has
    // no scope, and has no way to say an end is not known: it has its whole
    // stretch or none. With none it is a proposal waiting for its ground.
    const isState = row.kind === "state";
    if (!isState && row.kind !== "change") throw new Error("only a renaming, or a row that puts a name on a street, has a stretch to choose");
    if (!isState && row.scope !== "extent" && row.scope !== "extent-unresolved")
      throw new Error("this row is about a whole name: the document states no stretch, so none can be written (MODEL-SPEC §5.6)");
    const scope = findProp(text, spans, span, isState ? "kind" : "scope");
    const q = scope.quotedKey ? '"' : "";
    const K = k => `${q}${k}${q}`;
    let clean = null;                  // the stretch as it will be written
    if (stretch) {
      if (typeof stretch.street !== "string" || !stretch.street) throw new Error("a stretch needs its street");
      clean = { street: stretch.street };
      for (const k of ["fromCross", "toCross"]) {
        const c = stretch[k];
        if (c === null || c === undefined) clean[k] = null;
        else if (typeof c === "string" && c) clean[k] = c;
        else if (isUnknownEnd(c)) clean[k] = { unknown: true };
        else if (isPointEnd(c)) clean[k] = typeof c.note === "string" && c.note.trim()
          ? { ll: [c.ll[0], c.ll[1]], note: c.note.trim() } : { ll: [c.ll[0], c.ll[1]] };
        else throw new Error("each end is a cross street's name, null for the street's own end, a point { ll: [lat, lng] }, or { unknown: true }");
      }
      if (typeof clean.fromCross === "string" && clean.fromCross === clean.toCross) throw new Error("the two ends of a stretch must differ");
      if (isState && (isUnknownEnd(clean.fromCross) || isUnknownEnd(clean.toCross)))
        throw new Error("a row that puts a name on a street needs both ends of its stretch: it has no way to say one is not known");
    }
    const newScope = clean && !isUnknownEnd(clean.fromCross) && !isUnknownEnd(clean.toCross) ? "extent" : "extent-unresolved";
    const unconfirm = isState || row.scope === "extent" || newScope === "extent";
    // An end as it is written in the file, in the file's own style of key.
    const V = v => v === null ? "null" : typeof v === "string" ? JSON.stringify(v)
      : v.unknown ? `{ ${K("unknown")}: true }`
      : `{ ${K("ll")}: [${v.ll[0]}, ${v.ll[1]}]${v.note ? `, ${K("note")}: ${JSON.stringify(v.note)}` : ""} }`;
    const has = (t, k) => !!propOf(t, index, k);
    stretch = clean;

    // The row's own names for the three things, and the property a new line
    // of them goes after.
    const fields = isState ? ["street", "from", "to"] : ["street", "fromCross", "toCross"];
    const given = stretch ? [stretch.street, stretch.fromCross, stretch.toCross] : null;
    let out = isState ? text : setValue(text, index, "scope", JSON.stringify(newScope));
    const anchor = isState ? ["asWritten", "name", "kind"].find(k => has(out, k)) : "scope";
    if (stretch) {
      const missing = [];
      fields.forEach((k, n) => {
        if (has(out, k)) out = setValue(out, index, k, V(given[n]));
        else missing.push(`${K(k)}: ${V(given[n])}`);
      });
      if (missing.length) {
        const at = propOf(out, index, anchor);
        out = insertAfter(out, index, anchor, ",\n" + indentOf(out, at.keyStart) + missing.join(", "));
      }
    } else {
      for (const k of fields) if (has(out, k)) out = removeProp(out, index, k);
    }
    if (unconfirm) {
      const c = propOf(out, index, "confirmed");
      if (c) {
        if (c.raw !== "false") out = setValue(out, index, "confirmed", "false");
        if (has(out, "confirmedOn")) out = removeProp(out, index, "confirmedOn");
      } else {
        out = insertAfter(out, index, stretch ? fields[2] : anchor, `, ${K("confirmed")}: false`);
      }
    }

    const tail = text.length - span.end;
    if (out.slice(0, span.start) !== text.slice(0, span.start) || out.slice(out.length - tail) !== text.slice(span.end))
      throw new Error("the edit reached outside the row — nothing written");
    let after;
    try { after = evalDocument(out); }
    catch (e) { throw new Error("the edited file no longer evaluates — nothing written (" + e.message + ")"); }
    const want = JSON.parse(JSON.stringify(before)), w = want.rows[index];
    if (!isState) w.scope = newScope;
    fields.forEach((k, n) => { if (stretch) w[k] = given[n]; else delete w[k]; });
    if (unconfirm) { w.confirmed = false; delete w.confirmedOn; }
    if (stable(JSON.parse(JSON.stringify(after))) !== stable(want))
      throw new Error("the edited file says something other than the stretch asked for — nothing written");
    return out;
  }

  // Say which of the two things a renaming can be about (MODEL-SPEC §5.6):
  // the whole name, wherever it was on that date (`whole` = true: scope
  // "whole-name", and any stretch the row carried is removed, because such a
  // row has none of its own), or a stretch of a street (`whole` = false:
  // scope "extent-unresolved", with nothing recorded, to be chosen next).
  //
  // This changes what the row claims and where it will be drawn, so the row
  // is a proposal again, whatever it was. Same proof as the other edits.
  function setWholeName(text, index, whole) {
    const before = evalDocument(text);
    const spans = rowSpans(text);
    if (spans.rows.length !== (before.rows || []).length)
      throw new Error(`this file's rows could not be told apart in its source — edit it by hand`);
    const span = spans.rows[index], row = (before.rows || [])[index];
    if (!span || !row) throw new Error(`no row ${index} in this document`);
    if (row.kind !== "change") throw new Error("only a change row is about a whole name or a stretch");
    if (whole && row.scope !== "extent" && row.scope !== "extent-unresolved") throw new Error("this row is already about the whole name");
    if (!whole && row.scope !== "whole-name") throw new Error("this row is already about a stretch");
    const scope = findProp(text, spans, span, "scope");
    const q = scope.quotedKey ? '"' : "";
    const has = (t, k) => !!propOf(t, index, k);
    const newScope = whole ? "whole-name" : "extent-unresolved", fields = ["street", "fromCross", "toCross"];
    let out = setValue(text, index, "scope", JSON.stringify(newScope));
    for (const k of fields) if (has(out, k)) out = removeProp(out, index, k);
    const c = propOf(out, index, "confirmed");
    if (c) {
      if (c.raw !== "false") out = setValue(out, index, "confirmed", "false");
      if (has(out, "confirmedOn")) out = removeProp(out, index, "confirmedOn");
    } else {
      out = insertAfter(out, index, "scope", `, ${q}confirmed${q}: false`);
    }
    const tail = text.length - span.end;
    if (out.slice(0, span.start) !== text.slice(0, span.start) || out.slice(out.length - tail) !== text.slice(span.end))
      throw new Error("the edit reached outside the row — nothing written");
    let after;
    try { after = evalDocument(out); }
    catch (e) { throw new Error("the edited file no longer evaluates — nothing written (" + e.message + ")"); }
    const want = JSON.parse(JSON.stringify(before)), w = want.rows[index];
    w.scope = newScope;
    for (const k of fields) delete w[k];
    w.confirmed = false; delete w.confirmedOn;
    if (stable(JSON.parse(JSON.stringify(after))) !== stable(want))
      throw new Error("the edited file says something other than the change asked for — nothing written");
    return out;
  }

  // --- adding a row, removing one, and excerpts that will have none ----------
  // The same proof each time: the bytes before and after the edit are the ones
  // that were there, the file still evaluates, and the document is the old one
  // with exactly this change.
  function proved(text, out, s, e, want, what) {
    const tail = text.length - e;
    if (out.slice(0, s) !== text.slice(0, s) || out.slice(out.length - tail) !== text.slice(e))
      throw new Error("the edit reached outside its place — nothing written");
    let after;
    try { after = evalDocument(out); }
    catch (err) { throw new Error("the edited file no longer evaluates — nothing written (" + err.message + ")"); }
    if (stable(JSON.parse(JSON.stringify(after))) !== stable(want))
      throw new Error(`the edited file says something other than ${what} — nothing written`);
    return out;
  }

  // What a row can attest (MODEL-SPEC §4.2), in the words the tool offers. A
  // row says it only where it differs from its document.
  const ATTESTS = {
    "planned-on": "it is the act itself: the street is laid out, dedicated or named on this date",
    "planned-by": "the street was planned or named by this date",
    "built-on": "the street was opened or accepted on this date",
    "built-by": "the street was in use by this date"
  };

  // A new row at the end of `rows`, waiting to be confirmed. A renaming:
  //   row = { from, to, scope: "whole-name" | "extent-unresolved", says: [excerpt id, …], wording? }
  // or a name on a street:
  //   row = { kind: "state", name, asWritten, says: […], attests? }
  // It is written the way the files are written by hand, in the file's own
  // style of key. A stretch is chosen afterwards (setStretch): a new row on
  // part of a street starts with none.
  function addRow(text, row) {
    const before = evalDocument(text), spans = rowSpans(text);
    if (spans.rows.length !== (before.rows || []).length)
      throw new Error("this file's rows could not be told apart in its source — edit it by hand");
    const ids = new Set((before.excerpts || []).map(x => x.id));
    if (!row || !Array.isArray(row.says) || !row.says.length || !row.says.every(id => ids.has(id)))
      throw new Error("a new row cites at least one excerpt of this document");
    const state = row.kind === "state";
    let made;
    if (state) {
      // A NAME ON A STREET: the document dedicates, opens or names it, or
      // shows it in use. The row starts with no street; its ground is chosen
      // next (setStretch), and until then it cannot be confirmed.
      if (typeof row.name !== "string" || !row.name) throw new Error("a new row needs the street's name");
      if (typeof row.asWritten !== "string" || !row.asWritten.trim())
        throw new Error("a row that puts a name on a street needs the name as the document writes it");
      if (row.attests != null && !Object.prototype.hasOwnProperty.call(ATTESTS, row.attests)) throw new Error("that is not one of the things a row can attest");
      made = { kind: "state", name: row.name, asWritten: row.asWritten.trim() };
      if (row.attests) made.attests = row.attests;
      made.says = row.says.slice(); made.confirmed = false;
    } else {
      if (typeof row.from !== "string" || !row.from || typeof row.to !== "string" || !row.to)
        throw new Error("a new row needs the old name and the new name");
      if (row.from === row.to) throw new Error("the old name and the new name are the same: a respelling is written by hand, with toForm");
      if (row.scope !== "whole-name" && row.scope !== "extent-unresolved")
        throw new Error("a new row is about the whole name, or about a stretch still to be chosen");
      made = { kind: "change", from: row.from, to: row.to, scope: row.scope };
      if (typeof row.wording === "string" && row.wording.trim()) made.wording = row.wording.trim();
      made.says = row.says.slice(); made.mechanism = "renaming"; made.confirmed = false;
    }

    const q = spans.quoted ? '"' : "", K = k => `${q}${k}${q}`, S = JSON.stringify;
    const last = spans.rows[spans.rows.length - 1];
    let at, indent, pre, post = "";
    if (last) {
      const ls = text.lastIndexOf("\n", last.start - 1) + 1;
      indent = text.slice(ls).match(/^[ \t]*/)[0];
      at = last.end; pre = ",\n" + indent;
    } else {                               // `rows: []`
      const ls = text.lastIndexOf("\n", spans.arrayOpen) + 1, lead = text.slice(ls).match(/^[ \t]*/)[0];
      indent = lead + "  "; at = spans.arrayOpen + 1; pre = "\n" + indent;
      post = /^\s*\]/.test(text.slice(at)) && !/^[ \t]*\n/.test(text.slice(at)) ? "\n" + lead : "";
    }
    const lines = state
      ? [`{ ${K("kind")}: "state", ${K("name")}: ${S(made.name)}, ${K("asWritten")}: ${S(made.asWritten)},`]
      : [`{ ${K("kind")}: "change", ${K("from")}: ${S(made.from)}, ${K("to")}: ${S(made.to)},`, `${K("scope")}: ${S(made.scope)},`];
    if (made.attests) lines.push(`${K("attests")}: ${S(made.attests)},`);
    if (made.wording) lines.push(`${K("wording")}: ${S(made.wording)},`);
    lines.push(`${K("says")}: [${made.says.map(S).join(", ")}],`);
    if (!state) lines.push(`${K("mechanism")}: "renaming",`);
    lines.push(`${K("confirmed")}: false }`);
    const out = text.slice(0, at) + pre + lines.join("\n" + indent + "  ") + post + text.slice(at);
    const want = JSON.parse(JSON.stringify(before));
    (want.rows = want.rows || []).push(made);
    return proved(text, out, at, at, want, "the old document with this row added");
  }

  // Take a row out of the file. Only a row still waiting to be confirmed: a
  // confirmed row is research somebody vouched for, and has its confirmation
  // taken back first. A comment written above the row is left where it is.
  function removeRow(text, index) {
    const before = evalDocument(text), spans = rowSpans(text);
    if (spans.rows.length !== (before.rows || []).length)
      throw new Error("this file's rows could not be told apart in its source — edit it by hand");
    const span = spans.rows[index], row = (before.rows || [])[index];
    if (!span || !row) throw new Error(`no row ${index} in this document`);
    if (row.confirmed !== false)
      throw new Error("only a row still waiting to be confirmed can be removed" +
                      (row.confirmed === true ? " — take its confirmation back first" : " — this one was written directly"));
    const blank = ch => ch === " " || ch === "\t", a = spans._a;
    let s = span.start, e = span.end, f = e;
    while (blank(text[f])) f++;
    let ls = s; while (ls > 0 && blank(text[ls - 1])) ls--;
    const ownLine = ls === 0 || text[ls - 1] === "\n";
    if (text[f] === ",") {
      // The comma after it goes with it, and its lines, if it has them to itself.
      e = f + 1;
      let le = e; while (blank(text[le])) le++;
      if (ownLine && (text[le] === "\n" || le >= text.length)) { s = ls; e = Math.min(text.length, le + 1); }
    } else {
      // The last row: the comma BEFORE it goes, if nothing but white space is
      // between; a lone row leaves the brackets as they would be written empty.
      let b = s; while (b > 0 && /\s/.test(text[b - 1])) b--;
      if (text[b - 1] === "," && a.kind[b - 1] === 0) s = b - 1;
      else if (b - 1 === spans.arrayOpen) { s = b; while (/\s/.test(text[e] || "")) e++; }
      else if (ownLine) s = ls > 0 ? ls - 1 : ls;
    }
    const out = text.slice(0, s) + text.slice(e);
    const want = JSON.parse(JSON.stringify(before));
    want.rows.splice(index, 1);
    return proved(text, out, s, e, want, "the old document without this row");
  }

  // WHY AN EXCERPT HAS NO ROW. An excerpt no row cites is work not done yet,
  // or a sentence that will never bear a row, or one that will bear a row
  // when the corpus has grown to hold its streets; the three must not look
  // alike. `noRow` on the excerpt says which, from this short list
  // (tools/check-model.js reads the list from here).
  //
  // "not-in-corpus" is the one that is NOT final: the streets are off the
  // map as it is now, or have no name entity yet (off the map is just one way
  // of not being in the corpus, so the two are not told apart). Those
  // excerpts are a list to come back to, and laterExcerpts() finds them.
  const NO_ROW = {
    "context": "it is context: a heading, a date, a certification",
    "not-a-renaming": "it changes no street's name",
    "not-in-corpus": "not yet: its streets are not in the corpus (off the map, or with no name entity)",
    "other": "another reason"
  };
  const laterExcerpts = doc => (doc.excerpts || []).filter(x => x && x.noRow === "not-in-corpus");
  // The excerpts still to be dealt with: cited by no row and not marked.
  const unusedExcerpts = doc => {
    const cited = new Set((doc.rows || []).flatMap(r => Array.isArray(r.says) ? r.says : r.says ? [r.says] : []));
    return (doc.excerpts || []).filter(x => x && !cited.has(x.id) && !x.noRow);
  };
  // Mark an excerpt (`reason`: a key of NO_ROW) or take the mark off (null).
  function setExcerptMark(text, id, reason) {
    const before = evalDocument(text), spans = arraySpans(text, "excerpts");
    if (spans.rows.length !== (before.excerpts || []).length)
      throw new Error("this file's excerpts could not be told apart in its source — edit it by hand");
    const i = (before.excerpts || []).findIndex(x => x && x.id === id);
    if (i < 0) throw new Error(`no excerpt "${id}" in this document`);
    if (reason !== null && !Object.prototype.hasOwnProperty.call(NO_ROW, reason)) throw new Error("that is not one of the reasons an excerpt has no row");
    const citing = (before.rows || []).map((r, n) => (Array.isArray(r.says) ? r.says : [r.says]).includes(id) ? n + 1 : 0).filter(Boolean);
    if (reason !== null && citing.length) throw new Error(`row ${citing.join(", ")} cites this excerpt, so it does bear a row`);
    const cur = propOf(text, i, "noRow", "excerpts"), idp = propOf(text, i, "id", "excerpts");
    if (!idp) throw new Error("this excerpt's id could not be found in the source — edit it by hand");
    let out;
    if (reason === null) {
      if (!cur) throw new Error("this excerpt is not marked");
      // Where the mark was put by this function (straight after the id), take
      // out exactly what was put in, so unmarking restores the file.
      out = /^,[ \t]*$/.test(text.slice(idp.valueEnd, cur.keyStart))
        ? text.slice(0, idp.valueEnd) + text.slice(cur.valueEnd)
        : removeProp(text, i, "noRow", "excerpts");
    } else if (cur) out = text.slice(0, cur.valueStart) + JSON.stringify(reason) + text.slice(cur.valueEnd);
    else out = text.slice(0, idp.valueEnd) + `, ${idp.quotedKey ? '"noRow"' : "noRow"}: ${JSON.stringify(reason)}` + text.slice(idp.valueEnd);
    const want = JSON.parse(JSON.stringify(before));
    if (reason === null) delete want.excerpts[i].noRow; else want.excerpts[i].noRow = reason;
    const span = spans.rows[i];
    return proved(text, out, span.start, span.end, want, "the old document with this one mark changed");
  }

  // --- street names in a sentence ---------------------------------------------
  // "…known as Logan avenue, extending from Ward to Seventh streets…" names
  // three streets, and a reviewer matching the stretch to modern streets wants
  // to know which names the corpus already has. This finds them. It is a
  // reading aid and nothing is written from it: a name found here is a place
  // to look on the map, not a claim.
  //
  // A name counts only where the sentence uses it AS a street's name:
  //   - with its kind after it:       "Diamond street", "Lake Shore avenue"
  //   - in a list that ends in one:   "from Ward to Seventh streets", "From Laurel and Adele to Fifteenth street"
  //   - or whole, if it has no kind:  "Broadway", "Calle de los Negros"
  // so "the city of Los Angeles" does not light up Los Angeles Street. The
  // kind must agree: "Diamond avenue" is not Diamond Street.
  const KINDS = { street: "street", streets: "street", st: "street", avenue: "avenue", avenues: "avenue", ave: "avenue", av: "avenue",
    boulevard: "boulevard", boulevards: "boulevard", blvd: "boulevard", road: "road", roads: "road", place: "place", places: "place",
    lane: "lane", alley: "alley", court: "court", drive: "drive", way: "way", terrace: "terrace", plaza: "plaza", mall: "mall", walk: "walk" };
  const ORDINALS = ["First", "Second", "Third", "Fourth", "Fifth", "Sixth", "Seventh", "Eighth", "Ninth", "Tenth", "Eleventh", "Twelfth",
    "Thirteenth", "Fourteenth", "Fifteenth", "Sixteenth", "Seventeenth", "Eighteenth", "Nineteenth", "Twentieth", "Twenty-first",
    "Twenty-second", "Twenty-third", "Twenty-fourth", "Twenty-fifth", "Twenty-sixth", "Twenty-seventh", "Twenty-eighth", "Twenty-ninth", "Thirtieth"];
  const numeral = n => n + (n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th");
  // entities: { id: { spellings: [{ forms: [..] }] } } -> Map stem -> [{ id, kind }]
  // (every form of every spelling: a street that EVER had the name).
  function nameIndex(entities) {
    const index = new Map();
    const add = (stem, id, kind) => {
      if (stem.length < 2) return;
      if (!index.has(stem)) index.set(stem, []);
      if (!index.get(stem).some(e => e.id === id && e.kind === kind)) index.get(stem).push({ id, kind });
    };
    for (const [id, e] of Object.entries(entities || {}))
      for (const sp of (e && e.spellings) || []) for (const form of sp.forms || []) {
        const words = String(form).trim().split(/\s+/), last = (words[words.length - 1] || "").toLowerCase().replace(/\.$/, "");
        const kind = words.length > 1 && KINDS[last] ? KINDS[last] : null;
        const stem = kind ? words.slice(0, -1).join(" ") : words.join(" ");
        add(stem, id, kind);
        // "7th Street" is written "Seventh street" in an ordinance, and the other way round.
        const n = /^(\d+)(?:st|nd|rd|th)$/i.exec(stem), o = ORDINALS.findIndex(w => w.toLowerCase() === stem.toLowerCase());
        if (n && ORDINALS[+n[1] - 1]) add(ORDINALS[+n[1] - 1], id, kind);
        if (o >= 0) add(numeral(o + 1), id, kind);
      }
    return index;
  }
  // -> [{ start, end, text, ids: [entity id, …] }], in order, none overlapping.
  function namesIn(text, index) {
    const found = [], rx = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+");
    const KIND = Object.keys(KINDS).join("|");
    const NAME = "[A-Z0-9][\\w.'’-]*(?:\\s+[A-Z][\\w.'’-]*)*", JOIN = "(?:\\s*,\\s*(?:and\\s+)?|\\s+(?:and|to|or)\\s+)";
    for (const [stem, entries] of index) {
      const S = rx(stem), hit = (m, kind) => {
        const ids = entries.filter(e => e.kind === kind).map(e => e.id);
        if (ids.length) found.push({ start: m.index, end: m.index + m[1].length, text: m[1], ids });
      };
      let m;
      // with its kind after it (any capitals: a heading may be in upper case)
      const direct = new RegExp(`(?<![\\w-])(${S})(?:['’]s)?\\s+(${KIND})\\b\\.?`, "gi");
      while ((m = direct.exec(text))) hit(m, KINDS[m[2].toLowerCase()]);
      // in a list that ends in a plural kind: "from Ward to Seventh streets"
      const listed = new RegExp(`(?<![\\w-])(${S})(?=${JOIN}(?:${NAME}${JOIN})*${NAME}\\s+(streets|avenues|roads|places|boulevards)\\b)`, "g");
      while ((m = listed.exec(text))) hit(m, KINDS[m[2]]);
      // …or in a singular one, but only in a list that opens with "from":
      // "From Laurel and Adele to Fifteenth street". Without the "from",
      // "the city of Los Angeles, and Main street" would name two streets.
      const fromList = new RegExp(`(?<=\\b[Ff]rom\\s+(?:${NAME}${JOIN})*)(${S})(?=${JOIN}(?:${NAME}${JOIN})*${NAME}\\s+(street|avenue|road|place|boulevard)\\b)`, "g");
      while ((m = fromList.exec(text))) hit(m, KINDS[m[2]]);
      // whole, where the name has no kind of its own
      if (entries.some(e => e.kind === null)) {
        const bare = new RegExp(`(?<![\\w-])(${S})(?![\\w-])`, "g");
        while ((m = bare.exec(text))) hit(m, null);
      }
    }
    // The longest reading wins where two overlap ("Lake Shore" over "Lake").
    found.sort((a, b) => (b.end - b.start) - (a.end - a.start) || a.start - b.start);
    const kept = [];
    for (const f of found) {
      const same = kept.find(k => k.start === f.start && k.end === f.end);
      if (same) { for (const id of f.ids) if (!same.ids.includes(id)) same.ids.push(id); continue; }
      if (!kept.some(k => f.start < k.end && k.start < f.end)) kept.push(f);
    }
    return kept.sort((a, b) => a.start - b.start);
  }

  // --- what a document is, for the tool's list ------------------------------
  const isTextual = doc => !!doc && doc.type !== "osm" && !doc.alignment;
  const unconfirmedCount = doc => (doc.rows || []).filter(r => r && r.confirmed === false).length;

  function dateText(doc) {
    const d = doc.date || {};
    const core = d.on ? `on ${d.on}` : d.before && d.after ? `between ${d.after} and ${d.before}`
               : d.before ? `by ${d.before}` : d.after ? `after ${d.after}` : "undated";
    return core + (doc.recorded && doc.recorded !== d.on ? `; printed or recorded ${doc.recorded}` : "");
  }

  // --- one row, in plain words ----------------------------------------------
  // nameOf(id) -> the name a reader would recognise. The words here are what a
  // reviewer reads before pressing Confirm, so each scope says plainly what
  // will and will not reach the map.
  function describeRow(row, doc, nameOf) {
    const N = id => (nameOf && nameOf(id)) || id || "(no name)";
    const end = (v, which) => v == null ? `the ${which} end of the street`
      : typeof v === "string" ? v
      : v.unknown ? "an end not yet known"
      : v.px ? `a point on the sheet (${v.px[0]}, ${v.px[1]})`
      : v.ll ? `a point on the street${v.note ? ` (${v.note})` : ""}` : String(v);
    let claim, puts = null, draws = true;
    if (row.kind === "change") {
      const respell = row.from === row.to;
      const what = respell ? `${N(row.from)} is respelled ${row.toForm || N(row.to)}` : `${N(row.from)} becomes ${N(row.to)}`;
      if (row.scope === "whole-name") {
        claim = `${what}, on every stretch that carried the old name.`;
        puts = "No stretch is written in the row: the map works it out from wherever sheets letter the old name.";
      } else if (row.scope === "extent") {
        claim = `${what}, on one stretch.`;
        puts = `today's ${row.street}, from ${end(row.fromCross, "west or north")} to ${end(row.toCross, "east or south")}`;
      } else if (row.scope === "extent-unresolved" && row.street) {
        claim = `${what}, on a stretch the document names and that is only partly matched to modern streets.`;
        puts = `Nothing is drawn until both ends are known. So far: today's ${row.street}, from ` +
               `${end(row.fromCross, "west or north")} to ${end(row.toCross, "east or south")}.`;
        draws = false;
      } else if (row.scope === "extent-unresolved") {
        claim = `${what}, on a stretch the document names and nobody has yet matched to modern streets.`;
        puts = "Nothing is drawn. The renaming is recorded; its ground is left open.";
        draws = false;
      } else {
        claim = `${what} (scope: ${row.scope || "not given"}).`;
      }
    } else if (row.kind === "state" && row.street == null) {
      claim = `${N(row.name)} is the name of a street, and the row does not yet say which.`;
      puts = "Nothing is drawn. Its stretch has not been chosen, and it cannot be confirmed until it is.";
      draws = false;
    } else if (row.kind === "state") {
      claim = `${N(row.name)} is the name in use.`;
      puts = `today's ${row.street}, from ${end(row.from, "west or north")} to ${end(row.to, "east or south")}`;
    } else {
      claim = `A row of kind "${row.kind}"${row.street ? ` on ${row.street}` : ""}.`;
    }
    const stretch = row.kind === "state" || row.scope === "extent";
    const checks = [
      { key: "text", applies: true,
        label: "The text", detail: "The clip says what the quoted excerpt says." },
      { key: "row", applies: true,
        label: "The row", detail: "The row claims what the excerpt says: the names, which way round, the date, " +
          "whether a stretch is stated, and how far the act had got (laid over, recommended, adopted, approved)." },
      { key: "ground", applies: draws,
        label: "The ground",
        detail: !draws ? "Not needed: this row draws nothing on the map."
          : stretch ? "The names are the right streets, not others spelled the same, and the modern cross streets " +
                      "match the historic ones in the wording."
          : "The names are the right streets, not others spelled the same. The stretch is worked out from the sheets." }
    ];
    return { claim, puts, draws, wording: row.wording || null, checks, when: dateText(doc) };
  }

  // What a reviewer goes looking for among change rows: one that should have
  // a stretch and has none ("missing") or has only part of one, an end still
  // not known ("partial"), and one whose stretch runs to the
  // modern street's own end on one side ("open") or on both, which is the
  // whole of today's street ("whole"). An open end is often right ("to the
  // east city boundary") and is also how a row comes to claim more ground
  // than its document does (MODEL-SPEC §5.6, Boylston Street), so it is worth
  // being able to list them. null: nothing to look for.
  function stretchFlag(row) {
    if (!row || (row.kind !== "change" && row.kind !== "state")) return null;
    // A name on a street (in a textual document: a sheet's rows are not looked
    // at with this) has its stretch or has none, and its ends are from / to.
    const state = row.kind === "state";
    if (state && row.street == null) return "missing";
    if (!state && row.scope === "extent-unresolved") return row.street ? "partial" : "missing";
    if (!state && row.scope !== "extent") return null;
    const open = state ? (row.from == null) + (row.to == null) : (row.fromCross == null) + (row.toCross == null);
    return open === 2 ? "whole" : open === 1 ? "open" : null;
  }

  return { evalDocument, rowSpans, arraySpans, setConfirmed, setStretch, setWholeName, addRow, removeRow,
           setExcerptMark, unusedExcerpts, laterExcerpts, NO_ROW, ATTESTS, nameIndex, namesIn, stretchFlag, isPointEnd, isUnknownEnd, isTextual, unconfirmedCount, dateText, describeRow, stable };
});
