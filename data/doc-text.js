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
  function rowSpans(text) {
    const from = text.indexOf("module.exports");
    if (from < 0) throw new Error("no module.exports in this file");
    const a = analyse(text, from);
    const re = /(["']?)rows\1\s*:\s*\[/g;
    re.lastIndex = from;
    let m, open = -1;
    while ((m = re.exec(text))) {
      if (a.depth[m.index] === 1 && keyStartsHere(a, m.index, text)) { open = m.index + m[0].length - 1; break; }
    }
    if (open < 0) throw new Error("no `rows: [` at the top level of the exported object");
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
    if (close < 0) throw new Error("the rows array never closes");
    return { from, arrayOpen: open, arrayClose: close, rows, _a: a };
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
  const propOf = (text, index, key) => { const spans = rowSpans(text); return findProp(text, spans, spans.rows[index], key); };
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
  function removeProp(text, index, key) {
    const p = propOf(text, index, key);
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
    if (row.kind !== "change") throw new Error("only a change row's stretch can be chosen here");
    if (row.scope !== "extent" && row.scope !== "extent-unresolved")
      throw new Error("this row is about a whole name: the document states no stretch, so none can be written (MODEL-SPEC §5.6)");
    const scope = findProp(text, spans, span, "scope");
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
    }
    const newScope = clean && !isUnknownEnd(clean.fromCross) && !isUnknownEnd(clean.toCross) ? "extent" : "extent-unresolved";
    const unconfirm = row.scope === "extent" || newScope === "extent";
    // An end as it is written in the file, in the file's own style of key.
    const V = v => v === null ? "null" : typeof v === "string" ? JSON.stringify(v)
      : v.unknown ? `{ ${K("unknown")}: true }`
      : `{ ${K("ll")}: [${v.ll[0]}, ${v.ll[1]}]${v.note ? `, ${K("note")}: ${JSON.stringify(v.note)}` : ""} }`;
    const has = (t, k) => !!propOf(t, index, k);
    stretch = clean;

    let out = setValue(text, index, "scope", JSON.stringify(newScope));
    const fields = ["street", "fromCross", "toCross"];
    if (stretch) {
      const missing = [];
      for (const k of fields) {
        if (has(out, k)) out = setValue(out, index, k, V(stretch[k]));
        else missing.push(`${K(k)}: ${V(stretch[k])}`);
      }
      if (missing.length) {
        const at = propOf(out, index, "scope");
        out = insertAfter(out, index, "scope", ",\n" + indentOf(out, at.keyStart) + missing.join(", "));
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
        out = insertAfter(out, index, stretch ? "toCross" : "scope", `, ${K("confirmed")}: false`);
      }
    }

    const tail = text.length - span.end;
    if (out.slice(0, span.start) !== text.slice(0, span.start) || out.slice(out.length - tail) !== text.slice(span.end))
      throw new Error("the edit reached outside the row — nothing written");
    let after;
    try { after = evalDocument(out); }
    catch (e) { throw new Error("the edited file no longer evaluates — nothing written (" + e.message + ")"); }
    const want = JSON.parse(JSON.stringify(before)), w = want.rows[index];
    w.scope = newScope;
    for (const k of fields) { if (stretch) w[k] = stretch[k]; else delete w[k]; }
    if (unconfirm) { w.confirmed = false; delete w.confirmedOn; }
    if (stable(JSON.parse(JSON.stringify(after))) !== stable(want))
      throw new Error("the edited file says something other than the stretch asked for — nothing written");
    return out;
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
    if (!row || row.kind !== "change") return null;
    if (row.scope === "extent-unresolved") return row.street ? "partial" : "missing";
    if (row.scope !== "extent") return null;
    const open = (row.fromCross == null) + (row.toCross == null);
    return open === 2 ? "whole" : open === 1 ? "open" : null;
  }

  return { evalDocument, rowSpans, setConfirmed, setStretch, stretchFlag, isPointEnd, isUnknownEnd, isTextual, unconfirmedCount, dateText, describeRow, stable };
});
