// tests/test-doc-geometry.js — headless tests for the geometry core (MAP-TOOL-SPEC §6).
// Run: node tests/test-doc-geometry.js
// Fixtures are real project data — the live MR066-035 alignment and the live
// street geometry — so a regression here means the map tool would put
// something in the wrong place on a real sheet.

const PROJECT = require("path").join(__dirname, ".."); // the project root: this script lives one folder down
const fs = require("fs");
const path = require("path");
const G = require("../data/doc-geometry.js");

let pass = 0, fail = 0;
function ok(name, cond, detail) {
  if (cond) { pass++; console.log(`  ok  ${name}`); }
  else { fail++; console.error(`  FAIL ${name}${detail ? " — " + detail : ""}`); }
}
function near(a, b, tol) { return Math.abs(a - b) <= tol; }

// --- fixtures --------------------------------------------------------------
// THE LIVE DOCUMENT, not a frozen copy of it.
//
// There used to be a copy in fixtures/, because this suite once broke when
// MR066-035 was parked for a dry run — a test should fail because the code is
// wrong, not because someone reorganised a folder. But the copy went stale in
// the way copies do: it held an alignment made by the retired align.html,
// against a 747x1276 render under tracts/, a path that no longer exists. So
// the suite was checking the geometry core against a sheet placement the
// project had stopped using.
//
// Reading the live document instead fixes that, and the staleness risk it was
// guarding against is handled by deriving everything from the alignment rather
// than hardcoding it: the render's size comes from the control points, and the
// sample pixels are fractions of that. Re-align the sheet at any resolution
// and this suite follows it.
const DOC = "documents/mr066-035/mr066-035.js";
let align;
try { align = require("../" + DOC).alignment; }
catch (e) {
  console.error(`Could not read ${DOC} — this suite checks the geometry core against\n` +
                `that sheet's real alignment. If the document was parked or renamed,\n` +
                `point DOC at whichever sheet is now the benchmark.\n\n` + e.message);
  process.exit(1);
}
const fit = G.fitAlignment(align.points);
// The control points ARE the render's corners (0,0), (W,0), (0,H).
const W = Math.max(...align.points.map(p => p.px[0]));
const H = Math.max(...align.points.map(p => p.px[1]));
const SHEET = [[0, 0], [W, 0], [W, H], [0, H]];

const g = new Function(fs.readFileSync(path.join(PROJECT, "data/streets-geometry.js"), "utf8") +
                       "; return STREET_GEOMETRY;")();
const geom = g.data || g;
const normalize = n => n.replace(/^(North|South|East|West|N\.?|S\.?|E\.?|W\.?)\s+/i, "");
const streetPoints = new Map();
const ways = [];
for (const w of geom.elements) {
  if (!w.geometry || !w.tags || !w.tags.name) continue;
  const n = normalize(w.tags.name);
  if (!streetPoints.has(n)) streetPoints.set(n, []);
  streetPoints.get(n).push(...w.geometry);
  ways.push({ name: n, geometry: w.geometry });
}

console.log("alignment fit + round trip");
{
  // Control points must come back where they were put.
  let worst = 0;
  for (const p of align.points) {
    const [lat, lng] = G.scanToWorld(fit, p.px[0], p.px[1]);
    const dm = G.metres({ lat, lon: lng }, { lat: p.ll[0], lon: p.ll[1] });
    worst = Math.max(worst, dm);
  }
  ok("control points reproduce within 1 m", worst < 1, `worst ${worst.toFixed(2)} m`);

  // pixel -> world -> pixel is the property that matters for stored traces.
  let worstPx = 0;
  for (const [fx, fy] of [[0, 0], [0.4, 0.4], [1, 1], [0.12, 0.56]]) {
    const x = Math.round(fx * W), y = Math.round(fy * H);
    const [lat, lng] = G.scanToWorld(fit, x, y);
    const [bx, by] = G.worldToScan(fit, lat, lng);
    worstPx = Math.max(worstPx, Math.hypot(bx - x, by - y));
  }
  ok("scan->world->scan within 1 px", worstPx < 1, `worst ${worstPx.toFixed(3)} px`);

  // Sanity on scale: this render is 100 dpi, so ~0.5-0.7 m per pixel. A wrong
  // handedness or a transposed axis shows up here loudly.
  const [latA, lngA] = G.scanToWorld(fit, 0, 0);
  const [latB, lngB] = G.scanToWorld(fit, 100, 0);
  const mPerPx = G.metres({ lat: latA, lon: lngA }, { lat: latB, lon: lngB }) / 100;
  ok("scale is plausible (0.2-2 m/px)", mPerPx > 0.2 && mPerPx < 2, `${mPerPx.toFixed(3)} m/px`);

  // y grows downward in pixels, so a larger py must be further SOUTH.
  const [latTop] = G.scanToWorld(fit, W / 2, 0);
  const [latBottom] = G.scanToWorld(fit, W / 2, H);
  ok("pixel y increases southward", latBottom < latTop);
}

