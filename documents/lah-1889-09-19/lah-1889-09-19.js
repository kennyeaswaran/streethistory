// ★★ THIS ONE TOUCHES `diamond-street`, AND IT COMPLICATES IT.
//
// "That the name of that portion of DIAMOND STREET from Canal street to Lakeshore
// avenue, and the name of that portion of SECOND STREET from Lakeshore avenue to
// the west city line, be and the same are hereby changed to FIRST STREET."
//
// The `diamond-street` entity carries an identity decision made by Kenny on
// 2026-08-30: one entity covering both the 1884 Glassell plat's Diamond Street —
// modern Beverly Boulevard through that tract — and the modern Diamond Street
// that survives 869 m east. This ordinance describes a THIRD stretch, between
// Canal and Lakeshore, becoming a THIRD modern street. Whether it is part of
// either of those two, or a fourth thing entirely, is a geometry question this
// document cannot answer and nothing has been changed on the strength of it.
//
// NOTE ALSO WHAT IT DOES: it is one of the continuity changes Ordinance No. 48 was
// written for, five months later and one street at a time — two names on one line
// of pavement being made into one.
//
// THE SECOND CLIP is a different ordinance printed in the same column: an
// ordinance of intention to open and extend MAPLE STREET from its present
// southern terminus to the north line of Ellis Avenue. Not a renaming, kept
// because it dates Maple Street's southward growth (`maple-dtla`) and because it
// names the Ellis tract and St. James Park as its boundaries. It is a low-
// resolution crop and only its heading and dates were read.
//
// PROVENANCE. Two clippings supplied by Kenny, 2026-09-06 (CDNC phrase search).

module.exports = {
  id: "lah-1889-09-19",
  title: "Ordinance No. 364 (New Series), changing portions of Diamond Street and Second Street to First Street — adopted Sept. 16, 1889, approved Sept. 18, published Sept. 19, 1889 (with a second ordinance of the same day opening Maple Street)",
  shortTitle: "Ord. 364, Diamond and Second → First Street",
  url: "https://cdnc.ucr.edu/?a=d&d=LAH18890919.1.7",
  scan: "documents/lah-1889-09-19/lah-1889-09-19-clip.jpg",
  transcription: null,

  date: { on: "1889-09-16" },
  recorded: "1889-09-19",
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
      text: "AN ORDINANCE CHANGING THE NAMES OF CERTAIN STREETS IN THE CITY OF LOS ANGELES." },

    { id: "sec-1-diamond-first",
      text: "SECTION 1. That the name of that portion of Diamond street from Canal street to " +
            "Lakeshore avenue, and the name of that portion of Second street from Lakeshore avenue to " +
            "the west city line, be and the same are hereby changed to First street." },

    { id: "certification",
      text: "I hereby certify that the foregoing ordinance was adopted by the Council of the City of " +
            "Los Angeles at its meeting of September 16, 1889. FREEMAN G. TEED, City Clerk. Approved " +
            "this 18th day of September, 1889. HENRY T. HAZARD, Mayor." },

    { id: "maple-opening",
      text: "AN ORDINANCE DECLARING THAT THE PUBLIC INTEREST AND CONVENIENCE DEMANDS THE OPENING AND " +
            "EXTENDING OF MAPLE STREET, FROM ITS PRESENT SOUTHERN TERMINUS TO THE NORTH LINE OF ELLIS " +
            "AVENUE, AND FIXING THE LIMITS OF THE DISTRICT TO BE ASSESSED TO PAY THE COST OF THE " +
            "SAME.",
      note: "The second clip, and a partial reading: the body names the Ellis tract, Pearl Street and " +
            "St. James Park as boundaries of the assessment district, but the crop is too coarse to " +
            "quote. Adopted at the same Sept. 16, 1889 meeting." }
  ],

  rows: [
    // Audit 2026-09-18 (handbook/change-rows-audit-2026-09-18.md), bin B.
    // QUALIFIED, UNRESOLVED — deliberately. Canal Street is `canal-street-beaudry`,
    // on modern Beaudry Avenue, and 1st Street meets Beaudry at 0 m, so the EAST end
    // is safe. The WEST end, "Lakeshore avenue", is not: the likeliest reading is
    // 1st Street's own west end at Glendale Boulevard, where the Second Street Cable
    // Railway's franchise route ran "along said Lake Shore Avenue … to Diamond
    // Street" (see `lake-shore-ave`), but that is an inference from a franchise, and
    // the header's identity question about this stretch stands.
    // The ordinance's second clause ("Second street from Lakeshore avenue to the
    // west city line") gets no row: which entity that "Second street" is — the
    // downtown lineage extended west in 1889, or something else — is open (bin C).
    { kind: "change", from: "diamond-street", to: "first-street",
      scope: "extent-unresolved",
      street: "1st Street", fromCross: "Beverly Boulevard", toCross: { unknown: true },
      wording: "that portion of Diamond street from Canal street to Lakeshore avenue",
      says: ["sec-1-diamond-first", "certification"],
      mechanism: "renaming",
      confirmed: true, confirmedOn: "2026-12-03", 
      note: "Adopted Sept. 16, approved Sept. 18, 1889." }
  ]
};
