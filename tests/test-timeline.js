// tests/test-timeline.js — the generator's timeline, on made-up evidence.
// Run: node tests/test-timeline.js
//
// timelineFor (tools/generate.js, MODEL-SPEC §6.2) turns the rows that speak
// about one piece of ground into the order of names on it. This suite runs the
// function itself — its source is cut out of tools/generate.js, not copied, so
// it cannot drift — on evidence written here. Nothing below reads a real
// document or a real name entity: a case that needed a particular street to
// stay as it is would fail the day a sheet was added (tests/README.md).

const fs = require("fs"), path = require("path"), vm = require("vm");
const PROJECT = path.join(__dirname, "..");
const src = fs.readFileSync(path.join(PROJECT, "tools/generate.js"), "utf8").split("\n");

// A section of generate.js: from the line that starts with `head` to the rule
// (// ----) that opens the next section.
function section(head) {
  const a = src.findIndex(l => l.startsWith(head));
  if (a < 0) { console.error(`Could not find "${head}" in tools/generate.js`); process.exit(1); }
  let b = a + 1;
  while (b < src.length && !src[b].startsWith("// ------")) b++;
  return src.slice(a, b).join("\n");
}

// Made-up name entities, in the shape of data/names.js.
const NAME_ENTITIES = {
  a: { spellings: [{ forms: ["Alder Street"] }] },
  b: { spellings: [{ forms: ["Birch Street"] }] },
  c: { spellings: [{ forms: ["Cedar Street"] }] },
  // Three spelling periods, the first two dated in prose (the shape of the
  // one real entity that has this).
  g: { spellings: [
    { forms: ["Gable Street"], from: "1874", until: "1889", source: { title: "prose", url: "https://example.org/1" } },
    { forms: ["Gable Bell Street"], from: "1889", source: { title: "prose", url: "https://example.org/2" } },
    { forms: ["Gable Street"] }] },
  // Two spelling periods, neither dated.
  l: { spellings: [{ forms: ["Larch Street"] }, { forms: ["Larch Avenue"] }] },
  // One spelling, dated in prose.
  p: { spellings: [{ forms: ["Plum Street"], from: "1853", source: { title: "prose", url: "https://example.org/3" } }] }
};
const { normalizeName } = require("../data/site-config.js");
const report = { notes: [], revived: [] };
const sandbox = { NAME_ENTITIES, normalizeName, report, console };
vm.createContext(sandbox);
vm.runInContext(
  section("// Dates. Partial ISO strings") + "\n" +
  section("// Names: canonical forms, rendering expansion, matching.") + "\n" +
  section("// Timeline for one elementary interval") + "\n" +
  ";this.API = { timelineFor };", sandbox);
const { timelineFor } = sandbox.API;

// --- evidence, written the way the generator hands it over ------------------
let n = 0;
const doc = date => ({ id: "doc" + (++n), date: { on: date }, url: "https://example.org/doc" + n });
const sight = (entity, date, asWritten, attests) =>
  ({ kind: "state", entity, doc: doc(date), asWritten: asWritten || NAME_ENTITIES[entity].spellings[0].forms[0], attests: attests || "built-by" });
const planned = (entity, date) => sight(entity, date, null, "planned-on");
const change = (from, to, date, extra) => ({ kind: "change", from, to, date, doc: doc(date), toForm: null, mechanism: null, ...extra });
const now = entity => ({ kind: "state", entity, doc: doc("2026-01-01"), asWritten: "x", attests: "built-by", osm: true });
const run = rows => { report.notes.length = 0; report.revived.length = 0; return timelineFor("Test Street", { a: 0, b: 1, rows }); };
// "Alder Street by 1875 → ?" — the way a popup reads a period.
const show = tl => tl.map(p =>
  `${p.form} ${p.startKind === "by" ? "by " : ""}${p.start || "?"}${p.startKind === "prose" ? " (prose)" : ""} → ` +
  `${p.end === null ? "now" : p.end}`).join(" | ");

let pass = 0, fail = 0;
const ok = (name, cond, detail) => cond ? (pass++, console.log("  ok  " + name))
                                        : (fail++, console.error("  FAIL " + name + (detail ? " — " + detail : "")));
const reads = (name, rows, want) => { const got = show(run(rows)); ok(name, got === want, `got  ${got}\n        want ${want}`); return got; };
const all = [];   // every timeline built below, for the rules at the end
const keep = rows => { const tl = run(rows); all.push({ rows, tl }); return tl; };