console.log("polygons");
{
  const square = [[0, 0], [0, 10], [10, 10], [10, 0]];
  ok("inside", G.pointInPolygon([5, 5], square));
  ok("outside", !G.pointInPolygon([15, 5], square));
  ok("outside (shared edge line, beyond)", !G.pointInPolygon([-1, 5], square));

  // A coverage ring in scan pixels becomes a ring on the earth.
  const ringLL = G.coverageToWorld(fit, SHEET);
  ok("coverage ring has 4 corners", ringLL.length === 4);
  const mid = G.scanToWorld(fit, W / 2, H / 2);
  ok("sheet centre is inside its own coverage", G.pointInPolygon(mid, ringLL));
  ok("a point well outside is outside", !G.pointInPolygon([34.05, -118.30], ringLL));
}

console.log("segmentsInBounds");
{
  const ringLL = G.coverageToWorld(fit, SHEET);
  const found = G.segmentsInBounds(ways, ringLL);
  const names = new Set(found.map(f => f.name));
  // The four streets MR066-035's own rows speak about — the Compromise
  // Subdivision's block. Its "Third St" is modern Miramar and its "Arnold St"
  // is modern 3rd, which is why this sheet is the benchmark.
  for (const expected of ["Bixel Street", "Miramar Street", "Boylston Street", "3rd Street"])
    ok(`finds ${expected}`, names.has(expected));
  ok("does not drag in far-away streets", !names.has("Alameda Street"),
      [...names].slice(0, 8).join(", "));
  ok("returns point runs", found.every(f => f.runs.every(r => r.length > 0)));
}

console.log("coverage is clipped at the boundary, not at the vertex");
{
  // A square ring, and a way whose two vertices sit outside it on either side:
  // OSM records long straight streets exactly like this, and testing only
  // vertices would report the way as absent from a polygon it crosses end to
  // end. On MR006-138 the vertex-only test silently dropped 127 m of Douglas
  // Street, which is what sent us looking.
  const ring = [[0, 0], [0, 10], [10, 10], [10, 0]];        // [lat, lon]
  const across = [{ lat: 5, lon: -5 }, { lat: 5, lon: 15 }];
  const got = G.segmentsInBounds([{ name: "across", geometry: across }], ring);
  ok("a way crossing with no vertex inside is still found", got.length === 1,
     JSON.stringify(got));
  const run = got[0].runs[0];
  ok("…and is clipped to the two boundary crossings",
     run.length === 2 && Math.abs(run[0].lon - 0) < 1e-9 && Math.abs(run[1].lon - 10) < 1e-9,
     JSON.stringify(run));

  // Entering: the run must start at the boundary, not at the first inside vertex.
  const entering = [{ lat: 5, lon: -5 }, { lat: 5, lon: 6 }];
  const e = G.segmentsInBounds([{ name: "in", geometry: entering }], ring)[0].runs[0];
  ok("entering starts at the boundary", Math.abs(e[0].lon - 0) < 1e-9, JSON.stringify(e));
  ok("…and keeps the inside vertex", Math.abs(e[e.length - 1].lon - 6) < 1e-9);

  // Leaving: likewise at the far end.
  const leaving = [{ lat: 5, lon: 6 }, { lat: 5, lon: 15 }];
  const l = G.segmentsInBounds([{ name: "out", geometry: leaving }], ring)[0].runs[0];
  ok("leaving ends at the boundary", Math.abs(l[l.length - 1].lon - 10) < 1e-9, JSON.stringify(l));

  // In and out and in again: two runs, not one.
  const weave = [{ lat: 5, lon: 2 }, { lat: 5, lon: 15 }, { lat: 8, lon: 15 }, { lat: 8, lon: 4 }];
  const wruns = G.segmentsInBounds([{ name: "weave", geometry: weave }], ring)[0].runs;
  ok("a way that leaves and returns yields two runs", wruns.length === 2,
     JSON.stringify(wruns.map(r => r.length)));

  const clear = [{ lat: 20, lon: 20 }, { lat: 30, lon: 30 }];
  ok("a way nowhere near it is still absent",
     G.segmentsInBounds([{ name: "far", geometry: clear }], ring).length === 0);

  ok("ringCrossings orders hits along the segment",
     G.ringCrossings({ lat: 5, lon: -5 }, { lat: 5, lon: 15 }, ring)
       .map(h => h.lon).every((v, i, a) => i === 0 || a[i - 1] <= v));
}

