// documents-browser-test fixture: generated/streets-data.js in miniature, for
// the made-up grid beside it. Oak Street west of 2nd was Elm Street once; New
// Street was Old Street; one trace of Elm Street has vanished; and two of the
// numbered streets carry their own names, from different years.
// Never the real generated data.
const NAME_CATEGORY_INDEX = {};
const STREET_DATA = {
  "Oak Street": { name: "Oak Street", orientation: "ew", segments: [
    { label: "west of 2nd Street", name: "Oak Street", entityId: "fx-oak", maxLng: -118.285,
      nameHistory: [{ name: "Elm Street", entityId: "fx-elm", until: "1890" }, { name: "Oak Street", entityId: "fx-oak", until: null }] },
    { label: "east of 2nd Street", name: "Oak Street", entityId: "fx-oak", minLng: -118.285 }
  ] },
  // 1st Street is known under its name from 1880, 2nd Street only from 1895:
  // an 1885 document that names both finds one "under that name that year".
  "1st Street": { name: "1st Street", orientation: "ns", segments: [
    { label: "the whole street", name: "1st Street", entityId: "fx-first",
      nameHistory: [{ name: "1st Street", entityId: "fx-first", from: "by 1880", until: null }] }
  ] },
  "2nd Street": { name: "2nd Street", orientation: "ns", segments: [
    { label: "the whole street", name: "2nd Street", entityId: "fx-second", earliest: { year: 1895, kind: "by" } }
  ] },
  "New Street": { name: "New Street", orientation: "ew", segments: [
    { label: "the whole street", name: "New Street", entityId: "fx-new",
      nameHistory: [{ name: "Old Street", entityId: "fx-old", until: "1890" }, { name: "New Street", entityId: "fx-new", until: null }] }
  ] }
};
const VANISHED_STREETS = [
  { entity: "fx-elm", asWritten: "Elm Street", doc: "fx-sheet", basis: "alignment", note: null,
    path: [[34.047, -118.30], [34.047, -118.29]] }
];
