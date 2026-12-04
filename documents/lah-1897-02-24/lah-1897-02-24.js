// ★★ THE ADOPTION OF ORDINANCE NO. 4093, and the resolution of the Georgia
// question in one sentence: "A COMPROMISE ON THE GEORGIA BELL-NEVADA STREET TANGLE
// WAS REACHED BY NAMING THAT THOROUGHFARE GEORGIA STREET."
//
// That is exactly what `georgia-bell`'s third spelling period says — "reverted to
// Georgia by the 1897 council compromise" — and this is the contemporary report
// behind it, found nine days after the entity was written.
//
// ★ AND IT NAMES A DOCUMENT WORTH HUNTING. The ordinance passed "as amended in
// line with THE REPORT OF THE JOINT COMMITTEE, PRINTED IN THE HERALD SUNDAY
// MORNING, with but one or two unimportant changes." Sunday was Feb. 21, 1897. A
// printed list of the joint committee's amendments — the very document
// handbook/change-rows-amendment.md §10 needs in order to tell a real renaming
// from a draft name — was in the paper three days before the vote and is not in
// this corpus.
//
// "There was much argument over the matter, but personalities were barred. It is
// possible that an effort will be made to take the matter into court." Major Bell
// decided against it (documents/lah-1897-02-27).
//
// PROVENANCE. Clipping supplied by Kenny, 2026-09-06 (CDNC phrase search).

module.exports = {
  id: "lah-1897-02-24",
  title: "Los Angeles Herald, Feb. 24, 1897, p. 4 — the council passes the street-naming ordinance as amended by the joint committee; the Georgia Bell–Nevada tangle is compromised by naming the street Georgia",
  shortTitle: "the adoption of Ordinance No. 4093",
  url: "https://cdnc.ucr.edu/?a=d&d=LAH18970224.1.4",
  scan: "documents/lah-1897-02-24/lah-1897-02-24-clip.jpg",
  transcription: null,

  date: { on: "1897-02-23" },
  recorded: "1897-02-24",
  form: "textual",
  type: "news-report",
  attests: "built-by",
  completeness: "incidental",
  coverage: [[34.135, -118.325], [34.135, -118.155],
             [33.995, -118.155], [33.995, -118.325]],
  sweptFully: false,
  sweptFor: [],
  readBy: "human",

  excerpts: [
    { id: "passed-as-amended",
      text: "The city council yesterday passed the ordinance changing street names as amended in line " +
            "with the report of the joint committee, printed in The Herald Sunday morning, with but " +
            "one or two unimportant changes. A compromise on the Georgia Bell-Nevada street tangle " +
            "was reached by naming that thoroughfare Georgia street. There was much argument over the " +
            "matter, but personalities were barred. It is possible that an effort will be made to " +
            "take the matter into court.",
      note: "★ \"printed in The Herald Sunday morning\" — Feb. 21, 1897, the joint committee's " +
            "amendment list. Wanted." }
  ],

  rows: [
    // Audit 2026-09-18 (handbook/change-rows-audit-2026-09-18.md), bin A.
    // A RESPELLING (from === to), and the first REAL warrant for it: ord-4093's
    // row for the same event cites a PLACEHOLDER excerpt. This row is a second
    // witness with the words; whether to retire the placeholder row is Kenny's call.
    // UNQUALIFIED: "that thoroughfare" is the whole Georgia Bell–Nevada street.
    // ⚠ Lands on no ground today: `georgia-bell`'s only lettering is a 1915 sheet
    // (tr0030-086), after the change date, so the derivation has nothing to move.
    { kind: "change", from: "georgia-bell", to: "georgia-bell",
      scope: "whole-name",
      says: ["passed-as-amended"],
      toForm: "Georgia Street",
      confirmed: true, confirmedOn: "2026-12-03",
      note: "The joint committee's compromise, adopted with Ordinance No. 4093 on Feb. 23, 1897; the mayor signed the ordinance on Feb. 26." }
  ]
};