console.log("cross-street snapping");
{
  // Ground truth from tools/intersect.js: 3rd Street x Bixel Street.
  const pts3 = streetPoints.get("3rd Street"), ptsB = streetPoints.get("Bixel Street");
  let best = { d: Infinity };
  for (const p of pts3) for (const q of ptsB) {
    const d = Math.hypot(p.lat - q.lat, (p.lon - q.lon) * 0.83);
    if (d < best.d) best = { d, lat: (p.lat + q.lat) / 2, lon: (p.lon + q.lon) / 2 };
  }
  const target = { lat: best.lat, lon: best.lon };

  const snapped = G.snapOrPoint(streetPoints, "3rd Street", target,
                                (lat, lon) => G.worldToScan(fit, lat, lon));
  ok("a click at the intersection snaps to the cross-street",
     snapped.snapped && snapped.value === "Bixel Street", JSON.stringify(snapped.value));

  // Mid-block: walk ~120 m east along 3rd from that intersection. Nothing
  // should be within tolerance, so §5.4's point fallback must kick in.
  const midBlock = { lat: target.lat, lon: target.lon + 0.0013 };
  const pt = G.snapOrPoint(streetPoints, "3rd Street", midBlock,
                           (lat, lon) => G.worldToScan(fit, lat, lon), { maxM: 25 });
  ok("a mid-block click falls back to a pixel point",
     !pt.snapped && Array.isArray(pt.value.px), JSON.stringify(pt.value));
  ok("the fallback point is inside the render", pt.value.px &&
     pt.value.px[0] > -2000 && pt.value.px[1] > -2000);

  // Scanless documents (ordinances) have no pixel space to fall back into.
  const noScan = G.snapOrPoint(streetPoints, "3rd Street", midBlock, null, { maxM: 25 });
  ok("without an alignment the fallback is lat/lng", !noScan.snapped && Array.isArray(noScan.value.ll));

  const none = G.nearestCrossStreet(streetPoints, "3rd Street", { lat: 34.2, lon: -118.9 });
  ok("nothing near returns null", none === null);
}

