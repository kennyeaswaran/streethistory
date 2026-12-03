// tests/test-documents-tool.js — the file surgery behind utilities/documents-tool.html.
// Run: node tests/test-documents-tool.js
//
// The documents tool changes one row of a hand-written document file and
// leaves every other byte alone. That is the part that can damage data, so it
// lives in data/doc-text.js, where this suite can require it instead of
// slicing it out of the page, and it is tested two ways:
//
//   1. On MADE-UP files, each built to break a naive version: a row whose
//      note contains "confirmed: false", braces inside strings and comments,
//      rows written as JSON, a row that was never a proposal.
//   2. On EVERY TEXTUAL DOCUMENT IN THE CORPUS, on purpose (tests/README.md,
//      "Where real data is the point"): the claim is that the tool can
//      address any row of any real file, so the real files are the test.
//      Nothing here expects a particular document or row to exist; it walks
//      whatever is there, and a corpus with no unconfirmed rows still passes.
//
// Nothing is written to disk.

const PROJECT = require("path").join(__dirname, ".."); // the project root: this script lives one folder down
const fs = require("fs");
const path = require("path");
const T = require("../data/doc-text.js");

let pass = 0, fail = 0;
function ok(name, cond, detail) {
  if (cond) { pass++; console.log(`  ok  ${name}`); }
  else { fail++; console.error(`  FAIL ${name}${detail ? " — " + detail : ""}`); }
}
const throwsWith = (fn, re) => { try { fn(); return false; } catch (e) { return re.test(e.message) ? true : e.message; } };

// --- 1. made-up files ---------------------------------------------------------
console.log("finding rows in a hand-written file");
const HAND = `// A made-up document. { braces in a comment } and rows: [ in one, too.
// confirmed: false — said in a comment, which is not a row.
module.exports = {
  id: "made-up",
  title: "A title with a } brace and the words rows: [ in it",
  date: { on: "1890-01-01" },
  excerpts: [
    { id: "a", text: "First street, changed to Second street; confirmed: false" }
  ],
  rows: [
    // The first row, explained by its comment { like this }.
    { kind: "change", from: "first", to: "second",
      scope: "whole-name",
      says: ["a"],
      confirmed: false,
      note: "A note that says confirmed: false and has a } in it." },
    { kind: "change", from: "third", to: "fourth", scope: "extent",
      street: "4th Street", fromCross: "A Street", toCross: null,
      extra: { nested: { confirmed: false } },
      says: ["a"], confirmed: false },
    /* never a proposal */
    { kind: "state", name: "fifth", street: "5th Street", from: "A Street", to: "B Street", says: ["a"] }
  ]
};
`;
{
  const spans = T.rowSpans(HAND);
  ok("three rows found, not the braces in comments and strings", spans.rows.length === 3, String(spans.rows.length));
  ok("each span is one object literal",
     spans.rows.every(s => HAND[s.start] === "{" && HAND[s.end - 1] === "}"));
  ok("the spans evaluate to the document's rows",
     JSON.stringify(spans.rows.map(s => new Function("return (" + HAND.slice(s.start, s.end) + ")")())) ===
     JSON.stringify(T.evalDocument(HAND).rows));
}

console.log("confirming one row");
{
  const out = T.setConfirmed(HAND, 0, true, "2026-12-03");
  const doc = T.evalDocument(out);
  ok("the row is confirmed, with its date", doc.rows[0].confirmed === true && doc.rows[0].confirmedOn === "2026-12-03");
  ok("the other rows are untouched", doc.rows[1].confirmed === false && doc.rows[2].confirmed === undefined);
  const a = HAND.split("\n"), b = out.split("\n");
  const changed = a.map((l, i) => l === b[i] ? null : i).filter(i => i !== null);
  ok("exactly one line of the file changed", a.length === b.length && changed.length === 1, JSON.stringify(changed));
  ok("…and it reads as a person would write it",
     b[changed[0]] === `      confirmed: true, confirmedOn: "2026-12-03",`, b[changed[0]]);
  ok("the note that SAYS 'confirmed: false' still says it", /A note that says confirmed: false/.test(out));
  ok("taking it back restores the file byte for byte", T.setConfirmed(out, 0, false) === HAND);

  const out2 = T.setConfirmed(HAND, 1, true, "2026-12-03");
  const d2 = T.evalDocument(out2);
  ok("a row's own flag is changed, not one nested inside it",
     d2.rows[1].confirmed === true && d2.rows[1].extra.nested.confirmed === false);
  ok("…and that too comes back exactly", T.setConfirmed(out2, 1, false) === HAND);
  ok("both rows can be confirmed one after the other",
     T.evalDocument(T.setConfirmed(out, 1, true, "2026-12-04")).rows.map(r => r.confirmedOn).join() === "2026-12-03,2026-12-04,");
}

