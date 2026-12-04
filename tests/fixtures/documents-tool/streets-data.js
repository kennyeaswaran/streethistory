// documents-browser-test fixture: generated/streets-data.js in miniature, for
// the made-up grid beside it. Oak Street west of 2nd was Elm Street once; New
// Street was Old Street; and one trace of Elm Street has vanished.
// Never the real generated data.
const NAME_CATEGORY_INDEX = {};
const STREET_DATA = {
  "Oak Street": { name: "Oak Street", orientation: "ew", segments: [
    { label: "west of 2nd Street", name: "Oak Street", entityId: "fx-oak", maxLng: -118.285,
      nameHistory: [{ name: "Elm Street", entityId: "fx-elm", until: "1890" }, { name: "Oak Street", entityId: "fx-oak", until: null }] },
    { label: "east of 2nd Street", name: "Oak Street", entityId: "fx-oak", minLng: -118.285 }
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
