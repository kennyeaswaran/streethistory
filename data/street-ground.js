// data/street-ground.js — where a row lands on the modern streets, shared by
// utilities/documents-tool.html and tests/test-documents-tool.js. Pure
// functions, no DOM, no fs: a <script> tag in the browser, require() in Node,
// the same arrangement as data/doc-geometry.js and data/doc-text.js.
//
// A textual row has no pixels. Its ground is a modern street between two
// cross streets (an `extent` row), or wherever the map already carries the old
// name (a `whole-name` row), or nothing yet (`extent-unresolved`). This module
// answers the three questions the documents tool asks about that:
//
//   crossings()  which streets meet this one, in order along it
//   stretch()    the pavement between two of them, as lines to draw
//   ordered()    two chosen ends put in the order a row writes them
//   snap()       a click beside a street, moved onto it
//   carrying()   the stretches of the GENERATED map that carry a name entity
//
// ★ IT MUST AGREE WITH THE GENERATOR AND THE CHECKER, because a stretch chosen
// here is written into a document and then read by them. Three things are
// copied from tools/generate.js and tools/check-model.js on purpose, and
// tests/test-documents-tool.js holds them to it on every extent row in the
// corpus:
//   - a street's AXIS: north-south if it spans more latitude than longitude
//     (in kilometres, 111 and 92.5 per degree), and then measured by latitude;
//   - where two streets MEET: the midpoint of their two nearest vertices
//     (generate.js crossScalar), which is why made-up streets in fixtures share
//     a vertex where they cross;
//   - that they meet AT ALL: nearest vertices within 60 m by the checker's
//     rough yardstick (check-model.js intersectionM). A cross street further
//     off than that is an error there, so it is not offered here.

