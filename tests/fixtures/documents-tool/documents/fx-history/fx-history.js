// documents-browser-test fixture: a textual document with no rows at all, as
// most newspaper reports and every book in the corpus are. The tool lists it
// under "All" and nowhere else, and Find reaches the words of its excerpt.
module.exports = {
  id: "fx-history",
  title: "A Fixture History of the City (1900)", shortTitle: "the fixture history",
  url: "http://fixture.invalid/history", scan: null, transcription: null,
  date: { on: "1900-01-01" }, form: "textual", type: "history", attests: "built-by",
  completeness: "incidental", sweptFully: false, sweptFor: [], readBy: "human",
  excerpts: [{ id: "p-12", text: "The old zanja ran where Quince street now is." }],
  rows: []
};