console.log("refusing what it should not do");
{
  ok("a row that was never a proposal is refused",
     throwsWith(() => T.setConfirmed(HAND, 2, true, "2026-12-03"), /no `confirmed` flag/) === true);
  ok("a row already confirmed is refused",
     throwsWith(() => T.setConfirmed(T.setConfirmed(HAND, 0, true, "2026-12-03"), 0, true, "2026-12-03"), /already confirmed/) === true);
  ok("un-confirming a row that is not confirmed is refused",
     throwsWith(() => T.setConfirmed(HAND, 0, false), /not confirmed/) === true);
  ok("a row that does not exist is refused",
     throwsWith(() => T.setConfirmed(HAND, 9, true, "2026-12-03"), /no row 9/) === true);
  ok("a confirmation without a date is refused",
     throwsWith(() => T.setConfirmed(HAND, 0, true), /needs its date/) === true);
  ok("…and so is a date in another shape",
     throwsWith(() => T.setConfirmed(HAND, 0, true, "Dec. 3, 2026"), /needs its date/) === true);
  ok("a file with no rows array says so",
     throwsWith(() => T.rowSpans(`module.exports = { id: "x" };`), /no `rows: \[`/) === true);
}

console.log("rows written as JSON, the way the map tool writes them");
{
  const J = `module.exports = {
  id: "json-rows",
  rows: [
    {
      "kind": "state",
      "street": "1st Street",
      "from": { "px": [1, 2] },
      "to": { "px": [3, 4] },
      "confirmed": false
    },
    {
      "kind": "absent",
      "street": "2nd Street",
      "confirmed": false,
      "note": "x"
    }
  ]
};
`;
  const out = T.setConfirmed(J, 0, true, "2026-12-03");
  ok("a quoted key is found and the date is written quoted to match",
     /"confirmed": true, "confirmedOn": "2026-12-03"\n/.test(out), out.split("\n")[8]);
  ok("…and comes back exactly", T.setConfirmed(out, 0, false) === J);
  const out1 = T.setConfirmed(J, 1, true, "2026-12-03");
  ok("the second row, with a property after the flag",
     T.evalDocument(out1).rows[1].confirmedOn === "2026-12-03" && T.setConfirmed(out1, 1, false) === J);
}

console.log("a date somebody typed by hand");
{
  const H = HAND.replace(`      confirmed: false,\n      note: "A note`, `      confirmed: false,\n      confirmedOn: "1999-01-01",\n      note: "A note`);
  ok("the fixture took the edit", H !== HAND && T.evalDocument(H).rows[0].confirmedOn === "1999-01-01");
  const out = T.setConfirmed(H, 0, true, "2026-12-03");
  ok("an existing date is replaced, not doubled",
     T.evalDocument(out).rows[0].confirmedOn === "2026-12-03" && (out.match(/confirmedOn/g) || []).length === 1);
  const back = T.setConfirmed(out, 0, false);
  ok("taking it back removes the date with its line's comma",
     T.evalDocument(back).rows[0].confirmedOn === undefined && T.evalDocument(back).rows[0].confirmed === false &&
     T.stable(T.evalDocument(back)) === T.stable(T.evalDocument(HAND)));
}