(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.StreetGround = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const MEET_M = 60;                       // check-model.js: `m > 60` is an error
  const roughM = (p, q) => Math.hypot(p.lat - q.lat, (p.lon - q.lon) * 0.83) * 111000;

  // elements: the OSM ways of data/streets-geometry.js. normalizeName and
  // isStreetWay come from data/site-config.js, so one name table serves all.
  function buildStreets(elements, normalizeName, isStreetWay) {
    const streets = new Map();             // name -> { ways, points, axis, min, max }
    for (const w of elements || []) {
      if (!w.geometry || !w.tags || !w.tags.name) continue;
      if (isStreetWay && !isStreetWay(w)) continue;
      const n = normalizeName(w.tags.name, w.id);
      if (!streets.has(n)) streets.set(n, { name: n, ways: [], points: [] });
      const s = streets.get(n);
      s.ways.push(w.geometry);
      for (const p of w.geometry) s.points.push(p);
    }
    for (const s of streets.values()) {
      let a = Infinity, b = -Infinity, c = Infinity, d = -Infinity;
      for (const p of s.points) { if (p.lat < a) a = p.lat; if (p.lat > b) b = p.lat; if (p.lon < c) c = p.lon; if (p.lon > d) d = p.lon; }
      s.axis = (b - a) * 111 >= (d - c) * 92.5 ? "lat" : "lon";
      s.min = s.axis === "lat" ? a : c;
      s.max = s.axis === "lat" ? b : d;
    }
    return streets;
  }
  const scalar = (street, p) => street.axis === "lat" ? p.lat : p.lon;
  // `from` is the NORTH end of a north-south street and the WEST end of an
  // east-west one (MODEL-SPEC §5.4). Latitude falls going south, so the
  // canonical order is descending on the lat axis and ascending on lon.
  const canonical = (street, x, y) => street.axis === "lat" ? y - x : x - y;
  const endNames = street => street.axis === "lat" ? ["north", "south"] : ["west", "east"];

  // Where street `name` meets `other`: the generator's rule, or null.
  function meeting(streets, name, other) {
    const a = streets.get(name), b = streets.get(other);
    if (!a || !b || a === b) return null;
    let best = Infinity, bp = null, bq = null;
    for (const p of a.points) for (const q of b.points) {
      const d = Math.hypot(p.lat - q.lat, (p.lon - q.lon) * 0.83);
      if (d < best) { best = d; bp = p; bq = q; }
    }
    if (!bp) return null;
    const lat = (bp.lat + bq.lat) / 2, lon = (bp.lon + bq.lon) / 2;
    return { name: other, lat, lon, s: scalar(a, { lat, lon }), m: Math.round(best * 111000) };
  }

  // Every street that meets this one, in canonical order along it.
  function crossings(streets, name) {
    const a = streets.get(name);
    if (!a) return [];
    // A quick box test first: most of the city's streets are nowhere near.
    const pad = 0.001;
    let la = Infinity, lb = -Infinity, lc = Infinity, ld = -Infinity;
    for (const p of a.points) { if (p.lat < la) la = p.lat; if (p.lat > lb) lb = p.lat; if (p.lon < lc) lc = p.lon; if (p.lon > ld) ld = p.lon; }
    const out = [];
    for (const [other, b] of streets) {
      if (b === a) continue;
      if (!b.points.some(q => q.lat > la - pad && q.lat < lb + pad && q.lon > lc - pad && q.lon < ld + pad)) continue;
      const x = meeting(streets, name, other);
      if (x && x.m <= MEET_M) out.push(x);
    }
    return out.sort((x, y) => canonical(a, x.s, y.s) || (x.name < y.name ? -1 : 1));
  }

  // The parts of a street's ways whose scalar lies in [lo, hi], cut exactly at
  // the two bounds. -> [[ [lat, lon], ... ], ...]
  function clip(street, lo, hi) {
    const lines = [], within = v => v >= lo && v <= hi;
    for (const way of street.ways) {
      let cur = [];
      const flush = () => { if (cur.length > 1) lines.push(cur); cur = []; };
      for (let i = 0; i < way.length; i++) {
        const p = way[i], sp = scalar(street, p);
        if (i > 0) {
          // The edge q -> p may cross a bound (or both). Walk the crossings in
          // order: leaving ends the current line there, entering starts one.
          const q = way[i - 1], sq = scalar(street, q);
          let inside = within(sq);
          const cuts = [lo, hi].filter(v => Number.isFinite(v) && (sq - v) * (sp - v) < 0)
            .map(v => (v - sq) / (sp - sq)).sort((x, y) => x - y);
          for (const t of cuts) {
            const pt = [q.lat + t * (p.lat - q.lat), q.lon + t * (p.lon - q.lon)];
            if (inside) { cur.push(pt); flush(); } else cur = [pt];
            inside = !inside;
          }
        }
        if (within(sp)) cur.push([p.lat, p.lon]); else flush();
      }
      flush();
    }
    return lines;
  }

  // The two ways an end is written that are not a name or null: a point on
  // the street ({ ll: [lat, lng] }, MODEL-SPEC §5.4) and an end not known yet
  // ({ unknown: true }, §5.6).
  const isPoint = c => !!c && typeof c === "object" && Array.isArray(c.ll);
  const isUnknown = c => !!c && typeof c === "object" && c.unknown === true;

  // The nearest place ON a street to a point beside it, which is how a click
  // on the map becomes an end of a stretch. -> { lat, lon, m } (m: how far the
  // point was moved, rough metres), rounded to the six decimals a document
  // file carries.
  function snap(street, lat, lon) {
    const K = 0.83;                        // the same yardstick as roughM above
    let best = null;
    for (const way of street.ways) for (let i = 1; i < way.length; i++) {
      const ax = way[i - 1].lon * K, ay = way[i - 1].lat, dx = way[i].lon * K - ax, dy = way[i].lat - ay;
      const L = dx * dx + dy * dy;
      const t = L ? Math.max(0, Math.min(1, ((lon * K - ax) * dx + (lat - ay) * dy) / L)) : 0;
      const x = ax + t * dx, y = ay + t * dy, d = Math.hypot(lon * K - x, lat - y);
      if (!best || d < best.d) best = { d, lat: y, lon: x / K };
    }
    return best && { lat: +best.lat.toFixed(6), lon: +best.lon.toFixed(6), m: Math.round(best.d * 111000) };
  }

  // A stretch's ground. Each end is a cross-street name, null (the street's
  // own end on that side, as the generator reads it), a point, or unknown.
  // -> { lines, ends: [{ lat, lon, name | point } | null, …], problems: [sentence, …], partial }
  // `partial`: an end is not known, so there is no pavement to draw yet; the
  // end that IS known still comes back, to be marked.
  function stretch(streets, name, fromCross, toCross) {
    const st = streets.get(name), problems = [];
    if (!st) return { lines: [], ends: [null, null], problems: [`${name} is not a street on the modern map`], partial: false };
    const [fromEnd, toEnd] = st.axis === "lat" ? [st.max, st.min] : [st.min, st.max];
    const resolve = (c, own) => {
      if (c == null) return { s: own, end: null };
      if (isUnknown(c)) return { unknown: true, end: null };
      if (isPoint(c)) {
        const at = { lat: c.ll[0], lon: c.ll[1] }, near = snap(st, at.lat, at.lon);
        if (near && near.m > MEET_M) problems.push(`the point is ${near.m} m from ${name}`);
        return { s: scalar(st, at), end: { lat: at.lat, lon: at.lon, point: true, note: c.note || null } };
      }
      const x = meeting(streets, name, c);
      if (!x) { problems.push(`${c} is not a street on the modern map`); return null; }
      if (x.m > MEET_M) { problems.push(`${c} does not meet ${name} (nearest ${x.m} m)`); return null; }
      return { s: x.s, end: x };
    };
    const a = resolve(fromCross, fromEnd), b = resolve(toCross, toEnd);
    const ends = [a && a.end, b && b.end];
    if (!a || !b) return { lines: [], ends, problems, partial: false };
    if (a.unknown || b.unknown) return { lines: [], ends, problems, partial: true };
    if (Math.abs(a.s - b.s) < 4e-5) problems.push("the two ends are the same place, so the stretch covers nothing");
    return { lines: clip(st, Math.min(a.s, b.s), Math.max(a.s, b.s)), ends, problems, partial: false };
  }

  // The two ends in the order a row writes them: `from` is the first one
  // along the street (its north or west). Only two ends with a place of their
  // own (a cross street, a point) can be the wrong way round; the street's
  // own end and an end not known stay on the side they were given.
  function ordered(streets, name, a, b) {
    a = a == null ? null : a; b = b == null ? null : b;
    const st = streets.get(name);
    if (!st) return [a, b];
    const at = c => typeof c === "string" ? (meeting(streets, name, c) || {}).s
                  : isPoint(c) ? scalar(st, { lat: c.ll[0], lon: c.ll[1] }) : undefined;
    const x = at(a), y = at(b);
    return x !== undefined && y !== undefined && canonical(st, x, y) > 0 ? [b, a] : [a, b];
  }

  // The stretches of the GENERATED map (STREET_DATA) whose history includes a
  // name entity: what the public map says today about where that name has
  // been. `resolveId` folds an alias onto its entity.
  // -> [{ street, label, current, lines }]
  function carrying(streets, STREET_DATA, entityId, resolveId) {
    const R = resolveId || (x => x), want = R(entityId), out = [];
    for (const [key, v] of Object.entries(STREET_DATA || {})) {
      const st = streets.get(key);
      const segs = v.segments || [v];
      for (const seg of segs) {
        const hist = (seg.nameHistory || []).some(h => h.entityId && R(h.entityId) === want);
        const now = seg.entityId && R(seg.entityId) === want;
        if (!hist && !now) continue;
        let lines = [];
        if (st) {
          // A segment is a band on the street's own axis (minLat..maxLat or
          // minLng..maxLng), open-ended where a bound is absent.
          const lo = st.axis === "lat" ? seg.minLat : seg.minLng, hi = st.axis === "lat" ? seg.maxLat : seg.maxLng;
          lines = clip(st, lo === undefined ? -Infinity : lo, hi === undefined ? Infinity : hi);
        }
        // When the name held there, as far as the map knows: the years of
        // each period, `until` Infinity where it holds still and null where
        // the end is not known.
        const year = v => { const m = /\d{4}/.exec(v == null ? "" : String(v)); return m ? +m[0] : null; };
        const mine = (seg.nameHistory || []).filter(h => h.entityId && R(h.entityId) === want);
        const periods = mine.length
          ? mine.map(h => ({ since: year(h.from), until: h.until === null ? Infinity : year(h.until) }))
          : [{ since: seg.earliest && Number.isFinite(seg.earliest.year) ? seg.earliest.year : null, until: Infinity }];
        out.push({ street: key, label: seg.label || "the whole street", current: !!now, lines, periods });
      }
    }
    return out;
  }

  // Whether the map KNOWS the name held on that stretch in that year: a
  // period that had begun by then and had not ended. "Known by 1893" does not
  // show the name in 1889, and an end of "?" shows nothing after its start.
  const heldIn = (part, year) => Number.isFinite(year) && (part.periods || []).some(p =>
    p.since !== null && p.since <= year && p.until !== null && p.until >= year);

  return { MEET_M, buildStreets, scalar, endNames, meeting, crossings, clip, snap, stretch, ordered, carrying, heldIn, isPoint, isUnknown };
});
