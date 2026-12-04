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

console.log("giving a change row its stretch");
{
  const S = { street: "4th Street", fromCross: "B Street", toCross: "C Street" };
  // row 2 of HAND is an `extent` row that already has a stretch: its values change in place
  const out = T.setStretch(HAND, 1, S);
  const r = T.evalDocument(out).rows[1];
  ok("an extent row's stretch is replaced", r.street === "4th Street" && r.fromCross === "B Street" && r.toCross === "C Street" && r.scope === "extent");
  ok("…changing only the lines that hold it",
     out.split("\n").filter((l, i) => l !== HAND.split("\n")[i]).length === 1, out.split("\n")[18]);
  const gone = T.setStretch(HAND, 1, null);
  const g = T.evalDocument(gone).rows[1];
  ok("taking a stretch away leaves the row unresolved, with no street or crosses",
     g.scope === "extent-unresolved" && !("street" in g) && !("fromCross" in g) && !("toCross" in g), JSON.stringify(g));
  ok("…and keeps the rest of the row", g.extra.nested.confirmed === false && g.says.join() === "a");

  const U = HAND.replace(`scope: "extent",\n      street: "4th Street", fromCross: "A Street", toCross: null,`, `scope: "extent-unresolved",`);
  ok("the unresolved fixture took the edit", T.evalDocument(U).rows[1].scope === "extent-unresolved" && U !== HAND);
  const set = T.setStretch(U, 1, { street: "L. A. \"Live\" Way", fromCross: null, toCross: "B Street" });
  const sr = T.evalDocument(set).rows[1];
  ok("an unresolved row gets its stretch, a null end and an awkward name included",
     sr.scope === "extent" && sr.street === 'L. A. "Live" Way' && sr.fromCross === null && sr.toCross === "B Street");
  ok("…written on a line of its own, in the row's indentation",
     /\n      street: "L\. A\. \\"Live\\" Way", fromCross: null, toCross: "B Street",\n/.test(set), set.split("\n").slice(17, 20).join("|"));
  ok("…and clearing it again restores the file byte for byte", T.setStretch(set, 1, null) === U);

  const confirmed = T.setConfirmed(U, 1, true, "2026-12-03");
  const re = T.evalDocument(T.setStretch(confirmed, 1, S)).rows[1];
  ok("a confirmed row whose stretch changes is a proposal again, its date gone",
     re.confirmed === false && re.confirmedOn === undefined && re.street === "4th Street");
  ok("a whole-name row is refused: its document states no stretch",
     throwsWith(() => T.setStretch(HAND, 0, S), /whole name/) === true);
  ok("a row that is neither a renaming nor a name on a street is refused",
     throwsWith(() => T.setStretch(HAND.replace('{ kind: "state", name: "fifth"', '{ kind: "absent", name: "fifth"'), 2, S), /only a renaming, or a row that puts a name/) === true);
  ok("a stretch with no street is refused", throwsWith(() => T.setStretch(U, 1, { street: "", fromCross: "A", toCross: "B" }), /needs its street/) === true);
  ok("a stretch whose two ends are the same is refused",
     throwsWith(() => T.setStretch(U, 1, { street: "X", fromCross: "A", toCross: "A" }), /must differ/) === true);
  // An end that is a point on the street, and an end that is not known.
  const PT = { street: "4th Street", fromCross: "B Street", toCross: { ll: [34.051234, -118.254321], note: 'the "old" bend' } };
  const pt = T.setStretch(U, 1, PT), pr = T.evalDocument(pt).rows[1];
  ok("an end can be a point on the street, with a note of what it is",
     pr.scope === "extent" && pr.toCross.ll.join() === "34.051234,-118.254321" && pr.toCross.note === 'the "old" bend');
  ok("…written as the model writes a point",
     pt.includes(`toCross: { ll: [34.051234, -118.254321], note: "the \\"old\\" bend" },`), pt.split("\n").slice(17, 20).join("|"));
  const back = T.setStretch(pt, 1, S), br = T.evalDocument(back).rows[1];
  ok("a point end can be replaced by a cross street again, braces and all", br.toCross === "C Street" && br.fromCross === "B Street");
  ok("…and cleared, byte for byte", T.setStretch(pt, 1, null) === U);
  ok("a point that is not two numbers is refused",
     throwsWith(() => T.setStretch(U, 1, { street: "X", fromCross: "A", toCross: { ll: [34, "west"] } }), /each end is/) === true);

  const HALF = { street: "4th Street", fromCross: "B Street", toCross: { unknown: true } };
  const half = T.setStretch(U, 1, HALF), hr = T.evalDocument(half).rows[1];
  ok("a stretch with an end not known is recorded, and the row stays unresolved",
     hr.scope === "extent-unresolved" && hr.street === "4th Street" && hr.fromCross === "B Street" && hr.toCross.unknown === true);
  ok("…written so that it cannot be read as the street's own end", half.includes(`toCross: { unknown: true },`));
  ok("…and both ends may be unknown, the street alone recorded",
     T.evalDocument(T.setStretch(U, 1, { street: "4th Street", fromCross: { unknown: true }, toCross: { unknown: true } })).rows[1].scope === "extent-unresolved");
  const kept = T.evalDocument(T.setStretch(confirmed, 1, HALF)).rows[1];
  ok("recording what is known on a row that still draws nothing leaves its confirmation alone",
     kept.confirmed === true && kept.confirmedOn === "2026-12-03" && kept.street === "4th Street");
  const done = T.evalDocument(T.setStretch(T.setStretch(confirmed, 1, HALF), 1, S)).rows[1];
  ok("…and completing it, which puts it on the map, makes it a proposal again",
     done.scope === "extent" && done.confirmed === false && done.confirmedOn === undefined);
  ok("clearing a half-known stretch restores the file byte for byte", T.setStretch(half, 1, null) === U);
  const dh = T.describeRow(hr, T.evalDocument(half), id => id);
  ok("a half-known row says what is known and that nothing is drawn",
     dh.draws === false && /Nothing is drawn until both ends are known\. So far: today's 4th Street, from B Street to an end not yet known/.test(dh.puts), dh.puts);
  ok("a point end is described in words, not numbers",
     /from B Street to a point on the street \(the "old" bend\)/.test(T.describeRow(pr, T.evalDocument(pt), id => id).puts));

  // A row never marked as a proposal becomes one when its ground is edited.
  const AUTH = U.replace(`      says: ["a"], confirmed: false },`, `      says: ["a"] },`);
  const ar = T.evalDocument(T.setStretch(AUTH, 1, S)).rows[1];
  ok("a row written directly becomes a proposal when its stretch is chosen", AUTH !== U && ar.confirmed === false && ar.street === "4th Street");
}

console.log("adding a row, and removing one");
{
  const NEW = { from: "sixth", to: "seventh", scope: "extent-unresolved", says: ["a"], wording: "First street" };
  const out = T.addRow(HAND, NEW), rows = T.evalDocument(out).rows;
  ok("a new row is added at the end, waiting to be confirmed",
     rows.length === 4 && T.stable(rows[3]) === T.stable({ kind: "change", from: "sixth", to: "seventh", scope: "extent-unresolved",
       wording: "First street", says: ["a"], mechanism: "renaming", confirmed: false }), JSON.stringify(rows[3]));
  ok("…written as the rows above it are written",
     out.includes(`says: ["a"] },\n    { kind: "change", from: "sixth", to: "seventh",\n      scope: "extent-unresolved",\n      wording: "First street",\n` +
                  `      says: ["a"],\n      mechanism: "renaming",\n      confirmed: false }\n  ]`), out.split("\n").slice(-10).join("|"));
  ok("…and removing it again restores the file byte for byte", T.removeRow(out, 3) === HAND);
  const first = T.removeRow(HAND, 0), fr = T.evalDocument(first).rows;
  ok("a row in the middle of the file is removed with its comma and its lines",
     fr.length === 2 && fr[0].from === "third" && first.split("\n").length === HAND.split("\n").length - 5);
  ok("…and the comment above it is left where it was", first.includes("// The first row, explained by its comment { like this }.\n    { kind: \"change\", from: \"third\""));
  ok("a row written directly cannot be removed here", throwsWith(() => T.removeRow(HAND, 2), /written directly/) === true);
  ok("…nor a confirmed one, until its confirmation is taken back",
     throwsWith(() => T.removeRow(T.setConfirmed(HAND, 0, true, "2026-12-04"), 0), /take its confirmation back/) === true);
  const EMPTY = HAND.slice(0, HAND.indexOf("  rows: [")) + "  rows: []\n};\n";
  const one = T.addRow(EMPTY, NEW);
  ok("a document with no rows gets its first", T.evalDocument(EMPTY).rows.length === 0 && T.evalDocument(one).rows.length === 1 &&
     one.includes(`  rows: [\n    { kind: "change"`) && one.includes(`confirmed: false }\n  ]\n};`), one.slice(-200));
  ok("…and loses it again, byte for byte", T.removeRow(one, 0) === EMPTY);
  ok("a row that cites no excerpt of the document is refused",
     throwsWith(() => T.addRow(HAND, Object.assign({}, NEW, { says: ["nope"] })), /cites at least one excerpt/) === true);
  ok("…and one whose two names are the same", throwsWith(() => T.addRow(HAND, Object.assign({}, NEW, { to: "sixth" })), /respelling/) === true);
  ok("…and one that brings a stretch with it", throwsWith(() => T.addRow(HAND, Object.assign({}, NEW, { scope: "extent" })), /still to be chosen/) === true);
}

console.log("a row that puts a name on a street");
{
  // The document dedicates, opens or names a street: a state row. It is added
  // with no street, given its stretch next, and only then can be confirmed.
  const NEW = { kind: "state", name: "sixth", asWritten: "First street", attests: "planned-on", says: ["a"] };
  const out = T.addRow(HAND, NEW), r = T.evalDocument(out).rows[3];
  ok("it is added at the end, with the name as written and what it attests, and no street",
     T.stable(r) === T.stable({ kind: "state", name: "sixth", asWritten: "First street", attests: "planned-on", says: ["a"], confirmed: false }), JSON.stringify(r));
  ok("…written as a person would write it",
     out.includes(`    { kind: "state", name: "sixth", asWritten: "First street",\n      attests: "planned-on",\n      says: ["a"],\n      confirmed: false }\n  ]`), out.split("\n").slice(-7).join("|"));
  ok("…and what it attests is left out where it is the document's own",
     !("attests" in T.evalDocument(T.addRow(HAND, { kind: "state", name: "sixth", asWritten: "First street", says: ["a"] })).rows[3]));
  ok("it needs the name as the document writes it", throwsWith(() => T.addRow(HAND, { kind: "state", name: "sixth", asWritten: " ", says: ["a"] }), /as the document writes it/) === true);
  ok("…and a kind of attesting the model has", throwsWith(() => T.addRow(HAND, Object.assign({}, NEW, { attests: "imagined" })), /not one of the things/) === true);
  ok("with no street it cannot be confirmed", throwsWith(() => T.setConfirmed(out, 3, true, "2026-12-04"), /choose its stretch first/) === true);
  const d0 = T.describeRow(r, T.evalDocument(out), id => id);
  ok("…and says so in words", d0.draws === false && /does not yet say which/.test(d0.claim) && /cannot be confirmed until/.test(d0.puts), d0.claim);
  const placed = T.setStretch(out, 3, { street: "6th Street", fromCross: "A Street", toCross: { ll: [34.05, -118.25] } }), pr = T.evalDocument(placed).rows[3];
  ok("its stretch is written with the ends a state row has, from and to",
     pr.street === "6th Street" && pr.from === "A Street" && pr.to.ll.join() === "34.05,-118.25" && !("fromCross" in pr) && !("scope" in pr) && pr.confirmed === false);
  ok("…on a line of its own after the name",
     placed.includes(`asWritten: "First street",\n      street: "6th Street", from: "A Street", to: { ll: [34.05, -118.25] },\n      attests:`), placed.split("\n").slice(-8).join("|"));
  ok("…and then it can be confirmed", T.evalDocument(T.setConfirmed(placed, 3, true, "2026-12-04")).rows[3].confirmed === true);
  ok("taking the stretch away again restores the file byte for byte", T.setStretch(placed, 3, null) === out);
  ok("an end that is not known is refused: a name on a street has its whole stretch or none",
     throwsWith(() => T.setStretch(out, 3, { street: "6th Street", fromCross: "A Street", toCross: { unknown: true } }), /needs both ends/) === true);
  // row 3 of HAND is a state row written directly, with its stretch
  const moved = T.setStretch(HAND, 2, { street: "5th Street", fromCross: "A Street", toCross: "C Street" }), mr = T.evalDocument(moved).rows[2];
  ok("an existing row's stretch can be changed, and the row is then a proposal",
     mr.to === "C Street" && mr.from === "A Street" && mr.confirmed === false &&
     moved.split("\n").filter((l, i) => l !== HAND.split("\n")[i]).length === 1, JSON.stringify(mr));
}

console.log("excerpts that will have no row");
{
  const X = HAND.replace(`    { id: "a", text: "First street, changed to Second street; confirmed: false" }\n`,
    `    { id: "a", text: "First street, changed to Second street; confirmed: false" },\n` +
    `    { id: "b", text: "A heading, with a } in it " +\n            "over two lines." }\n`);
  ok("the fixture has a second excerpt, cited by no row", X !== HAND && T.unusedExcerpts(T.evalDocument(X)).map(x => x.id).join() === "b");
  const m = T.setExcerptMark(X, "b", "context");
  ok("an excerpt can be marked as one that will have no row, with the reason",
     T.evalDocument(m).excerpts[1].noRow === "context" && m.includes(`{ id: "b", noRow: "context", text: "A heading`));
  ok("…and is then no longer among those still to be dealt with", T.unusedExcerpts(T.evalDocument(m)).length === 0);
  const m2 = T.setExcerptMark(m, "b", "not-in-corpus");
  ok("the reason can be changed", T.evalDocument(m2).excerpts[1].noRow === "not-in-corpus");
  ok("an excerpt whose streets are not in the corpus yet is one to come back to, and is found as such",
     T.laterExcerpts(T.evalDocument(m2)).map(x => x.id).join() === "b" && T.laterExcerpts(T.evalDocument(m)).length === 0 &&
     T.unusedExcerpts(T.evalDocument(m2)).length === 0 && !("off-map" in T.NO_ROW));
  ok("taking the mark off restores the file byte for byte", T.setExcerptMark(m2, "b", null) === X);
  ok("an excerpt a row cites cannot be marked", throwsWith(() => T.setExcerptMark(X, "a", "context"), /row 1, 2, 3 cites this excerpt/) === true);
  ok("a reason that is not on the list is refused", throwsWith(() => T.setExcerptMark(X, "b", "because"), /not one of the reasons/) === true);
  ok("an excerpt that is not there is refused", throwsWith(() => T.setExcerptMark(X, "zz", "context"), /no excerpt "zz"/) === true);
}

console.log("street names in a sentence");
{
  const E = {
    "logan-ave": { spellings: [{ forms: ["Logan Avenue"] }] }, "ward-st": { spellings: [{ forms: ["Ward Street"] }] },
    "seventh-street": { spellings: [{ forms: ["7th Street"] }] }, "second-street": { spellings: [{ forms: ["2nd Street"] }] },
    "witmer-street": { spellings: [{ forms: ["Witmer Street"] }] }, "diamond-street": { spellings: [{ forms: ["Diamond Street"] }] },
    "diamond-ave": { spellings: [{ forms: ["Diamond Avenue"] }] }, "lake-st": { spellings: [{ forms: ["Lake Street"] }] },
    "lake-shore-ave": { spellings: [{ forms: ["Lake Shore Avenue"] }, { forms: ["Lakeshore Avenue"] }] },
    "los-angeles-street": { spellings: [{ forms: ["Los Angeles Street"] }] }, "main": { spellings: [{ forms: ["Calle Principal"] }, { forms: ["Main Street"] }] },
    "broadway": { spellings: [{ forms: ["Broadway"] }] }, "hancock": { spellings: [{ forms: ["Hancock Street"] }] }
  };
  const I = T.nameIndex(E), names = t => T.namesIn(t, I).map(n => n.text + "=" + n.ids.join("+")).join("; ");
  const c016 = "That the name of the street heretofore known as Logan avenue, extending from Ward to Seventh streets, through lot 2, block 37, of Hancock's survey, be changed to Witmer street.";
  ok("a name with its kind after it is found, and so is each name of a list that ends in one",
     names(c016) === "Logan=logan-ave; Ward=ward-st; Seventh=seventh-street; Witmer=witmer-street", names(c016));
  ok("…an ordinal word being the numbered street", T.namesIn(c016, I)[2].ids.join() === "seventh-street");
  ok("…and a surveyor is not his street", !/hancock/.test(names(c016)));
  const c020 = "the street heretofore known as Diamond street, extending from the west city line to Lake Shore avenue, and Lake Shore avenue, extending from Diamond to Second streets, in the city of Los Angeles";
  ok("the kind must agree, the longer name wins, and a city is not its street",
     names(c020) === "Diamond=diamond-street; Lake Shore=lake-shore-ave; Lake Shore=lake-shore-ave; Diamond=diamond-street; Second=second-street", names(c020));
  ok("a name with no kind of its own is found whole, in any of its spellings",
     names("from Broadway to the Calle Principal, now Main street") === "Broadway=broadway; Calle Principal=main; Main=main");
  ok("a list that opens with 'from' may end in one street, and a list that does not may not",
     names("From Ward and Logan to Seventh street; in the city of Los Angeles, and Main street") === "Ward=ward-st; Seventh=seventh-street; Main=main",
     names("From Ward and Logan to Seventh street; in the city of Los Angeles, and Main street"));
  ok("each find says where it is in the sentence", (n => c016.slice(n.start, n.end) === "Ward")(T.namesIn(c016, I)[1]));
  ok("a sentence that names no street of the corpus finds nothing", T.namesIn("The Council met at the usual hour.", I).length === 0);
}

console.log("a whole name, or a stretch");
{
  // row 1 of HAND is a whole-name change waiting to be confirmed; row 2 an extent
  const part = T.setWholeName(HAND, 0, false), pr = T.evalDocument(part).rows[0];
  ok("a whole-name row can be made a change on a stretch, with nothing chosen yet",
     pr.scope === "extent-unresolved" && !("street" in pr) && pr.confirmed === false, JSON.stringify(pr));
  ok("…changing one line", part.split("\n").filter((l, i) => l !== HAND.split("\n")[i]).length === 1);
  ok("…and back again, byte for byte", T.setWholeName(part, 0, true) === HAND);
  const whole = T.setWholeName(HAND, 1, true), wr = T.evalDocument(whole).rows[1];
  ok("a change on a stretch can be made a whole-name change, and its stretch goes",
     wr.scope === "whole-name" && !("street" in wr) && !("fromCross" in wr) && !("toCross" in wr), JSON.stringify(wr));
  ok("…and the rest of the row stays", wr.says.join() === "a" && wr.extra.nested.confirmed === false);
  const conf = T.setConfirmed(HAND, 0, true, "2026-12-03");
  const cr = T.evalDocument(T.setWholeName(conf, 0, false)).rows[0];
  ok("a confirmed row whose scope changes is a proposal again", cr.confirmed === false && cr.confirmedOn === undefined);
  ok("a row that is already what was asked for is refused",
     throwsWith(() => T.setWholeName(HAND, 0, true), /already about the whole name/) === true &&
     throwsWith(() => T.setWholeName(HAND, 1, false), /already about a stretch/) === true);
  ok("a row that is not a change is refused", throwsWith(() => T.setWholeName(HAND, 2, true), /only a change row/) === true);
}

console.log("rows worth looking for");
{
  const f = r => T.stretchFlag(r);
  ok("a change left unresolved is missing its stretch", f({ kind: "change", scope: "extent-unresolved" }) === "missing");
  ok("a stretch that runs to the street's own end on one side is open-ended",
     f({ kind: "change", scope: "extent", street: "A", fromCross: null, toCross: "B" }) === "open" &&
     f({ kind: "change", scope: "extent", street: "A", fromCross: "B" }) === "open");
  ok("…and on both sides it is the whole street", f({ kind: "change", scope: "extent", street: "A", fromCross: null, toCross: null }) === "whole");
  ok("an unresolved change that records its street, with an end still not known, is partial",
     f({ kind: "change", scope: "extent-unresolved", street: "A", fromCross: "B", toCross: { unknown: true } }) === "partial");
  ok("a stretch that ends at a point is not open-ended",
     f({ kind: "change", scope: "extent", street: "A", fromCross: "B", toCross: { ll: [34, -118] } }) === null);
  ok("a stretch between two cross streets, a whole-name change and a row of another kind are not flagged",
     f({ kind: "change", scope: "extent", street: "A", fromCross: "B", toCross: "C" }) === null &&
     f({ kind: "change", scope: "whole-name" }) === null && f({ kind: "absent", street: "A", from: null, to: null }) === null);
  ok("a name on a street is flagged the same way, by its own ends: no street yet, an open end, the whole street, or nothing",
     f({ kind: "state", name: "x" }) === "missing" && f({ kind: "state", street: "A", from: "B", to: null }) === "open" &&
     f({ kind: "state", street: "A", from: null, to: null }) === "whole" && f({ kind: "state", street: "A", from: "B", to: "C" }) === null);
}

console.log("where a stretch is on the ground");
// A made-up grid, in degrees. Oak Street runs east-west; 1st, 2nd and 3rd cross
// it and share a vertex with it where they do, as OSM ways share a node, and
// Top Street joins their north ends. Far Street runs between the two,
// 220 m north of Oak, with no vertex near anything: it meets nothing.
const way = (id, name, pts) => ({ id, tags: { name }, geometry: pts.map(([lat, lon]) => ({ lat, lon })) });
const GRID = [
  way(1, "Oak Street", [[34.05, -118.30], [34.05, -118.295], [34.05, -118.285], [34.05, -118.275], [34.05, -118.27]]),
  way(2, "North 1st Street", [[34.055, -118.295], [34.05, -118.295], [34.045, -118.295]]),
  way(3, "2nd Street", [[34.055, -118.285], [34.05, -118.285], [34.045, -118.285]]),
  way(4, "3rd Street", [[34.055, -118.275], [34.05, -118.275], [34.045, -118.275]]),
  way(5, "Far Street", [[34.052, -118.30], [34.052, -118.27]]),
  way(7, "Top Street", [[34.055, -118.30], [34.055, -118.295], [34.055, -118.285], [34.055, -118.275]]),
  way(6, "Not A Street", [[34.05, -118.29], [34.051, -118.29]])
];
const G = require("../data/street-ground.js");
const normalize = n => n.replace(/^(North|South|East|West)\s+/, "");
const streets = G.buildStreets(GRID, normalize, w => w.tags.name !== "Not A Street");
{
  ok("ways are keyed by their normalised name, and a listed non-street is left out",
     streets.has("1st Street") && !streets.has("North 1st Street") && !streets.has("Not A Street"));
  ok("an east-west street is measured by longitude and a north-south one by latitude",
     streets.get("Oak Street").axis === "lon" && streets.get("2nd Street").axis === "lat");
  const cx = G.crossings(streets, "Oak Street").map(c => c.name);
  ok("a street's crossings come west to east", cx.join() === "1st Street,2nd Street,3rd Street", cx.join());
  ok("…and a street that never meets it is not offered", !cx.includes("Far Street"));
  ok("on a north-south street they come north to south",
     G.crossings(streets, "2nd Street").map(c => c.name).join() === "Top Street,Oak Street", G.crossings(streets, "2nd Street").map(c => c.name).join());
  const st = G.stretch(streets, "Oak Street", "1st Street", "3rd Street");
  const lons = st.lines.flat().map(p => p[1]);
  ok("a stretch between two crossings is the pavement between them",
     st.problems.length === 0 && Math.min(...lons) === -118.295 && Math.max(...lons) === -118.275, JSON.stringify(st.lines));
  ok("…with its two ends named", st.ends[0].name === "1st Street" && st.ends[1].name === "3rd Street");
  const open = G.stretch(streets, "Oak Street", null, "2nd Street");
  ok("a null end runs to the street's own end on that side",
     Math.min(...open.lines.flat().map(p => p[1])) === -118.30 && Math.max(...open.lines.flat().map(p => p[1])) === -118.285);
  const same = G.stretch(streets, "Oak Street", "3rd Street", "1st Street");
  ok("the ends may be given either way round", JSON.stringify(same.lines) === JSON.stringify(st.lines));
  ok("two ends chosen backwards are put in the order a row writes them, west first",
     G.ordered(streets, "Oak Street", "3rd Street", "1st Street").join() === "1st Street,3rd Street" &&
     G.ordered(streets, "Oak Street", "1st Street", "3rd Street").join() === "1st Street,3rd Street");
  ok("…and north first on a north-south street",
     G.ordered(streets, "2nd Street", "Oak Street", "Top Street").join() === "Top Street,Oak Street");
  ok("…while a street's own end stays on its side",
     JSON.stringify(G.ordered(streets, "Oak Street", null, "1st Street")) === '[null,"1st Street"]' &&
     JSON.stringify(G.ordered(streets, "Oak Street", "3rd Street", undefined)) === '["3rd Street",null]');
  // a point for an end: a click beside the street, moved onto it
  const near = G.snap(streets.get("Oak Street"), 34.0504, -118.29);
  ok("a click beside a street is moved onto it", near.lat === 34.05 && near.lon === -118.29 && near.m > 30 && near.m < 60, JSON.stringify(near));
  ok("…and one past its end goes to the end", G.snap(streets.get("Oak Street"), 34.05, -118.31).lon === -118.3);
  const toPoint = G.stretch(streets, "Oak Street", "1st Street", { ll: [34.05, -118.29], note: "the bend" });
  ok("a stretch can end at a point between two crossings",
     toPoint.problems.length === 0 && !toPoint.partial && Math.max(...toPoint.lines.flat().map(p => p[1])) === -118.29 &&
     toPoint.ends[1].point === true && toPoint.ends[1].note === "the bend", JSON.stringify(toPoint.lines));
  ok("…and a point far from the street is a problem said in words",
     /the point is \d+ m from Oak Street/.test(G.stretch(streets, "Oak Street", "1st Street", { ll: [34.06, -118.29] }).problems.join()));
  ok("a point and a cross street chosen backwards are put in order",
     JSON.stringify(G.ordered(streets, "Oak Street", "3rd Street", { ll: [34.05, -118.29] })) === '[{"ll":[34.05,-118.29]},"3rd Street"]');
  const part = G.stretch(streets, "Oak Street", "1st Street", { unknown: true });
  ok("a stretch with an end not known has no pavement, and is not a problem",
     part.partial === true && part.lines.length === 0 && part.problems.length === 0);
  ok("…and still gives back the end that is known", part.ends[0].name === "1st Street" && part.ends[1] === null);
  ok("…and the unknown end stays on the side it was given",
     JSON.stringify(G.ordered(streets, "Oak Street", { unknown: true }, "1st Street")) === '[{"unknown":true},"1st Street"]');
  ok("a cross street that does not meet it is a problem said in words",
     /Far Street does not meet Oak Street/.test(G.stretch(streets, "Oak Street", "Far Street", "2nd Street").problems.join()));
  ok("…and so is a street that is not on the map",
     /Elm Street is not a street/.test(G.stretch(streets, "Elm Street", null, null).problems.join()));
  // cut mid-block: a band from the generated map, not at any vertex
  const cut = G.clip(streets.get("Oak Street"), -118.29, -118.28);
  ok("a band cuts a street between its vertices", cut.length === 1 &&
     Math.abs(cut[0][0][1] + 118.29) < 1e-9 && Math.abs(cut[0][cut[0].length - 1][1] + 118.28) < 1e-9, JSON.stringify(cut));
  const SD = { "Oak Street": { segments: [
      { label: "west part", maxLng: -118.285, entityId: "oak", nameHistory: [{ entityId: "elm" }, { entityId: "oak" }] },
      { label: "east part", minLng: -118.285, entityId: "oak", nameHistory: [{ entityId: "oak" }] }] },
    "Gone Street": { entityId: "elm-alias" } };
  const SDY = { "Oak Street": { segments: [
      { label: "a", maxLng: -118.285, entityId: "oak", nameHistory: [{ entityId: "elm", from: "by 1875", until: "1889" }, { entityId: "oak", from: "1889", until: null }] },
      { label: "b", minLng: -118.285, entityId: "elm", earliest: { year: 1893, kind: "by" } },
      { label: "c", entityId: "oak", nameHistory: [{ entityId: "elm", from: "by 1875", until: "?" }, { entityId: "oak", from: "?", until: null }] }] } };
  const [ya, yb, yc] = G.carrying(streets, SDY, "elm");
  ok("the map knows a name held on a stretch in a year only between a start and an end it has",
     G.heldIn(ya, 1880) && G.heldIn(ya, 1889) && !G.heldIn(ya, 1870) && !G.heldIn(ya, 1895));
  ok("…a name known only from a later year is not known earlier, and holds from then on", !G.heldIn(yb, 1889) && G.heldIn(yb, 1900));
  ok("…and an end that is not known shows nothing", !G.heldIn(yc, 1880));
  const car = G.carrying(streets, SD, "elm", id => id === "elm-alias" ? "elm" : id);
  ok("the map's stretches that carry a name are found, an alias folded in",
     car.map(c => c.street + "/" + c.label + "/" + c.current).join() === "Oak Street/west part/false,Gone Street/the whole street/true", JSON.stringify(car.map(c => [c.street, c.label, c.current])));
  ok("…each with its lines, cut at the stretch's own bounds",
     Math.max(...car[0].lines.flat().map(p => p[1])) === -118.285 && car[1].lines.length === 0);
}

// --- 2. every textual document in the corpus -----------------------------------
console.log("every textual document in documents/");
{
  const DOCS = path.join(PROJECT, "documents");
  const ids = fs.readdirSync(DOCS, { withFileTypes: true })
    .filter(e => e.isDirectory() && !e.name.startsWith("_") && !e.name.startsWith("."))
    .map(e => e.name).filter(id => fs.existsSync(path.join(DOCS, id, id + ".js"))).sort();
  let textual = 0, rows = 0, waiting = 0;
  const unreadable = [], miscounted = [], unaddressable = [], notExact = [], notAddable = [], notMarkable = [];
  const confirmedStreetless = []; let streetless = 0;
  let unusedTotal = 0;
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
    // A row can be added citing the document's first excerpt and taken out
    // again, and its first unused excerpt marked and unmarked, each leaving
    // the file byte for byte as it was.
    if ((doc.excerpts || []).length) {
      try {
        const added = T.addRow(text, { from: "a-made-up-id", to: "another-made-up-id", scope: "whole-name", says: [doc.excerpts[0].id] });
        if (T.removeRow(added, doc.rows.length) !== text) notAddable.push(`${id}: not restored`);
      } catch (e) { notAddable.push(`${id}: ${e.message}`); }
      const unused = T.unusedExcerpts(doc);
      unusedTotal += unused.length;
      if (unused.length) {
        try {
          if (T.setExcerptMark(T.setExcerptMark(text, unused[0].id, "context"), unused[0].id, null) !== text) notMarkable.push(`${id}: not restored`);
        } catch (e) { notMarkable.push(`${id}: ${e.message}`); }
      }
    }
    doc.rows.forEach((r, i) => {
      if (r.confirmed !== false) return;
      waiting++;
      // A row that puts a name on a street and has no street yet is the one
      // kind of waiting row that must NOT be confirmable (MODEL-SPEC §5.5).
      // The corpus has them whenever one is half made, so this is not a fault.
      if (r.kind === "state" && r.street == null) {
        streetless++;
        if (throwsWith(() => T.setConfirmed(text, i, true, "2000-01-01"), /choose its stretch first/) !== true) confirmedStreetless.push(`${id}.rows[${i}]`);
        return;
      }
      try {
        const out = T.setConfirmed(text, i, true, "2000-01-01");
        if (T.setConfirmed(out, i, false) !== text) notExact.push(`${id}.rows[${i}]`);
      } catch (e) { unaddressable.push(`${id}.rows[${i}]: ${e.message}`); }
    });
  }
  console.log(`  --  ${textual} textual documents, ${rows} rows, ${waiting} waiting to be confirmed` +
              (streetless ? ` (${streetless} of them a name on a street with no street chosen yet)` : ""));

  // THE STRETCHES, against the real streets. The documents tool offers a
  // street's crossings and writes the chosen ones into a row; tools/check-model.js
  // then insists each cross street meets the row's street. So the two must
  // agree about what "meets" means, and every stretch already in the corpus
  // (all of which the checker accepts) has to resolve here without complaint.
  const { normalizeName, isStreetWay } = require(path.join(PROJECT, "data/site-config.js"));
  const geo = new Function(fs.readFileSync(path.join(PROJECT, "data/streets-geometry.js"), "utf8") + "; return STREET_GEOMETRY;")();
  const real = G.buildStreets((geo.data || geo).elements, normalizeName, isStreetWay);
  let stretches = 0, settable = 0;
  const unresolved = [], notOffered = [], notSettable = [], notSwitchable = [];
  for (const id of ids) {
    const text = fs.readFileSync(path.join(DOCS, id, id + ".js"), "utf8");
    let doc; try { doc = T.evalDocument(text); } catch (e) { continue; }
    if (!T.isTextual(doc)) continue;
    doc.rows.forEach((r, i) => {
      // A name on a street: its stretch resolves on the real streets, and can be rewritten and taken away.
      if (r.kind === "state") {
        settable++;
        if (typeof r.street === "string") {
          stretches++;
          const st = G.stretch(real, r.street, r.from == null ? null : r.from, r.to == null ? null : r.to);
          if (st.problems.length || !st.lines.length) unresolved.push(`${id}.rows[${i}]: ${st.problems.join("; ") || "no pavement"}`);
        }
        try {
          const out = T.setStretch(text, i, { street: "Main Street", fromCross: "1st Street", toCross: "2nd Street" });
          const back = T.evalDocument(T.setStretch(out, i, null)).rows[i];
          if ("street" in back || "from" in back || "to" in back) notSettable.push(`${id}.rows[${i}]: did not clear`);
        } catch (e) { notSettable.push(`${id}.rows[${i}]: ${e.message}`); }
        return;
      }
      if (r.kind !== "change") return;
      if (r.scope === "extent") {
        stretches++;
        const st = G.stretch(real, r.street, r.fromCross == null ? null : r.fromCross, r.toCross == null ? null : r.toCross);
        if (st.problems.length || !st.lines.length) unresolved.push(`${id}.rows[${i}]: ${st.problems.join("; ") || "no pavement"}`);
        const offered = new Set(G.crossings(real, r.street).map(c => c.name));
        // (an end given as a point is not a cross street, and is not looked for among them)
        for (const c of [r.fromCross, r.toCross]) if (typeof c === "string" && !offered.has(c)) notOffered.push(`${id}.rows[${i}]: ${c} on ${r.street}`);
      }
      // Whichever the row is about, it can be made the other, and the edit proves itself.
      try {
        const sw = T.evalDocument(T.setWholeName(text, i, r.scope !== "whole-name")).rows[i];
        if (sw.scope !== (r.scope === "whole-name" ? "extent-unresolved" : "whole-name") || "street" in sw) notSwitchable.push(`${id}.rows[${i}]: wrong result`);
      } catch (e) { notSwitchable.push(`${id}.rows[${i}]: ${e.message}`); }
      if (r.scope === "extent" || r.scope === "extent-unresolved") {
        settable++;
        try {
          const out = T.setStretch(text, i, { street: "Main Street", fromCross: "1st Street", toCross: null });
          const back = T.evalDocument(T.setStretch(out, i, null)).rows[i];
          if (back.scope !== "extent-unresolved" || "street" in back) notSettable.push(`${id}.rows[${i}]: did not clear`);
        } catch (e) { notSettable.push(`${id}.rows[${i}]: ${e.message}`); }
      }
    });
  }
  console.log(`  --  ${stretches} rows with a stretch, ${settable} whose stretch could be chosen or changed`);
  ok("every stretch in the corpus resolves to pavement on the real streets", unresolved.length === 0, unresolved.slice(0, 5).join(" | "));
  ok("…and each of its cross streets is one the tool would have offered", notOffered.length === 0, notOffered.slice(0, 5).join(" | "));
  ok("every such row's stretch can be written and cleared, the edit proving itself", notSettable.length === 0, notSettable.slice(0, 5).join(" | "));
  ok("every change row can be switched between the whole name and a stretch", notSwitchable.length === 0, notSwitchable.slice(0, 5).join(" | "));
  console.log(`  --  ${unusedTotal} excerpts cited by no row and not marked`);
  ok("every textual document with an excerpt can take a new row and lose it again, byte for byte", notAddable.length === 0, notAddable.slice(0, 5).join(" | "));
  ok("…and have an unused excerpt marked and unmarked, byte for byte", notMarkable.length === 0, notMarkable.slice(0, 5).join(" | "));
  ok("every document file can be read by the tool", unreadable.length === 0, unreadable.slice(0, 5).join(" | "));
  ok("every textual document's rows can be told apart in its source", miscounted.length === 0, miscounted.slice(0, 5).join(" | "));
  ok("every unconfirmed row can be confirmed, and the edit proves itself", unaddressable.length === 0, unaddressable.slice(0, 5).join(" | "));
  ok("…except a name on a street that has no street yet, which is refused", confirmedStreetless.length === 0, confirmedStreetless.join(", "));
  ok("…and taken back, leaving the file byte for byte as it was", notExact.length === 0, notExact.slice(0, 8).join(", "));
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
