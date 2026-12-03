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
// date (MODEL-SPEC §5.5). Editing excerpts and rows is ROADMAP §2's "wanted
// later", and would be added here, beside this, with the same proof.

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

  // One direct property of one row: `key: value` where value is true, false
  // or a quoted string. -> { keyStart, valueStart, valueEnd, raw, quotedKey }
  function findProp(text, spans, span, key) {
    const a = spans._a, D = a.depth[span.start] + 1;
    const re = new RegExp(`(["']?)${key}\\1\\s*:\\s*(true|false|"(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*')`, "g");
    re.lastIndex = span.start;
    let m;
    while ((m = re.exec(text)) && m.index < span.end) {
      if (a.depth[m.index] !== D || !keyStartsHere(a, m.index, text)) continue;
      // `confirmed` must not match the front of `confirmedOn`
      const afterKey = m.index + m[1].length + key.length;
      if (!m[1] && /[\w$]/.test(text[afterKey] || "")) continue;
      const valueEnd = m.index + m[0].length;
      return { keyStart: m.index, valueStart: valueEnd - m[2].length, valueEnd, raw: m[2], quotedKey: !!m[1] };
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
      : v.px ? `a point on the sheet (${v.px[0]}, ${v.px[1]})` : v.ll ? `${v.ll[0]}, ${v.ll[1]}` : String(v);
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

  return { evalDocument, rowSpans, setConfirmed, isTextual, unconfirmedCount, dateText, describeRow, stable };
});
