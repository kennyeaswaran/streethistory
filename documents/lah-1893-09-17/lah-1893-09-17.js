// ORDINANCE NO. 1834, IN FULL — six changes, and every one of them UNQUALIFIED.
// No extents at all: "That the name of that certain street heretofore known as
// Balboa street is hereby changed to Norwood street."
//
// WORTH COMPARING WITH ITS NEIGHBOURS. Ordinance No. 48 of 1889 qualified all 212
// of its changes; Ordinance No. 3829 of Aug. 1896 qualified all fourteen; this one
// qualifies none, and Ordinance No. 3847 of Sept. 1896 qualifies all nine in the
// newspaper text and none in the minute book. The qualified/unqualified split is
// per-instrument and not a period style — this document is the cleanest evidence
// of that, because it sits between two omnibuses that both did qualify.
//
// ONE DRAFTING DETAIL: Section 1 covers "Old Compere street or Compere street",
// naming a street that had two names at once and settling both in one clause. The
// same device as "Mateo, or Shafer, street" in 1896.
//
// PROVENANCE. Clipping supplied by Kenny, 2026-09-06 (CDNC phrase search).

module.exports = {
  id: "lah-1893-09-17",
  title: "Ordinance No. 1834 (New Series), “An ordinance changing the names of certain streets” — adopted Sept. 11, 1893, approved Sept. 14, published Sept. 17, 1893",
  shortTitle: "Ord. 1834, Balboa → Norwood and five others",
  url: "https://cdnc.ucr.edu/?a=d&d=LAH18930917.1.11",
  scan: "documents/lah-1893-09-17/lah-1893-09-17-clip.jpg",
  transcription: null,

  date: { on: "1893-09-11" },
  recorded: "1893-09-17",
  form: "textual",
  type: "ordinance",
  attests: "built-by",
  completeness: "exhaustive-in-scope",
  coverage: [[34.135, -118.325], [34.135, -118.155],
             [33.995, -118.155], [33.995, -118.325]],
  sweptFully: false,
  sweptFor: [],
  readBy: "human",

  excerpts: [
    { id: "title",
      text: "AN ORDINANCE CHANGING THE NAMES of certain streets in the city of Los Angeles." },

    { id: "sec-1",
      text: "SECTION 1. That the name of that certain street heretofore known as Balboa street is " +
            "hereby changed to Norwood street. That the name of that certain street heretofore known " +
            "as Crescent avenue is hereby changed to Crescent Road. That the name of that certain " +
            "street heretofore known as Lincoln Place is hereby changed to Eighth street. That the " +
            "name of that certain street heretofore known as Clement street is hereby changed to " +
            "Seventeenth street. That the name of that certain street heretofore known as Old Compere " +
            "street or Compere street is hereby changed to Eighteenth street. That the name of that " +
            "certain street heretofore known as Shorb street is hereby changed to Twenty-fifth " +
            "street.",
      note: "Six changes, no extents. Note \"Old Compere street or Compere street\" — one street with " +
            "two current names, settled in passing." },

    { id: "certification",
      text: "I hereby certify that the foregoing ordinance was adopted by the council of the city of " +
            "Los Angeles at its meeting of September 11th, 1893. C. A. LUCKENBACH, City Clerk. " +
            "Approved this 14th day of September, 1893. T. E. ROWAN, Mayor." }
  ],

  rows: [
    // Audit 2026-09-18 (handbook/change-rows-audit-2026-09-18.md), bin A.
    // UNQUALIFIED, and read off the printed instrument itself. The derivation will
    // carry Eighth Street onto ALL of `lincoln-place`'s ground — which on the
    // Kennedy Tract (mr006-193) includes the stretch that is 8th PLACE today. That
    // is what the ordinance says; how part of it became 8th Place is undocumented.
    { kind: "change", from: "lincoln-place", to: "eighth-street",
      scope: "whole-name",
      says: ["sec-1", "certification"],
      mechanism: "renaming",
      confirmed: true, confirmedOn: "2026-12-03",
      note: "Adopted Sept. 11, approved Sept. 14 and published Sept. 17, 1893." }
  ]
};