console.log("one name");
reads("two sightings of one name are one period (the constancy rule)",
  [sight("a", "1875"), sight("a", "1888"), now("a")], "Alder Street by 1875 → now");
reads("a planning act dates the start exactly",
  [planned("a", "1849"), now("a")], "Alder Street 1849 → now");
reads("a name only the base map shows has no start",
  [now("a")], "Alder Street ? → now");
reads("with nothing on the base map, the last name ends unknown",
  [sight("a", "1875")], "Alder Street by 1875 → ?");

console.log("two names");
reads("with no change row, the old name ends unknown and the new one starts by its sighting",
  [planned("a", "1849"), sight("b", "1885"), now("b")], "Alder Street 1849 → ? | Birch Street by 1885 → now");
reads("a change row pins both sides",
  [planned("a", "1849"), change("a", "b", "1897-02-23"), now("b")],
  "Alder Street 1849 → 1897-02-23 | Birch Street 1897-02-23 → now");
reads("a change out of a name nothing letters here implies that name",
  [change("a", "b", "1897-02-23"), now("b")], "Alder Street ? → 1897-02-23 | Birch Street 1897-02-23 → now");
{
  const tl = run([planned("a", "1849"), sight("b", "1890"), change("a", "b", "1897-02-23"), now("b")]);
  ok("a change still dates the transition when the new name is lettered before it",
     show(tl) === "Alder Street 1849 → 1897-02-23 | Birch Street 1897-02-23 → now", show(tl));
  ok("and the early sighting stays with the new name", tl[1].ctx.sightings.some(s => s.doc.date.on === "1890"));
}
reads("a third name in between leaves the changed name implied, not stretched over it",
  [planned("a", "1849"), sight("c", "1873"), change("a", "b", "1897-02-23"), now("b")],
  "Alder Street 1849 → ? | Cedar Street by 1873 → ? | Alder Street ? → 1897-02-23 | Birch Street 1897-02-23 → now");
{
  run([change("a", "b", "1874-02-26"), change("a", "b", "1874-02-27"), now("b")]);
  ok("the same renaming in two documents is not reported as a conflict", report.notes.length === 0, report.notes.join(" | "));
  const tl = run([change("a", "b", "1874-02-26"), change("c", "b", "1880"), now("b")]);
  ok("a different renaming into the name already in force is reported", report.notes.length === 1, report.notes.join(" | "));
  ok("and does not disturb the order", show(tl) === "Alder Street ? → 1874-02-26 | Birch Street 1874-02-26 → now", show(tl));
}

console.log("a name that comes back");
{
  const tl = run([planned("a", "1849"), sight("b", "1873"), sight("a", "1893"), now("a")]);
  ok("revived by a later sighting", show(tl) === "Alder Street 1849 → ? | Birch Street by 1873 → ? | Alder Street by 1893 → now", show(tl));
  ok("and reported for a human eye", report.revived.length === 1 && /Alder Street \(1849\) → Birch Street → Alder Street \(1893\)/.test(report.revived[0]), report.revived.join(" | "));
}
reads("revived by a change row",
  [sight("a", "1884"), sight("b", "1886"), change("b", "a", "1893-05"), now("a")],
  "Alder Street by 1884 → ? | Birch Street by 1886 → 1893-05 | Alder Street 1893-05 → now");
reads("revived with nothing but the base map to say so",
  [sight("a", "1886"), sight("b", "1887"), now("a")], "Alder Street by 1886 → ? | Birch Street by 1887 → ? | Alder Street ? → now");
reads("A, then B, then A, then B (a renaming, its repeal, and the renaming again)",
  [sight("a", "1878"), change("a", "b", "1908-07"), change("b", "a", "1908-12"), change("a", "b", "1924-04"), now("b")],
  "Alder Street by 1878 → 1908-07 | Birch Street 1908-07 → 1908-12 | Alder Street 1908-12 → 1924-04 | Birch Street 1924-04 → now");

console.log("a sheet that still letters a name an ordinance ended");
{
  const tl = run([planned("a", "1849"), change("a", "b", "1897-02-23"), sight("a", "1899"), now("b")]);
  ok("does not revive it", show(tl) === "Alder Street 1849 → 1897-02-23 | Birch Street 1897-02-23 → now", show(tl));
  ok("and is filed with the period the ordinance closed", tl[0].ctx.sightings.some(s => s.doc.date.on === "1899"));
  ok("without a revival report", report.revived.length === 0);
}
reads("unless the name really does hold the ground again",
  [planned("a", "1849"), change("a", "b", "1889-05"), sight("a", "1915"), now("a")],
  "Alder Street 1849 → 1889-05 | Birch Street 1889-05 → ? | Alder Street by 1915 → now");

