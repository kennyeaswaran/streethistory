// A test fixture, not a document: tests/documents-browser-test.js serves this
// folder as documents/fx-report/. A newspaper report in the shape the real ones
// have, with one row of each kind the documents tool has to explain:
//   row 1  a whole-name change, waiting          (cites an id through an ALIAS)
//   row 2  a change on a stated stretch, waiting (the cross streets are shown)
//   row 3  a change left unresolved, waiting     (cites an excerpt that is missing)
//   row 4  a row written directly, never a proposal (no Confirm button)
// The comments and the note below contain "confirmed: false" and braces on
// purpose: the tool must change the row and not the prose.
module.exports = {
  id: "fx-report",
  title: "The Fixture Herald, Jan. 2, 1890, p. 3 — the council changes three street names",
  shortTitle: "the 1890 fixture renamings",
  url: "http://fixture.invalid/herald-1890-01-02",
  scan: "documents/fx-report/fx-report-clip.png",
  transcription: null,

  date: { before: "1890-01-02" },
  recorded: "1890-01-02",
  form: "textual",
  type: "news-report",
  attests: "built-by",
  completeness: "incidental",
  coverage: [[34.1, -118.3], [34.1, -118.2], [34.0, -118.2], [34.0, -118.3]],
  sweptFully: false,
  sweptFor: [],
  readBy: "human",

  excerpts: [
    { id: "lede",
      text: "The Council last evening adopted an ordinance changing the names of certain streets." },
    { id: "the-list",
      text: "Old street to New street; Elm street, from First to Second, to Oak street; " +
            "a portion of Elm street to New street.",
      note: "A note on the excerpt, which the tool shows under it." },
    { id: "unused",
      text: "An excerpt no row cites." }
  ],

  rows: [
    // UNQUALIFIED: a bare name. { not a row } and confirmed: false in a comment.
    { kind: "change", from: "fx-olde", to: "fx-new",
      scope: "whole-name",
      says: ["lede", "the-list"],
      mechanism: "renaming",
      confirmed: false,
      note: "Adopted Jan. 1, 1890. This note says confirmed: false and has a } in it." },
    { kind: "change", from: "fx-elm", to: "fx-oak",
      scope: "extent",
      street: "Oak Street", fromCross: "1st Street", toCross: "2nd Street",
      wording: "Elm street, from First to Second, to Oak street",
      says: ["the-list"],
      mechanism: "renaming",
      confirmed: false },
    { kind: "change", from: "fx-elm", to: "fx-nowhere",
      scope: "extent-unresolved",
      wording: "a portion of Elm street to New street",
      says: ["the-list", "PLACEHOLDER-missing"],
      confirmed: false },
    { kind: "change", from: "fx-old", to: "fx-new", scope: "whole-name", says: ["lede"] }
  ]
};