console.log("a row in plain words");
{
  const names = { first: "First Street", second: "Second Street", third: "Third Street", fourth: "Fourth Street", fifth: "Fifth Street" };
  const doc = T.evalDocument(HAND), N = id => names[id];
  const whole = T.describeRow(doc.rows[0], doc, N), ext = T.describeRow(doc.rows[1], doc, N), st = T.describeRow(doc.rows[2], doc, N);
  ok("a whole-name change names both streets and says every stretch",
     /First Street becomes Second Street/.test(whole.claim) && /every stretch/.test(whole.claim), whole.claim);
  ok("…and says the stretch is worked out, not written", /works it out/.test(whole.puts), whole.puts);
  ok("an extent change says where the row puts it, a null end included",
     /today's 4th Street, from A Street to the east or south end of the street/.test(ext.puts), ext.puts);
  ok("a state row says the name and the stretch",
     /Fifth Street is the name in use/.test(st.claim) && /5th Street, from A Street to B Street/.test(st.puts));
  const unres = T.describeRow({ kind: "change", from: "first", to: "second", scope: "extent-unresolved" }, doc, N);
  ok("an unresolved change says it draws nothing", unres.draws === false && /Nothing is drawn/.test(unres.puts));
  ok("…and that the ground needs no check", unres.checks.find(c => c.key === "ground").applies === false);
  ok("the other two checks always apply",
     [whole, ext, st, unres].every(d => d.checks.find(c => c.key === "text").applies && d.checks.find(c => c.key === "row").applies));
  ok("an extent row's ground check mentions the cross streets",
     /cross streets/.test(ext.checks.find(c => c.key === "ground").detail));
  ok("a respelling reads as one",
     /First Street is respelled Furst Street/.test(
       T.describeRow({ kind: "change", from: "first", to: "first", toForm: "Furst Street", scope: "whole-name" }, doc, N).claim));
  ok("a name with no entity falls back to its id", /mystery becomes Second Street/.test(
       T.describeRow({ kind: "change", from: "mystery", to: "second", scope: "whole-name" }, doc, N).claim));
  ok("the date is said the way the document holds it",
     T.dateText({ date: { on: "1886-01-06" } }) === "on 1886-01-06" &&
     T.dateText({ date: { before: "1889-11-06" }, recorded: "1889-11-06" }) === "by 1889-11-06; printed or recorded 1889-11-06");
  ok("a sheet is not a textual document, and a report is",
     !T.isTextual({ type: "tract-map", alignment: {} }) && T.isTextual({ type: "news-report" }) && !T.isTextual({ type: "osm" }));
}

// --- 2. every textual document in the corpus -----------------------------------
console.log("every textual document in documents/");
{
  const DOCS = path.join(PROJECT, "documents");
  const ids = fs.readdirSync(DOCS, { withFileTypes: true })
    .filter(e => e.isDirectory() && !e.name.startsWith("_") && !e.name.startsWith("."))
    .map(e => e.name).filter(id => fs.existsSync(path.join(DOCS, id, id + ".js"))).sort();
  let textual = 0, rows = 0, waiting = 0;
  const unreadable = [], miscounted = [], unaddressable = [], notExact = [];
  for (const id of ids) {
    const text = fs.readFileSync(path.join(DOCS, id, id + ".js"), "utf8");
    let doc;
    try { doc = T.evalDocument(text); } catch (e) { unreadable.push(`${id}: ${e.message}`); continue; }
    if (!T.isTextual(doc)) continue;
    textual++;
    let spans;
    try { spans = T.rowSpans(text); } catch (e) { miscounted.push(`${id}: ${e.message}`); continue; }
    if (spans.rows.length !== (doc.rows || []).length) { miscounted.push(`${id}: ${spans.rows.length} found, ${doc.rows.length} rows`); continue; }
    rows += doc.rows.length;
    doc.rows.forEach((r, i) => {
      if (r.confirmed !== false) return;
      waiting++;
      try {
        const out = T.setConfirmed(text, i, true, "2000-01-01");
        if (T.setConfirmed(out, i, false) !== text) notExact.push(`${id}.rows[${i}]`);
      } catch (e) { unaddressable.push(`${id}.rows[${i}]: ${e.message}`); }
    });
  }
  console.log(`  --  ${textual} textual documents, ${rows} rows, ${waiting} waiting to be confirmed`);
  ok("every document file can be read by the tool", unreadable.length === 0, unreadable.slice(0, 5).join(" | "));
  ok("every textual document's rows can be told apart in its source", miscounted.length === 0, miscounted.slice(0, 5).join(" | "));
  ok("every unconfirmed row can be confirmed, and the edit proves itself", unaddressable.length === 0, unaddressable.slice(0, 5).join(" | "));
  ok("…and taken back, leaving the file byte for byte as it was", notExact.length === 0, notExact.slice(0, 8).join(", "));
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