console.log("scan placement (what the map tool stores)");
{
  // The tool holds a placement, not a screen position. Restoring one from a
  // saved alignment and re-deriving the corners must reproduce the alignment —
  // otherwise resuming a document silently moves the scan.
  const pl = G.placementFromAlignment(align.points, W, H);
  let worst = 0;
  for (const p of align.points) {
    const [lat, lng] = G.placementToWorld(pl, W, H, p.px[0], p.px[1]);
    worst = Math.max(worst, G.metres({ lat, lon: lng }, { lat: p.ll[0], lon: p.ll[1] }));
  }
  // 0.2 m is rounding: the corners are stored to six decimal places. This
  // read "within 2 m" until 2026-12-02, which was loose enough to pass while
  // the scale was being measured with the wrong yardstick.
  ok("placement reproduces the saved corners within 0.2 m", worst < 0.2, `worst ${worst.toFixed(2)} m`);

  const mPerPx = pl.mppx;
  ok("placement scale matches the fit (0.2-2 m/px)", mPerPx > 0.2 && mPerPx < 2, `${mPerPx.toFixed(3)}`);
  ok("rotation is small for a near-north-up sheet", Math.abs(pl.rot) < 0.6,
     `${(pl.rot * 180 / Math.PI).toFixed(2)}°`);

  // Round-trip through the alignment format: placement -> corners -> placement.
  const pts = [[0, 0], [W, 0], [0, H]].map(([px, py]) => {
    const [lat, lng] = G.placementToWorld(pl, W, H, px, py);
    return { px: [px, py], ll: [+lat.toFixed(6), +lng.toFixed(6)] };
  });
  const pl2 = G.placementFromAlignment(pts, W, H);
  const drift = G.metres({ lat: pl.lat, lon: pl.lng }, { lat: pl2.lat, lon: pl2.lng });
  ok("save -> reload -> save does not move the scan", drift < 0.5, `${drift.toFixed(3)} m`);
  ok("…nor change its scale", Math.abs(pl.mppx - pl2.mppx) < 0.002,
     `${pl.mppx.toFixed(4)} vs ${pl2.mppx.toFixed(4)}`);
  ok("…nor its rotation", Math.abs(pl.rot - pl2.rot) < 0.001);

  // The same on made-up sheets, so it does not rest on one real one: a small
  // error in scale is invisible on a 260 m tract map and metres wide on a city
  // map, and its size depends on which way the sheet is turned. Each case is a
  // placement written out as corners and read back, twenty times over, as
  // twenty sessions of opening and saving would do.
  const corners = (p, w, h) => [[0, 0], [w, 0], [0, h]].map(([px, py]) => {
    const [lat, lng] = G.placementToWorld(p, w, h, px, py);
    return { px: [px, py], ll: [+lat.toFixed(6), +lng.toFixed(6)] };
  });
  const apart = (a, b) => Math.max(...a.map((p, i) =>
    Math.hypot((p.ll[0] - b[i].ll[0]) * 110540,
               (p.ll[1] - b[i].ll[1]) * 111320 * Math.cos(p.ll[0] * Math.PI / 180))));
  for (const [what, w, h, mppx, deg] of [
    ["a tract sheet, north up", 1100, 1650, 0.25, 0],
    ["a tract sheet turned 90°", 1100, 1650, 0.25, 90],
    ["a city map, north up", 9000, 8000, 0.9, 0],
    ["a city map turned 37°", 9000, 8000, 0.9, 37],
    ["a city map turned 90°", 9000, 8000, 0.9, 90],
    ["a city map turned -120°", 9000, 8000, 0.9, -120]
  ]) {
    const made = { lat: 34.05, lng: -118.25, rot: deg * Math.PI / 180, mppx };
    const saved = corners(made, w, h);
    const back = G.placementFromAlignment(saved, w, h);
    // Measured as metres across the sheet's width, because that is what the
    // six-decimal rounding of a corner costs (about 0.1 m) whatever the scale.
    const acrossM = Math.abs(back.mppx - mppx) * w;
    ok(`${what}: reopening keeps the scale`, acrossM < 0.15,
       `${mppx} m/px came back as ${back.mppx.toFixed(5)}, ${acrossM.toFixed(2)} m across the sheet`);
    let pts = saved;
    for (let k = 0; k < 20; k++) pts = corners(G.placementFromAlignment(pts, w, h), w, h);
    ok(`${what}: twenty reopenings move no corner 0.3 m`, apart(pts, saved) < 0.3,
       `${apart(pts, saved).toFixed(2)} m`);
  }
}

console.log("which space a coverage ring is in");
{
  // The bug this replaces: "is the first x > 1000?". A polygon traced from the
  // sheet's top-left corner starts small, and seven of the corpus's fourteen
  // documents were being read as degrees — which silently turned every check
  // that uses the ring into a no-op.
  ok("a ring traced from near the top-left corner is still pixels",
     G.ringIsPixels([[88, 1533], [1039, 1520], [1062, 64], [297, 103]]));
  ok("…so is one that starts large", G.ringIsPixels([[1092, 878], [200, 100], [300, 900]]));
  ok("an LA lat/lng ring is not pixels",
     !G.ringIsPixels([[34.0625, -118.265], [34.0625, -118.26], [34.0585, -118.26]]));
  ok("a latitude over 90 gives it away", G.ringIsPixels([[91, 10], [20, 30], [40, 50]]));
  ok("so does a longitude over 180", G.ringIsPixels([[10, 181], [20, 30], [40, 50]]));
  ok("an empty or absent ring is not pixels",
     !G.ringIsPixels([]) && !G.ringIsPixels(null) && !G.ringIsPixels(undefined));

  // Round trip: a pixel ring through the alignment and back.
  const world = G.coverageToWorld(fit, [[0, 0], [100, 0], [0, 100]]);
  ok("converting a pixel ring gives a lat/lng ring", !G.ringIsPixels(world),
     JSON.stringify(world[0]));
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
