// ★ ONE STREET CUT INTO FOUR, which is the continuity principle running in
// reverse and the best illustration of it in the corpus.
//
// Lemon Street becomes Wilson Street from Seventh to the Wilson junction, EIGHTH
// STREET from Wilson easterly, SANTA CLARA STREET from Eleventh southerly, and
// KERCHEVAL STREET from Santa Clara to Santa Fe Avenue. A single name, four
// successors, one ordinance — because the pieces line up with four different
// through-routes.
//
// EVERY CHANGE HERE IS QUALIFIED, ten weeks before Ordinance No. 3829 does the
// same thing for fourteen more (documents/lah-1896-09-03). Whatever changed in
// the drafting office in 1896 — and documents/lah-1896-05-12 says the City
// Engineer took the work over that May — extents start appearing in these
// ordinances and keep appearing.
//
// ★ COOPER STREET IS HERE, three years after Ordinance No. 1613 abolished the name
// (documents/ord-1613, Apr. 1893, Wyoming and Cooper into Scott Avenue). Either a
// second Cooper Street, or the abolition did not take. The same puzzle as "Wyoming
// avenue" turning up in Jan. 1894 (documents/lah-1894-01-26).
//
// PROVENANCE. Clipping supplied by Kenny, 2026-09-06 (CDNC phrase search).

module.exports = {
  id: "lah-1896-06-16",
  title: "Los Angeles Herald, June 16, 1896, p. 5 — six qualified changes recommended, breaking Lemon Street into four differently named pieces",
  shortTitle: "the June 1896 Lemon Street recommendations",
  url: "https://cdnc.ucr.edu/?a=d&d=LAH18960616.1.5",
  scan: "documents/lah-1896-06-16/lah-1896-06-16-clip.jpg",
  transcription: null,

  date: { before: "1896-06-16" },
  recorded: "1896-06-16",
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
    { id: "lemon-and-others",
      text: "2. An ordinance changing the names of certain streets in the city of Los Angeles. " +
            "Following are the changes recommended: Lemon street, from Seventh to the junction with " +
            "Wilson street, to Wilson street; Lemon street, from Wilson street easterly to Hiscock & " +
            "Smith's second addition, to Eighth street; Lemon street, from Eleventh street southerly " +
            "to Santa Clara street, to Santa Clara street; Lemon street, from Santa Clara street to " +
            "Santa Fe avenue, to Kercheval street; South street, from Santa Fe avenue easterly, to " +
            "Tenth street; Cooper street, from Santa Fe avenue easterly, to Eleventh street. Adopted.",
      note: "★ Cooper Street, three years after documents/ord-1613 abolished the name." }
  ],

  rows: [
    // Audit 2026-09-18 (handbook/change-rows-audit-2026-09-18.md), bin B.
    // QUALIFIED, UNRESOLVED. Stage: the item closes "Adopted." after a numbered
    // "An ordinance changing the names …" — read as the ordinance adopted, not a
    // recommendation (contrast lah-1883-08-19).
    // ⚠ 2026-12-03: the clip was re-read and does end "Adopted.", so the
    // reading above stands as far as the crop goes. What the crop does not show
    // is whose report item "2." belongs to, which is what would say whether the
    // ordinance itself passed that day or a recommendation to pass one did.
    // Check that on the CDNC page before confirming. This file's title and
    // shortTitle say "recommended" / "recommendations", and the shortTitle is
    // what a popup would print ("renamed, per a newspaper report: …"), so
    // settle the wording at the same time.
    // Modern 8th Street does not meet
    // Wilson Street (nearest 495 m), and "Hiscock & Smith's second addition" is a
    // tract, not a cross street. The other five changes here need entities
    // (Wilson, Santa Clara, Kercheval, a South, a second Cooper): bin C.
    { kind: "change", from: "lemon-st-arts-district", to: "eighth-street",
      scope: "extent-unresolved",
      wording: "Lemon street, from Wilson street easterly to Hiscock & Smith's second addition, to Eighth street",
      says: ["lemon-and-others"],
      mechanism: "renaming",
      confirmed: true, confirmedOn: "2026-12-03" }
  ]
};
