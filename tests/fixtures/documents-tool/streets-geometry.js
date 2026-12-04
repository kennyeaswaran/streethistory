// documents-browser-test fixture: a made-up street grid in the shape of
// data/streets-geometry.js, served as that file. Oak Street runs east-west;
// 1st, 2nd and 3rd Street cross it and share a vertex with it where they do,
// as OSM ways share a node. New Street lies apart, to the north.
// Never the real geometry.
const STREET_GEOMETRY = { signature: "fixture", data: { elements: [
  { type: "way", id: 1, tags: { name: "Oak Street", highway: "residential" },
    geometry: [{ lat: 34.05, lon: -118.30 }, { lat: 34.05, lon: -118.295 }, { lat: 34.05, lon: -118.285 },
               { lat: 34.05, lon: -118.275 }, { lat: 34.05, lon: -118.27 }] },
  { type: "way", id: 2, tags: { name: "1st Street", highway: "residential" },
    geometry: [{ lat: 34.055, lon: -118.295 }, { lat: 34.05, lon: -118.295 }, { lat: 34.045, lon: -118.295 }] },
  { type: "way", id: 3, tags: { name: "2nd Street", highway: "residential" },
    geometry: [{ lat: 34.055, lon: -118.285 }, { lat: 34.05, lon: -118.285 }, { lat: 34.045, lon: -118.285 }] },
  { type: "way", id: 4, tags: { name: "3rd Street", highway: "residential" },
    geometry: [{ lat: 34.055, lon: -118.275 }, { lat: 34.05, lon: -118.275 }, { lat: 34.045, lon: -118.275 }] },
  { type: "way", id: 5, tags: { name: "New Street", highway: "residential" },
    geometry: [{ lat: 34.06, lon: -118.30 }, { lat: 34.06, lon: -118.27 }] }
] } };
