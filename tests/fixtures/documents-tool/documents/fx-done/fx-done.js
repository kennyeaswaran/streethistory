// documents-browser-test fixture: a textual document with nothing waiting. It
// is listed under "All" and "With rows", and not under "Waiting".
module.exports = {
  id: "fx-done",
  title: "An ordinance already confirmed", shortTitle: "a confirmed ordinance",
  url: "http://fixture.invalid/ord", scan: null, transcription: null,
  date: { on: "1885-05-05" }, form: "textual", type: "ordinance", attests: "built-by",
  completeness: "incidental", sweptFully: true, sweptFor: [], readBy: "human",
  // Its one sentence names four streets: the two of the renaming, and the two
  // cross streets of the stretch, which the map under the row picks out.
  excerpts: [{ id: "sec-1", text: "Old street, from First to Second streets, is hereby changed to New street." }],
  rows: [
    { kind: "change", from: "fx-old", to: "fx-new", scope: "whole-name", says: ["sec-1"],
      confirmed: true, confirmedOn: "2026-01-01" }
  ]
};