console.log("spelling periods");
reads("a sighting dates the spelling it letters, not the entity's first spelling",
  [sight("c", "1886"), sight("g", "1915", "GABLE ST."), now("g")],
  "Cedar Street by 1886 → ? | Gable Street by 1915 → now");
reads("prose-dated spellings are not printed ahead of another name a document puts here",
  [sight("c", "1901"), now("g")], "Cedar Street by 1901 → ? | Gable Street ? → now");
reads("on ground where the name is the first thing known, its prose history stands",
  [now("g")], "Gable Street 1874 (prose) → 1889 | Gable Bell Street 1889 (prose) → ? | Gable Street ? → now");
reads("respelling rows pin the boundaries",
  [sight("g", "1875", "Gable St"), change("g", "g", "1889-05-10", { toForm: "Gable Bell Street" }),
   change("g", "g", "1897-02-23", { toForm: "Gable Street" }), now("g")],
  "Gable Street by 1875 → 1889-05-10 | Gable Bell Street 1889-05-10 → 1897-02-23 | Gable Street 1897-02-23 → now");
reads("an undated respelling is dated by the first sheet to letter it",
  [sight("l", "1875", "Larch St"), sight("l", "1883", "LARCH AVENUE"), sight("b", "1894"), now("b")],
  "Larch Street by 1875 → ? | Larch Avenue by 1883 → ? | Birch Street by 1894 → now");
reads("a dead name is shown through to its last spelling",
  [sight("l", "1875", "Larch St"), sight("b", "1894"), now("b")],
  "Larch Street by 1875 → ? | Larch Avenue ? → ? | Birch Street by 1894 → now");
reads("a single prose-dated spelling supplies a start only where the name is first on the ground",
  [now("p")], "Plum Street 1853 (prose) → now");
reads("and not after another name",
  [sight("a", "1870"), now("p")], "Alder Street by 1870 → ? | Plum Street ? → now");

console.log("rules every timeline above must keep");
[
  [planned("a", "1849"), sight("b", "1873"), sight("a", "1893"), now("a")],
  [sight("a", "1878"), change("a", "b", "1908-07"), change("b", "a", "1908-12"), change("a", "b", "1924-04"), now("b")],
  [sight("c", "1886"), sight("g", "1915", "GABLE ST."), now("g")],
  [sight("g", "1875", "Gable St"), change("g", "g", "1889-05-10", { toForm: "Gable Bell Street" }), sight("g", "1915", "Gable St"), now("g")],
  [planned("a", "1849"), sight("c", "1873"), change("a", "b", "1897-02-23"), sight("a", "1899"), now("b")],
  [sight("l", "1883", "LARCH AVENUE"), sight("l", "1875", "Larch St"), change("l", "b", "1894"), now("b")],
  [change("a", "b", "1880"), sight("g", "1890", "Gable Bell St"), change("g", "c", "1897"), now("c")]
].forEach(keep);
const yr = d => d && d !== "?" ? +d.slice(0, 4) : null;
ok("no period ends before it starts",
   all.every(({ tl }) => tl.every(p => yr(p.start) === null || yr(p.end) === null || yr(p.start) <= yr(p.end))),
   all.map(x => show(x.tl)).join("\n        "));
ok("periods are in date order",
   all.every(({ tl }) => { let last = 0; return tl.every(p => { const y = yr(p.start) || yr(p.end) || last; const good = y >= last; last = Math.max(last, y); return good; }); }),
   all.map(x => show(x.tl)).join("\n        "));
ok("the name on the base map is the last period, and the only open one",
   all.every(({ tl }) => tl[tl.length - 1].end === null && tl.slice(0, -1).every(p => p.end !== null)));
ok("neighbouring periods never repeat a name in the same spelling",
   all.every(({ tl }) => tl.every((p, i) => !i || p.entity !== tl[i - 1].entity || p.form !== tl[i - 1].form)),
   all.map(x => show(x.tl)).join("\n        "));
ok("every dated sighting is kept by exactly one period",
   all.every(({ rows, tl }) => rows.filter(r => r.kind === "state" && !r.osm)
     .every(r => tl.filter(p => p.ctx.sightings.includes(r)).length === 1)));

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
