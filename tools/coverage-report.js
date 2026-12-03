// Streetymology coverage report. Run: node tools/coverage-report.js
// Compares street geometry against the data file and prints, per neighborhood,
// what still needs research — sorted by street length, so the prominent
// streets come first. Also flags data entries needing attention.

const PROJECT = require("path").join(__dirname, ".."); // the project root: this script lives one folder down
const fs = require("fs");
const dataSrc = fs.readFileSync(PROJECT + "/generated/streets-data.js", "utf8");
const { STREET_DATA } = new Function(dataSrc + "; return {STREET_DATA};")();
// NEIGHBORHOODS moved out of the data file on 2026-09-15 (checklist A); this
// script read it from there and had been crashing since.
const { NEIGHBORHOODS } = require(PROJECT + "/data/site-config.js");

let geom;
try {
  const gSrc = fs.readFileSync(PROJECT + "/data/streets-geometry.js", "utf8");
  const g = new Function(gSrc + "; return STREET_GEOMETRY;")();
  geom = g.data || g; // current ({signature, data}) or legacy format
} catch (e) {
  console.error("Could not read streets-geometry.js — open the map and click 'Save geometry file' first.");
  process.exit(1);
}

// The one normalisation every consumer shares (directionals + NAME_ALIASES).
const { normalizeName: normalize, NOT_STREETS } = require(PROJECT + "/data/site-config.js");

const R = 6371000;
function dist(a, b) { // meters between {lat,lon} points
  const dLat = (b.lat - a.lat) * Math.PI / 180, dLon = (b.lon - a.lon) * Math.PI / 180;
  const x = dLon * Math.cos((a.lat + b.lat) / 2 * Math.PI / 180);
  return R * Math.hypot(dLat, x);
}
const inBox = (p, b) => p.lat >= b.s && p.lat < b.n && p.lon >= b.w && p.lon < b.e;

// group ways by normalized name
const streets = new Map(); // name -> { length, hoods:Set, count }
for (const way of geom.elements || []) {
  if (!way.geometry || !way.tags || !way.tags.name) continue;
  if (NOT_STREETS.has(way.tags.name)) continue;   // not a street: nothing to research
  const name = normalize(way.tags.name, way.id);
  if (!streets.has(name)) streets.set(name, { length: 0, hoods: new Set(), count: 0 });
  const s = streets.get(name);
  s.count++;
  for (let i = 1; i < way.geometry.length; i++) s.length += dist(way.geometry[i - 1], way.geometry[i]);
  const mid = way.geometry[Math.floor(way.geometry.length / 2)];
  NEIGHBORHOODS.forEach(nb => { if (inBox(mid, nb.bbox)) s.hoods.add(nb.name); });
}

const km = m => (m / 1000).toFixed(1) + " km";

// --- entries with no geometry (likely a typo or outside coverage) ---
const orphans = Object.keys(STREET_DATA).filter(k => !streets.has(k));
if (orphans.length) {
  console.log("\n== Data entries with NO matching geometry (typo? outside coverage?) ==");
  orphans.forEach(k => console.log("  -", k));
}

// --- single-entry streets spanning multiple neighborhoods: review reminder ---
const review = [...streets.entries()].filter(([name, s]) =>
  STREET_DATA[name] && !STREET_DATA[name].segments && s.hoods.size > 1);
if (review.length) {
  console.log("\n== Extension review: single-entry streets spanning multiple neighborhoods ==");
  console.log("   (Confirm the entry's history applies to every stretch, or split into segments.)");
  review.forEach(([name, s]) => console.log(`  - ${name}  [${[...s.hoods].join(", ")}]`));
}

// --- per-neighborhood to-do lists ---
// THREE states, not two. Since the 2026-09-19 switchover every street in the
// geometry has an entry, because the generator mints a STUB for a name nobody
// has researched (category `stub`). Until 2026-12-02 this counted any entry as
// "researched", so it printed "256 researched, 3 to go" while 100-odd streets
// had nothing behind them but the OSM extract.
const segsOf = d => d.segments || [d];
const stubSegs = d => segsOf(d).filter(s => (s.categories || []).includes("stub")).length;
const undocumented = d => segsOf(d).every(s => !s.attested);
for (const nb of NEIGHBORHOODS) {
  const here = [...streets.entries()].filter(([, s]) => s.hoods.has(nb.name))
    .sort((a, b) => b[1].length - a[1].length);
  const missing = here.filter(([name]) => !STREET_DATA[name]);
  const stubs = here.filter(([name]) => STREET_DATA[name] && stubSegs(STREET_DATA[name]));
  const researched = here.length - missing.length - stubs.length;
  console.log(`\n== ${nb.name}: ${here.length} streets — ${researched} with a researched name, ` +
              `${stubs.length} whose name nobody has researched, ${missing.length} with no entry at all ==`);
  if (missing.length) {
    console.log("\n  No entry at all:");
    missing.forEach(([name, s]) => console.log(`  ${km(s.length).padStart(8)}  ${name}`));
  }
  if (stubs.length) {
    console.log("\n  Name not researched (a stub minted from OSM), longest first.");
    console.log("  * = no document speaks about any of its ground either:");
    stubs.forEach(([name, s]) => {
      const d = STREET_DATA[name], n = stubSegs(d), all = segsOf(d).length;
      console.log(`  ${km(s.length).padStart(8)}  ${undocumented(d) ? "*" : " "} ${name}` +
                  (n < all ? `  (${n} of its ${all} stretches)` : ""));
    });
  }
}
console.log("");
