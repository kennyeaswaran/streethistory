// names.js — authored name ENTITIES (MODEL-SPEC.md §3).
//
// A name entity is a naming lineage, not a string. Two occurrences are the
// same entity iff connected by a chain of propagation (origin, extension,
// renaming, transfer). Default when uncertain: SEPARATE entities — merging
// later is cheap (fold B into A, keep B's id in `aliases`), splitting is not.
//
// Fields (see MODEL-SPEC.md §3 for semantics):
//   spellings[]   ordered spelling periods; last = display name. Each period:
//                 { forms: [...], disambiguation?, from?, until?, source? }
//                 from/until ONLY for prose-attested periods with no document
//                 rows to derive from (each such period must carry `source`).
//   namedAfter    who/what the name honors ({{...}} marks the link span), or null
//   namedAfterLink, categories, sources, disputed, note, possiblySameAs, aliases
//                 A source is { title, url }, plus `context: true` when it is a
//                 document in documents/ cited for something other than this
//                 name appearing on it (an earlier sheet of the same land, an
//                 ordinance that uses the street as a boundary). The flag is
//                 about this entity's citation only.
//   basis         how strongly the identification is grounded (§3.1), plus
//                 searched / rival / refuted / sharesWarrantWith
//   *Approved     the last version of a public field a HUMAN wrote (§3.2)
//
// ─── FOR AI AGENTS EDITING THIS FILE ────────────────────────────────────
//
// `note` and `namedAfter` are PUBLIC PROSE — the site prints them to readers,
// and `namedAfter` is the more read of the two, since it is a street's origin
// line on the map. You may write and rewrite both freely; that is the job.
//
// You may NOT write `noteApproved`, `noteApprovedOn`, `namedAfterApproved` or
// `namedAfterApprovedOn`. Those record the last version of that text that a
// PERSON wrote and approved, and they are set by a human pressing Approve in
// names-tool.html. Writing one yourself would erase the only evidence of which
// sentences on the published site are Kenny's and which are a machine's — and
// that evidence exists precisely so he can tell them apart without re-reading
// everything. Leave a field absent rather than guessing at it; absent means
// "never approved", which is the truth for most of this file.
//
// Two consequences worth holding on to. Editing `note` or `namedAfter` does not
// invalidate its approved copy: the tool shows the two side by side with a word
// diff, so drift is visible rather than destructive. And a rewrite you think is
// an improvement still reads as unapproved until a person says otherwise, which
// is the correct default.
//
// Decision log:
//   2026-08-24 (Kenny): a revived name RESUMES its old entity — Georgia's 1897
//   revert to a pre-1889 spelling is one entity with three spelling periods,
//   per the §3 example (resolves the question §12 had left open).

const NAME_ENTITIES = {

  // ---- the downtown numbered grid -----------------------------------------
  // One entity per number, spanning the whole downtown grid: the Ord-survey
  // origin stretch plus everything later folded in by extension or renaming.
  // (A separate numbered grid elsewhere in the city would be a different
  // entity that spells alike.) "Third"/"3rd" is a RENDERING, not a second
  // form — the generator owns the ordinal table (§3).

  "first-street": {
    spellings: [{ forms: ["1st Street"] }],
    namedAfter: "Its ordinal position in the downtown grid — the numbering system was in place by 1849",
    namedAfterLink: null,
    categories: ["number"],
    sources: [
      { title: "L.A. Street Names: 1st Street (on the numbering system)",
        url: "https://lastreetnames.com/street/0001st-street/" }
    ],
    basis: "intrinsic",
    disputed: false,
    note: "Since 1883 1st Street has divided north from south in Los Angeles addresses, as Main Street divides east from west. Claims dating the numbering to 1846 are doubtful.",
    internalNote: "Renamed from the minted id `first-st`, 2026-08-31, to match its " +
      "siblings second-street\u2026seventh-street: the numbered grid is one entity per " +
      "number and the ids should look like it. Prose carried over from streets-data.js." +
      "★ ORD'S SURVEY IS NOW BOUNDED IN A SOURCE, 2026-09-17: Guinn's 1895 paper (documents/guinn-1895) states that it “embraces all that portion of the city bounded north by FIRST STREET and the base of the first line of hills, east by Main street, south by Twelfth street and west by Pearl street” — so this street is the survey's northern edge, and that is a usable test for whether any given downtown street was inside the original American survey or added against it." +
      " ★ 2026-09-21, THE NUMBERING RULE IN ITS ADVOCATE’S WORDS: documents/lah-1896-05-16 has Gen. M. T. Allen before the Board of Public Works, May 1896: “The change of names in the southerly portion of the city to numbered streets is expected to prove of great benefit, and it is thought that a change in the northerly portion to numbered avenues will be a convenience … The only objection which can be urged to this change is the fact that the streets south of First street are numbered with the same numbers, but it is believed that the designation of those north of First street as avenues will be sufficient to prevent confusion.” So streets south of First and avenues north of it were a stated decision, with its objection anticipated, and this street is the dividing line.",
    possiblySameAs: null, aliases: ["first-st"]
  },

  "second-street": {
    spellings: [{ forms: ["2nd Street"] }],
    namedAfter: "Its ordinal position in the downtown grid — the numbering system was in place by 1849",
    namedAfterLink: null,
    categories: ["number"],
    sources: [
      { title: "L.A. Street Names: 1st Street (on the numbering system)",
        url: "https://lastreetnames.com/street/0001st-street/" }
    ],
    basis: "intrinsic",
    disputed: false, note: null, possiblySameAs: null, aliases: []
  },

  "third-street": {
    spellings: [{ forms: ["3rd Street"] }],
    namedAfter: "Its ordinal position in the downtown grid — the numbering system was in place by 1849",
    namedAfterLink: null,
    categories: ["number"],
    sources: [
      { title: "L.A. Street Names: 1st Street (on the numbering system)",
        url: "https://lastreetnames.com/street/0001st-street/" }
    ],
    basis: "intrinsic",
    disputed: false, note: null, possiblySameAs: null, aliases: []
  },

  "fourth-street": {
    spellings: [{ forms: ["4th Street"] }],
    namedAfter: "Its ordinal position in the downtown grid — the numbering system was in place by 1849",
    namedAfterLink: null,
    categories: ["number"],
    sources: [
      { title: "L.A. Street Names: 1st Street (on the numbering system)",
        url: "https://lastreetnames.com/street/0001st-street/" }
    ],
    basis: "intrinsic",
    disputed: false, note: null, possiblySameAs: null, aliases: []
  },

  "fifth-street": {
    spellings: [{ forms: ["5th Street"] }],
    namedAfter: "Its ordinal position in the downtown grid — the numbering system was in place by 1849",
    namedAfterLink: null,
    categories: ["number"],
    sources: [
      { title: "L.A. Street Names: 1st Street (on the numbering system)",
        url: "https://lastreetnames.com/street/0001st-street/" }
    ],
    basis: "intrinsic",
    disputed: false, note: null, possiblySameAs: null, aliases: []
  },

  "sixth-street": {
    spellings: [{ forms: ["6th Street"] }],
    namedAfter: "Its ordinal position in the downtown grid — the numbering system was in place by 1849",
    namedAfterLink: null,
    categories: ["number"],
    sources: [
      { title: "L.A. Street Names: 1st Street (on the numbering system)",
        url: "https://lastreetnames.com/street/0001st-street/" }
    ],
    basis: "intrinsic",
    disputed: false, note: null,
    internalNote: "One entity for the whole downtown grid, as with 2nd–5th. The 1849 " +
      "Ord/Hutton survey laid out Calle 6ª between Pearl (now Figueroa) and Main; the " +
      "Wolfskill Orchard Tract's “Sixth St” east of Alameda is the same numbering " +
      "propagating east. WHEN that eastward stretch was cut through, and whether it first " +
      "carried another name, is not researched — streets-data.js hedges it as " +
      "“presumably an eastward extension” and this entity inherits the hedge.",
    possiblySameAs: null, aliases: ["sixth-st"]
  },

  "seventh-street": {
    spellings: [{ forms: ["7th Street"] }],
    namedAfter: "Its ordinal position in the downtown grid — the numbering system was in place by 1849",
    namedAfterLink: null,
    categories: ["number"],
    sources: [
      { title: "L.A. Street Names: 1st Street (on the numbering system)",
        url: "https://lastreetnames.com/street/0001st-street/" }
    ],
    basis: "intrinsic",
    disputed: false, note: null,
    internalNote: "As sixth-street: Calle 7ª on the 1849 Ord/Hutton survey west of Main, " +
      "the same numbering east of Alameda on the Wolfskill Orchard Tract. The date the " +
      "eastward stretch joined the grid is unresearched.",
    possiblySameAs: null, aliases: ["seventh-st"]
  },

  // ---- the two Georgias (different entities, same spelling; §3) -----------

  // East-of-Alameda Georgia: the name on 3rd Street's Alameda–Santa Fe
  // stretch, attested 1875 (Thomas Tract) and 1888 (Wolfskill Orchard Tract).
  // No documented namesake. NOT the west-downtown Georgia (georgia-bell) —
  // no propagation edge connects them.
  "georgia-east": {
    spellings: [{ forms: ["Georgia Street"], disambiguation: "east of Alameda" }],
    namedAfter: "Likely {{the state}}",
    namedAfterLink: "https://en.wikipedia.org/wiki/Georgia_(U.S._state)",
    categories: ["state"],
    sources: [],
    basis: "guess",
    disputed: false,
    note: "Very likely the “other, now-defunct Georgia Street” whose existence forced the 1889 renaming of the unrelated west-downtown Georgia Street to Georgia Bell Street.",
    internalNote: "⚠ THE 1889 IN THE NOTE ABOVE IS NOW IN DOUBT (2026-09-06): documents/lah-1883-09-02 reports the Georgia → Georgia Bell ordinance adopted in Sept. 1883. See `georgia-bell`'s internalNote for the conflict and for why nothing has been changed yet. The DISAMBIGUATION reading this note rests on is untouched and is if anything strengthened — the 1883 Board had proposed Alabama, and what passed appended the addition's name to Georgia instead.",
    possiblySameAs: null,
    aliases: []
  },

  // West-downtown Georgia: christened on Bell land by 1874; renamed Georgia
  // Bell (folding in stretches platted Nevada) 1889; reverted to Georgia by
  // the 1897 council compromise. One entity, three spelling periods (the
  // revert RESUMES the entity — decision log above). The 1889 and 1897
  // transition dates are carried by document rows (ord-4093 and the Herald
  // reports), so only the first period needs prose dating.
  "georgia-bell": {
    spellings: [
      { forms: ["Georgia Street"], disambiguation: "west downtown", from: "1874", until: "1889",
          source: { title: "L.A. Street Names: Georgia Street",
                    url: "https://lastreetnames.com/street/georgia-street/" } },
      { forms: ["Georgia Bell Street"], from: "1889",
          source: { title: "Los Angeles Herald, “A Storm of Words” (Forman: renamed Georgia Bell May 10, 1889), Feb. 19, 1897",
                    url: "https://cdnc.ucr.edu/?a=d&d=LAH18970219.2.24" } },
      { forms: ["Georgia Street"], disambiguation: "west downtown" }
    ],
    namedAfter: "Georgia Herrick Bell (1845–1899), wife of {{Major Horace Bell}}, on whose land the street was laid out",
    namedAfterLink: "https://en.wikipedia.org/wiki/Horace_Bell",
    categories: ["person", "alive", "family"],
    sources: [
      { title: "L.A. Street Names: Georgia Street",
        url: "https://lastreetnames.com/street/georgia-street/" },
      { title: "Los Angeles Herald, “A Storm of Words” (Forman's dated history), Feb. 19, 1897",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18970219.2.24" }
    ],
    basis: "eponymous",
    disputed: false,
    note: null,
    internalNote: "⚠ THE 1889 DATE IS IN CONFLICT WITH A CONTEMPORARY REPORT, 2026-09-06. The Los Angeles Herald of Sept. 2, 1883 (documents/lah-1883-09-02) reports an ordinance adopted “changing the names of certain streets: … Georgia to Georgia Bell street”, and the Board of Public Works had recommended a fortnight earlier that Georgia Street “in same addition” — Bell's addition — be changed to ALABAMA (documents/lah-1883-08-19). The spelling periods above date the Georgia Bell period from 1889, on Gen. Forman's Feb. 1897 recollection that the street was renamed Georgia Bell on May 10, 1889. NOTHING HAS BEEN CHANGED HERE: a contemporary report normally beats a recollection, but the two may be about different events — the comment above describes the 1889 act as FOLDING IN the stretches platted Nevada in 1886, which a name coined in 1883 could well have absorbed. Both dates would then be right about different things. LARGELY RESOLVED THE SAME EVENING, in favour of 1889: the Herald of May 10, 1889 prints ORDINANCE NO. 48 (New Series) in full — “changing the names of certain streets and avenues in the city of Los Angeles, which, while forming one practically continuous street, have different names” — adopted Apr. 22, 1889, approved by Mayor Hazard May 8, published and therefore in force May 10. That is Forman's date exactly, and it is an instrument rather than a recollection. The committee's Oct. 1888 draft list (Herald, Oct. 11, 1888) has the line “Nevada St., Nevada St. and Nevada St., between Ninth and Tenth Sts., changed to Georgia Bell St.”, which is precisely the folding-in this entity's comment describes. So the 1889 structure above stands. What is now unexplained is the 1883 item, which is a contemporary report of an adopted ordinance using the same new name six years earlier — either it did not take effect, or it was later undone, or it is a different Georgia. The Sept. 1, 1883 ordinance itself is now held as documents/ord-97, with its row (repointed 2026-09-21 from a minutes request). Also unestablished: that the Georgia Street in “Bell's addition” is this street. It is the obvious reading — this entity says the street was laid out on Bell land — but the addition is not located in this corpus and matching a tract to an entity by the owner's surname is a rule-2 step." +
      " ★ 2026-09-21, A FOOTHOLD ON THE EXTENT (from the 2026-09-15 Venice Boulevard pass): Forman’s Feb. 18, 1897 statement (documents/ord-4093/omnibus-1897-renaming-full.md) bounds the corridor as “Nevada street from Rouland street to Eleventh street” and “Georgia street from Washington street to Rouland street”, and Rouland Street is now placed: the Greenwell Tract (recorded Dec. 15, 1886; inbox/out of neighborhood/mr012-070) letters it on the Venice Boulevard corridor, confirmed by assessor parcels carrying its lot numbers (block 5 lots 10–13 = 901–921 Venice Blvd). So both 1889–90 segments end at modern Venice Boulevard, a real latitude for the first time. Tract No. 2713 (documents/tr0034-004, Feb. 1917, the south-west corner of 16th and Figueroa) measures along 16th from Georgia Street’s centre line, 425.27 ft, which puts that centre line about 425 ft west of Figueroa on this corridor (read from the sheet’s description; check it before using the figure as geometry). ★ THE SAME SHEET BEARS ON “BELL’S ADDITION” ABOVE: it calls itself part of “Collins Subdivision of Block 1, Bell’s Addition, as per Book 9 page 52 Miscellaneous Records”, which puts Block 1 of the addition at 16th and Figueroa, inside the neighbourhood. M.R. 9-52 is the sheet to pull: https://pw.lacounty.gov/sur/nas/landrecords/misc/MR009/MR009-052.pdf. ⚠ That the city ever recognised Rouland is not established: the plat is a subdivider’s usage and Forman’s is a witness statement.",
    possiblySameAs: null,
    aliases: []
  },

  // The 1886 tract-map name (Downey Harvey and Dunnigan tracts) for stretches
  // folded into Georgia Bell on May 10, 1889, per Gen. Forman's Feb. 18, 1897
  // testimony. The 1897 commission proposed reverting the whole street to
  // "Nevada"; that never became law.
  "nevada-1886": {
    spellings: [{ forms: ["Nevada Street"] }],
    namedAfter: "{{The state of Nevada}} — no source says so; the state is simply what the word names",
    namedAfterLink: "https://en.wikipedia.org/wiki/Nevada",
    categories: ["state"],
    sources: [
      { title: "Los Angeles Herald, “A Storm of Words” (Forman: Nevada was the 1886 tract-map name), Feb. 19, 1897",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18970219.2.24" }
    ],
    basis: "guess",
    disputed: false, note: null,
    internalNote: "★ namedAfter drafted 2026-09-15 to go with the visible `basis` grade: the reading was already in the prose and the grade now says how much it is worth, so withholding it from the field only hid it from the map. Kenny to reword.",
    possiblySameAs: null, aliases: []
  },

  // ---- other predecessors on 3rd Street's ground --------------------------

  "arnold": {
    spellings: [{ forms: ["Arnold Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "none",
    disputed: false,
    note: "Namesake untraced.",
    possiblySameAs: null, aliases: []
  },

  // Still called Bixel today, so it is only ever seen as itself; entered
  // because M.R. 66-35 is the first document row that attests it.
  "bixel": {
    spellings: [{ forms: ["Bixel Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "Los Angeles Herald, Dec. 7, 1897 — the city engineer’s omnibus report: “Jewel street, Sapphire street to north termination, changed to Bixel street”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18971207.1.11" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "The name reached this ground in stages. Kines dates its arrival on the Lafayette Avenue corridor to 1889; in December 1897 the city engineer proposed carrying it north over Jewel Street, from Sapphire Street to that street’s north end. Nothing found here says who Bixel was.",
    internalNote: "⚠ THIS ENTITY IS STILL UNRESEARCHED — the note records only where the NAME went, not who it commemorates, and `basis` stays `none` accordingly. ★ TWO DOCUMENTS NOW BEAR ON IT, both added 2026-09-17. (1) documents/lah-1897-12-07: “Jewel street, Sapphire street to north termination, changed to Bixel street” — the name spreading north over the Crown Hill gem set; see `jewel-st`. (2) documents/lah-1888-10-11: “La Fayett Ave. in W part of city, changed to Contra Costa St.”, a proposal that failed on the corridor Bixel took instead the following year; see `lafayette-bixel`. So the name arrives here by displacing Lafayette in 1889 and then extends over Jewel in 1897, and it beat a council committee’s own preferred name to the ground. ★ THE NAMESAKE LEAD IS KINES’S ANTON BIXEL PAGE, cited under `lafayette-bixel` and not yet read into this entity — that is the single next step, and it is a page fetch, not a search.",
    possiblySameAs: null, aliases: []
  },

  // ---- Alameda, and the Mills and Wicks / Bliss tract pocket --------------

  "alameda-st": {
    spellings: [{ forms: ["Alameda Street"] }],
    namedAfter: "Spanish for a tree-lind avene, from {{álamo}} (“cottonwood tree”)",
    namedAfterLink: "https://en.wiktionary.org/wiki/alameda",
    namedAfterApproved: "Spanish for a tree-lined avenue, from {{álamo}} (“cottonwood tree”)",
    namedAfterApprovedOn: "2026-09-15",
    categories: ["descriptive","tree"],
    sources: [
      { title: "L.A. Street Names: Alameda Street (“officially named on February 2nd, 1855”)",
        url: "https://lastreetnames.com/street/alameda-street/" }
    ],
    basis: "intrinsic",
    disputed: false,
    note: "Officially named Feb. 2, 1855, though the road — or an earlier one nearby — may already have been informally called an alameda.",
    noteApproved: "Officially named Feb. 2, 1855, though the road — or an earlier one nearby — may already have been informally called an alameda.",
    noteApprovedOn: "2026-09-15",
    internalNote: "Carried over from the hand-authored streets-data.js entry for Alameda Street, which cites the same Kines page. M.R. 13-87 is the first DOCUMENT row attesting it in this model.",
    possiblySameAs: null,
    aliases: []
  },

  "huber-st": {
    spellings: [{ forms: ["Huber Street"] }],
    namedAfter: "Most likely {{Caroline Howard (née Huber)}}, wife of the tract developer Dr. Frederick Preston Howard: Kines names Huber Street and Carolina Street (now Hewitt Street) together on Howard’s 1886 tract and adds that his wife was born Caroline Huber",
    namedAfterLink: "https://lastreetnames.com/street/colyton-street/",
    namedAfterApproved: "Not documented; most likely {{Caroline Howard (née Huber)}}, wife of the tract developer Dr. Frederick Preston Howard — the same inference that explains Carolina Street, one block east, now Hewitt Street.",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person","family"],
    sources: [],
    basis: "attested",
    disputed: false,
    note: "Named on Dr. F. P. Howard’s 1886 subdivision between Alameda and the Santa Fe grounds, together with Carolina Street, one block east, for the same woman; the stretch is now part of 4th Street. The source sets the two street names beside his wife’s maiden name rather than stating the naming in so many words.",
    internalNote: "★ UPGRADED 2026-09-13: this was an inference from the neighbouring Carolina Street and it is now SOURCED. Kines’s Colyton Street entry says outright that Howard’s 1886 tract “also included Huber Street (now part of 4th Street) and Carolina Street (now Hewitt Street): his wife was born Caroline Huber.” Huber and Carolina are a matched pair on one tract, both for the same woman. Found by searching Kines for HEWITT, not for Huber — the entry is filed under a third street, which is worth remembering about that site. NB a second Huber sits nearby in the record: Ozro William Childs’s wife was Emeline Huber. Whether the two Huber families are connected is unexamined and worth an hour. The Bliss Tract sheet is M.R. 12-42 — inbox/MR011-042.pdf is the Goodwin Tract, a different sheet, so 12-42 still needs downloading." +
      " ★ 2026-09-21: namedAfter and note brought into line with the Kines source. The 2026-09-13 upgrade above had left namedAfter opening “Not documented” and the note calling the namesake “an inference — not a record”, while basis said `attested` (flagged by the 2026-09-14 basis-grading pass). “Most likely” is kept because Kines juxtaposes rather than asserts (see `carolina-arts-district`), and the two namedAfters are now worded alike. The Colyton page stays as the namedAfterLink only: tools/check-model.js warns when sources repeats it.",
    possiblySameAs: null,
    aliases: []
  },

  // ---- the 1884 Glassell tract (M.R. 6-138) -------------------------------
  // Andrew Glassell subdivided Lot 7 etc. of Block 39, Hancock Survey No. 1,
  // and put his nephew and law partner's name on a street through it. The rest
  // of that plat's names follow the two below: each was checked against Kines
  // and against the web, and not one has a documented namesake.

  "aztec-avenue": {
    spellings: [{ forms: ["Aztec Avenue"] }],
    namedAfter: "The {{Aztec}} empire — one of a conquest theme Andrew Glassell ran through his 1884 subdivision, alongside Cortez Street for Hernán Cortés and Montezuma Avenue (now Dawson Street) for Moctezuma II",
    namedAfterLink: "https://en.wikipedia.org/wiki/Aztecs",
    categories: ["people"],
    sources: [
      { title: "L.A. Street Names: Cortez Street (“what is now Belmont Avenue was called Aztec Avenue and what is now Dawson Street was called Montezuma Avenue… Glassell was clearly going for a theme here”)",
        url: "https://lastreetnames.com/street/cortez-street/" }
    ],
    basis: "pattern",
    disputed: false,
    note: null,
    internalNote: "Kines’s Cortez Street page names the theme and confirms Aztec Avenue = modern Belmont Avenue independently of our alignment, which is a clean check on the AI pass. It attributes Cortez/Aztec/Montezuma to “Glassell’s Subdivision No. 2”, 1884; M.R. 6-138 is Glassell’s subdivision of Lot 7 etc. and draws Aztec, so the two are the same tract family — worth pinning down which sheet is which. Montezuma Avenue = Dawson Street is NOT yet an entity; Dawson was dropped from MR006-138 as polygon overshoot, so it needs its own document. Pizarro Street sits 206 m away and has no Kines page. 2026-09-18 (Kenny): the stretch of this name that mr006-138 letters SOUTH of Beverly, where Colina Park (1885) letters Texas Street a year later with no reference to Glassell, may never have been built as Aztec - a paper proposal superseded by the Colina Park plat. The built Aztec is the northern stretch, still called Aztec by the Oct. 1888 committee (which proposed Girard for it). See belmont-ave.",
    possiblySameAs: null,
    aliases: []
  },

  "patton-street": {
    spellings: [{ forms: ["Patton Street"] }],
    namedAfter: "{{George Smith Patton (1856–1927)}}, the attorney who developed the street — nephew and law partner of Andrew Glassell, who subdivided the adjoining tract the following year, and father of the WWII general",
    namedAfterLink: "https://en.wikipedia.org/wiki/George_S._Patton_(attorney)",
    namedAfterApproved: "{{George Smith Patton (1856–1927)}}, the attorney who developed the street — nephew and law partner of Andrew Glassell, who subdivided the adjoining tract the following year, and father of the WWII general",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person","alive","landowner"],
    sources: [
      { title: "L.A. Street Names: Patton Street (“This 1883 street was named for its developer, attorney George Smith Patton (1856-1927)”)",
        url: "https://lastreetnames.com/street/patton-street/" },
      { title: "L.A. Street Names: Glassell Street (Glassell’s firm; “his nephew George S. Patton replaced Smith”)",
        url: "https://lastreetnames.com/street/glassell-street/" }
    ],
    basis: "attested",
    disputed: false,
    note: null,
    internalNote: "Kines dates the naming to 1883, a year before M.R. 6-138 was recorded, so the plat draws a street that already had the name — consistent with the document's planned-by default. Not to be confused with Patton Avenue/Place elsewhere in the county.",
    possiblySameAs: null,
    aliases: []
  },


  "council-street": {
    spellings: [{ forms: ["Council Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: null,
    internalNote: "Namesake untraced. Not covered by Kines (checked 2026-08-30). Part of it survives as modern Council Street; the stretch inside this tract does not. Moved out of names-new.js 2026-09-06: the Kines check recorded above IS the research on this name, and it came up empty, so the entity is no longer a to-do — it is an open question with a recorded answer.",
    possiblySameAs: null, aliases: []
  },

  "court-street": {
    spellings: [{ forms: ["Court Street"] }],
    namedAfter: "Its shape — the curving “court” Prudent Beaudry drew into his Park tract as a design feature, with North Court and South Court on its arms; Crescent Avenue, on the same tract, meets the circle",
    namedAfterLink: null,
    categories: ["descriptive"],
    sources: [],
    basis: "inferred",
    disputed: false,
    note: "Named on the sheets of the early 1880s north-west of downtown — first on a January 1883 subdivision of Lot 8, Block 35 of Hancock's survey, then Glassell's of 1884 — and on Prudent Beaudry's Park tract (1885), where a curving Court Street is one of the tract's design features, with North Court and South Court on its arms. Why “Court” is not documented.",
    internalNote: "Namesake untraced. Kines has a Court Street page but it is Monrovia’s (renamed from Bonita Court in 1966 to stop postal confusion) and has nothing to do with this one. Not covered for Los Angeles (checked 2026-08-30). Moved out of names-new.js 2026-09-06: the Kines check recorded above IS the research on this name, and it came up empty, so the entity is no longer a to-do — it is an open question with a recorded answer. ★ 2026-09-18, checked at Kenny's request: the sheets DO offer an anchor. On the Park tract (documents/mr007-026-p2) Court Street is the tract's curving design street with north-court and south-court on its arms, and Glassell's sheet (mr006-138) notes the modern street's 'curved western portion'. The legacy map's reading, 'descriptive - likely for the street's own gently curving alignment', therefore has a documented form behind it: Beaudry drew a court and called it Court. That would grade `inferred` with categories ['descriptive'] and namedAfter 'Its shape - the curving court Prudent Beaudry drew into his Park tract as a design feature, with North Court and South Court on its arms'. NOT written: Kenny had chosen accept before this was found; his call. GRADED `inferred` 2026-09-18 (Kenny): Court stood alone among the Park tract's patriotic names until Crescent Avenue (crescent-park-tract, on sheet p1) was seen to meet the circle - two shape-names on one tract, a two-member pairing, which is the spec's `inferred`. The 1883 Lot 8 Block 35 sheet (mr005-069) letters Court Street two years before the Park tract was RECORDED, but Beaudry laid the tract out in 1876 (see centennial-ave), so the design predates that sheet.",
    possiblySameAs: null, aliases: []
  },

  "diamond-street": {
    spellings: [{ forms: ["Diamond Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "Electric Railway Historical Association of Southern California, quoting the Second Street Cable Railroad franchise — “Commencing at the intersection of Second Street with the westerly line of Spring Street, and running thence westerly along said Second Street… to Lake Shore Avenue; thence westerly along said Lake Shore Avenue… to Diamond Street; thence westerly along said Diamond Street… to the west boundary of said city”, with the note that “Diamond Street and what is now (1921) known as West First Street are the same street.”",
        url: "https://www.facebook.com/groups/echoparkhistory/posts/1741372899282840/" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: null,
    internalNote: "Namesake untraced. IDENTITY DECIDED (Kenny, 2026-08-30): one entity covering both the plat’s Diamond Street — modern Beverly Boulevard through this tract — and the modern Diamond Street that survives 869 m east. The two lie on roughly the same east-west line, about 30 m apart, so this reads as one naming that lost its middle rather than two that spell alike. NB handbook/research-leads.md records an earlier pass calling Diamond “unchanged since 1884”; that was name-matching, and the surviving stretch is outside MR006-138’s coverage. Moved out of names-new.js 2026-09-06: the Kines check recorded above IS the research on this name, and it came up empty, so the entity is no longer a to-do — it is an open question with a recorded answer." +
      "★★ THE ECHO PARK HISTORY THREAD IS CLOSED, 2026-09-17: Kenny supplied it in full and it adds no namesake — but it does something better, and the corpus arbitrates it. THE POST CONTRADICTS ITSELF. Its author writes that the Second Street Cable Railroad ran “along Lake Shore Ave (now called Glendale Blvd), then Diamond Street (NOW CALLED BEVERLY BLVD.), then to Texas Ave (now called Belmont Ave)” — and then quotes the Electric Railway Historical Association saying “Diamond Street and what is now (1921) known as WEST FIRST STREET are the same street.” ✔ BOTH ARE TRUE OF DIFFERENT STRETCHES, AND THIS ENTITY'S OWN ROWS SHOW IT: five rows land on modern 1st Street (mr005-069, mr006-115, mr007-026-p2, mr007-056) and five on modern BEVERLY BOULEVARD (mr006-138, mr007-036-p2, mr007-056, mr010-062, mr010-088). Diamond Street ran across both, which is precisely why Kenny's 2026-08-30 identity decision — one entity spanning ground the modern map splits — was right, and it is now corroborated by a source that did not know it was doing so. ★ THE POST ALSO CORROBORATES `texas-st` INDEPENDENTLY: “Texas Ave (now called Belmont Ave)” is the renaming documents/lah-1887-01-04 records and this corpus's geometry places end-to-end with `belmont-ave`. ⚠ THE SOURCE IS A FACEBOOK POST quoting a railway history society; it is cited for the franchise text it reproduces, not for its author's gloss, and the gloss is the half that is wrong. ★★★ AND THE IMAGE ATTACHED TO THE POST IS WORTH MORE THAN THE POST: it is a published “Map of Los Angeles Railway and Railroad circa 1889” (clippings/1889-la-railway-map.jpg) which glosses each cable-line street with its modern name — “Texas St. (Belmont Ave.)”, “Diamond St. (Beverly Blvd.)”, “Lake Shore Ave. (Glendale Blvd.)”, “Fort St. (Broadway)”, “San Fernando St. (N. Spring)”, “Downey Ave. (N. Broadway)”, “Pritchard St. (Lincoln Park Ave.)”. ⚠ Those parentheses are a modern author's annotation, not an 1889 fact, so the map is a secondary source for the equivalences and a primary-ish one for the routes. ★★ THE ROWS SETTLE IT EXACTLY, AND IN THREE PARTS. Sorted west to east, this entity's eleven rows fall into three contiguous bands with no gap at either join: −118.2669 to −118.2604 on modern BEVERLY BOULEVARD, −118.2604 to −118.2553 on modern 1ST STREET, and −118.2534 to −118.2514 on the surviving DIAMOND STREET. documents/mr007-056 letters both of the first two and hands over at −118.26042 to five decimals. So the post's author, the Electric Railway Historical Association and the 1889 map are each describing a different third of one street, and none of them is wrong — which is the best possible vindication of Kenny's 2026-08-30 decision to hold it as one entity.",
    possiblySameAs: null, aliases: []
  },

  "hobart-street": {
    spellings: [{ forms: ["Hobart Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    refuted: [
      { candidate: "Hobart Addison Stewart (1868-1915)",
        killedBy: "wrong street: Kines's Hobart Boulevard is an 1887 subdivision by different people, this is three years earlier and a different roadway",
        kind: "identity" }
    ],
    disputed: false,
    note: null,
    internalNote: "Namesake untraced. NOT the same entity as Hobart Boulevard in Koreatown: Kines dates that one to 1887 and names it for Hobart Addison Stewart (1868-1915), a Flint, Michigan dairy farmer, on a subdivision by different people. This Hobart Street is three years earlier and a different roadway (modern Lake Shore Terrace). Do not merge on the strength of the spelling. Moved out of names-new.js 2026-09-06: the Kines check recorded above IS the research on this name, and it came up empty, so the entity is no longer a to-do — it is an open question with a recorded answer.",
    possiblySameAs: null, aliases: []
  },

  "home-street": {
    spellings: [{ forms: ["Home Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: null,
    internalNote: "Namesake untraced. Not covered by Kines (checked 2026-08-30). Modern Rockwood Street, which handbook/research-leads.md records as renamed AND realigned by about 43 m — the date of the realignment is a separate open question. Moved out of names-new.js 2026-09-06: the Kines check recorded above IS the research on this name, and it came up empty, so the entity is no longer a to-do — it is an open question with a recorded answer.",
    possiblySameAs: null, aliases: []
  },

  "lake-avenue": {
    spellings: [{ forms: ["Lake Avenue"] }],
    namedAfter: "Probably {{Echo Park Lake}}, the city reservoir this street runs toward, which was already there when the tract was laid out — though Benjamin D. Wilson's Lake Vineyard ranch is a second candidate and neither is sourced",
    namedAfterLink: "https://en.wikipedia.org/wiki/Echo_Park_Lake",
    categories: ["water"],
    sources: [],
    basis: "inferred",
    rival: true,
    disputed: false,
    note: "Namesake untraced. Two candidates: Echo Park Lake, the city reservoir this street runs toward, which was already there in 1884; or Lake Vineyard, the ranch of Benjamin D. Wilson, whose daughter Ruth married George S. Patton — whose own street is on this same plat — in the year it was recorded",
    internalNote: "Neither candidate is sourced. Kines’s Lake Avenue page is Pasadena/Altadena’s, named for Lake Vineyard, and is a different street; the coincidence is suggestive but no more. Wanted: a contemporary source. The reservoir reading is the simpler one and should be preferred until something says otherwise. `disputed` flipped from true to false in the move: by the rule stated on `hope`, that flag is for a claim the project takes a side against, not for an open question with two live readings. Moved out of names-new.js 2026-09-06: the Kines check recorded above IS the research on this name, and it came up empty, so the entity is no longer a to-do — it is an open question with a recorded answer." +
      " ★ namedAfter drafted 2026-09-15 to go with the visible `basis` grade: the reading was already in the prose and the grade now says how much it is worth, so withholding it from the field only hid it from the map. Kenny to reword.",
    possiblySameAs: null, aliases: []
  },

  "state-colton": {
    spellings: [{ forms: ["State Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: null,
    internalNote: "Namesake untraced. RENAMED FROM state-street, 2026-08-30: there is another State Street in Boyle Heights, and a bare “state-street” id was a collision waiting to happen. This entity is ONLY the 1884 Glassell-tract State Street that is modern Colton Street. When Boyle Heights is encoded, its State Street must get its own disambiguated entity and must NOT be merged into this one — Kenny is confident they are unrelated namings. Kines has no page for either State Street (checked 2026-09-06). Moved out of names-new.js 2026-09-06: the Kines check recorded above IS the research on this name, and it came up empty, so the entity is no longer a to-do — it is an open question with a recorded answer.",
    possiblySameAs: null, aliases: []
  },

  "waters-street": {
    spellings: [{ forms: ["Waters Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: null,
    internalNote: "Namesake untraced. Not covered by Kines (checked 2026-08-30). Modern Douglas Street north of Colton; the stretch south of it is gone. Note the nearby “Walters St” (Ord Street, 1886-1890) in research-leads — a different street, and a spelling trap. Moved out of names-new.js 2026-09-06: the Kines check recorded above IS the research on this name, and it came up empty, so the entity is no longer a to-do — it is an open question with a recorded answer.",
    possiblySameAs: null, aliases: []
  },

  "welcome-street": {
    spellings: [{ forms: ["Welcome Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: null,
    internalNote: "Namesake untraced. Not covered by Kines (checked 2026-08-30). Survives under the same name. Moved out of names-new.js 2026-09-06: the Kines check recorded above IS the research on this name, and it came up empty, so the entity is no longer a to-do — it is an open question with a recorded answer.",
    possiblySameAs: null, aliases: []
  },

  // ---- the Thomas Tract's other names -------------------------------------

  "guadalupe": {
    spellings: [{ forms: ["Guadalupe Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "extensive",
    disputed: false,
    note: "Known from the Johnston and Thomas Tract maps of 1871–1875, in 2nd Street’s position east of Alameda. Ordinance No. 242 of July 19, 1886 changed Guadalupe Street, from Alameda Street to Geary Street, to Davies Street (documents/lah-1886-07-23), and an Oct. 1890 ordinance would then have changed Davies Street to Second Street (documents/lah-1890-10-28), but the mayor returned it unsigned — so when Davies became Second is not yet documented.",
    internalNote: "SEARCHED 2026-09-13 and NOT FOUND — recorded so nobody repeats it. NOT COVERED BY KINES: ?s=Guadalupe returns only Coffield Avenue in El Monte and Vallejo Street in Lincoln Heights (for Mariano Guadalupe Vallejo), neither this street, and it is absent from his Latino and Hispanic heritage category, which is thorough — so this is a real gap, not a search miss. Also absent from Los Angeles Revisited and the Wikipedia LA County etymology list. ⚠ DO NOT GUESS: in 1870s Los Angeles “Guadalupe” is equally plausible as a Marian dedication or as a given name — it was common for men and women alike among Californios — and nothing found lets us choose.",
    possiblySameAs: null, aliases: []
  },

  "garey": {
    spellings: [{ forms: ["Garey Street"] }],
    namedAfter: "Almost certainly {{Thomas Andrew Garey (1830–1909)}}, citrus nurseryman and co-founder of Pomona — his was the only Garey family in town when the street was named",
    namedAfterLink: "https://www.findagrave.com/memorial/87759308/thomas-andrew-garey",
    categories: ["person","alive"],
    sources: [
      { title: "L.A. Street Names: Garey Street",
        url: "https://lastreetnames.com/street/garey-street/" }
    ],
    basis: "inferred",
    disputed: false,
    note: null,
    possiblySameAs: null,
    aliases: []
  },

  "hewitt": {
    spellings: [{ forms: ["Hewitt Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "L.A. Street Names: Colyton Street — “Carolina Street (now Hewitt Street)” on Dr. F. P. Howard’s 1886 tract",
        url: "https://lastreetnames.com/street/colyton-street/" },
      { title: "George Garrigues, Los Angeles street changes — “Carolina St., bet. Palmetto & E. 4th St., is part of S. Hewitt St.”, and likewise Carmona St.",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "none",
    searched: "extensive",
    disputed: false, note: "Lettered on the Johnston Tract of March 1871 between 1st and 2nd east of Alameda, and still running today. The name later spread south: Carolina Street and Carmona Street, both between Palmetto and East 4th, were absorbed into South Hewitt Street. Nothing found says who or what Hewitt was.",
    internalNote: "SEARCHED 2026-09-13 and the namesake is still NOT FOUND — recorded so the search is not repeated. NOT COVERED BY KINES: no Hewitt Street entry, and ?s=Hewitt returns only Colyton and Huntington, where the name appears incidentally. Also absent from Los Angeles Revisited including its street-naming-origins index, from the Wikipedia LA County etymology list, and from LAPL’s street-name posts. So Kenny’s memory of being stumped here is right, and it is now stumped on the record. ★ WHAT THE SEARCH DID TURN UP is the street Hewitt displaced: Carolina Street, for Caroline Huber, wife of Dr. Frederick Preston Howard — see `huber-st`, its matched pair on the same tract. ⚠ CHRONOLOGY: our sighting is 1871 and the Carolina material is 1886 on a tract further south, consistent only if Hewitt already existed north of 4th in 1871 and the name was later extended over Carolina and Carmona. That makes the Johnston Tract the origin point, and nothing found says who named it there — the tract’s owner and surveyor are the most promising unexplored lead, and the same tract also carries `messer-street` and `rose-street`, both equally blank.", possiblySameAs: null, aliases: []
  },

  // ---- the Figueroa lineage (§3: one entity across three roadways) --------

  // Originating on the west-side street c. 1853–57 (today's Boylston),
  // transferred onto former Pearl in 1897 "being a continuation of that
  // thoroughfare" (ord-4093).
  "figueroa-gov": {
    spellings: [
      { forms: ["Figueroa Street"], from: "1853",
          source: { title: "L.A. Street Names: Figueroa Street",
                    url: "https://lastreetnames.com/street/figueroa-street/" } }
    ],
    namedAfter: "{{José Figueroa (1792–1835)}}, governor of Alta California 1833–1835",
    namedAfterLink: "https://en.wikipedia.org/wiki/Jos%C3%A9_Figueroa",
    namedAfterApproved: "{{José Figueroa (1792–1835)}}, governor of Alta California 1833–1835",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person","politician","governor"],
    sources: [
      { title: "L.A. Street Names: Figueroa Street",
        url: "https://lastreetnames.com/street/figueroa-street/" }
    ],
    basis: "attested",
    disputed: false,
    note: null,
    possiblySameAs: null,
    aliases: []
  },

  "pearl": {
    spellings: [{ forms: ["Pearl Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "Los Angeles Herald, “A Storm of Words” (Toberman's claim), Feb. 19, 1897",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18970219.2.24" },
      { title: "Los Angeles Revisited: “The Pulchritude of Pearl Street” (Calle de los Chapules → Pearl Street in the 1870s → Figueroa Street in 1897)",
        url: "https://losangelesrevisited.blogspot.com/2019/01/the-pulchritude-of-pearl-street.html" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "No namesake is documented in the 1874 council report; in 1897 ex-Mayor " +
      "J. R. Toberman claimed the naming as his own — a claim about who did the " +
      "naming, not about what the name was for.",
    internalNote: "★ namedAfter emptied 2026-09-15, when the new basis check caught it: " +
      "the field had been carrying the sentence now in `note`, which records the naming " +
      "ACT and the absence of a namesake rather than an identification, and read at a " +
      "glance like a source. Nothing was lost; the prose moved. Kenny to reword `note` " +
      "if he wants it said differently." +
      " ★ 2026-09-21, LINEAGE (from the 2026-09-13 sweep of Los Angeles Revisited): the blog’s Pearl Street post runs the line as Calle de los Chapules → Pearl Street in the 1870s → Figueroa Street in 1897, which agrees with `chapules` (until 1874) and with the 1874 council report the note cites. It adds no namesake. Guinn’s 1895 paper (documents/guinn-1895) gives the Grasshoppers → Pearl step too.",
    possiblySameAs: null, aliases: []
  },

  "chapules": {
    spellings: [
      { forms: ["Grasshopper Street","Calle de los Chapules"], from: "1849", until: "1874",
          source: { title: "L.A. Street Names: Figueroa Street",
                    url: "https://lastreetnames.com/street/figueroa-street/" } }
    ],
    namedAfter: "{{The insect}}: grasshoppers crossing this line from the western plains were said to doom the grape harvest",
    namedAfterLink: "https://en.wikipedia.org/wiki/Grasshopper",
    namedAfterApproved: "{{The insect}}: grasshoppers crossing this line from the western plains were said to doom the grape harvest",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["animal"],
    sources: [
      { title: "L.A. Street Names: Figueroa Street",
        url: "https://lastreetnames.com/street/figueroa-street/" }
    ],
    basis: "attested",
    disputed: false,
    note: null,
    internalNote: "The Ord survey letters this street in both languages — “GRASSHOPPER ST.” and “CALLE DE LAS CHAPULES” — which is why `grasshopper` got minted in review before anyone noticed this entity already held the name. Folded in 2026-08-31; the id stays an alias so rows that cited it still resolve (§3: merging is cheap, splitting is not).",
    possiblySameAs: null,
    aliases: ["grasshopper"]
  },

  "boylston": {
    spellings: [{ forms: ["Boylston Street"] }],
    namedAfter: "Possibly Boston's {{Boylston Street}} — the name O. T. Johnson proposed in 1897 for the old Figueroa line where it crosses Prudent Beaudry's Boston Street; Kines's presumption, and nothing documents the reason",
    namedAfterLink: "https://en.wikipedia.org/wiki/Boylston_Street",
    categories: ["place", "borrowed"],
    sources: [
      { title: "L.A. Street Names: Boylston Street — O. T. Johnson (1839–1916) suggested the name in 1897 in place of “De La Guerra”",
        url: "https://lastreetnames.com/street/boylston-street/" },
      { title: "Los Angeles Revisited: “The Pulchritude of Pearl Street” — portions “Bellevue to Sixth Streets were re-named Boylston in 1897”, citing Bernice Kimball, Street Names of Los Angeles (1988)",
        url: "https://losangelesrevisited.blogspot.com/2019/01/the-pulchritude-of-pearl-street.html" }
    ],
    basis: "guess",
    refuted: [
      { candidate: "Boylston Street, Boston",
        killedBy: "Kines flags the Boston reading as his own presumption, and Johnson was Ohio-born with no Boston tie",
        kind: "namesake" }
    ],
    disputed: false,
    note: "The name that replaced “De La Guerra” on the old line of Figueroa Street. The Feb. 2, 1897 draft ordinance would have called the street De La Guerra; the council’s Feb. 23 amendments made it Boylston instead — De La Guerra was only ever draft text. The suggestion came from Orson Thomas “O. T.” Johnson (1839–1916), a financier who lived on nearby Orange Street, today’s Wilshire Boulevard. The street runs through Prudent Beaudry’s Park tract and crosses his Boston Street, one of the patriotic set he named there in the 1870s (Boston, Bunker Hill, Centennial, Philadelphia) — the likeliest reason a Boston name suggested itself, though no source says so.",
    internalNote: "SEARCHED 2026-09-13 on Kenny’s recollection that it was named for Boylston Street in Boston. ⚠ THAT READING IS KINES’S OWN GUESS AND HE FLAGS IT AS ONE: “The why behind all this is obscure”, then “I presume Johnson objected to the street adopting another Spanish nombre and wanted something more ‘American’: Boylston Street was a nationally-known thoroughfare in Boston.” He undercuts it himself in the next breath — Johnson was Ohio-born and made his money in Galesburg, Illinois, with no Boston tie. So the Boston derivation is NOT sourced, namedAfter stays null, and what IS documented is who proposed the name. ★ AND HE IS ALREADY IN THIS FILE: Johnson lived on Orange Street, which is `orange-st-wilshire`, the street that became Wilshire Boulevard in 1924 — so the man who named Boylston lived on the street this project has been tracing all week. Kines dates the commission to January 1897 against our February ordinance dates; probably commission versus council. Bernice Kimball, Street Names of Los Angeles (Bureau of Engineering, 1988) is what Los Angeles Revisited footnotes here, and is the offline source to chase. GRADED `guess` 2026-09-18 (Kenny). One anchor exists that would make it `inferred`: Boylston Street IS the old Figueroa line through Beaudry's Park tract and CROSSES Boston Street (node intersect.js: 34.06583, -118.25214), one of the tract's patriotic set (Boston, Bunker Hill, Centennial, Philadelphia, Custer, Cleveland). Twenty years and a different proposer separate the two, so the Boston theme of the ground is a plausible reason for Johnson's choice, not a documented one. Kenny's call whether that anchor lifts the grade.",
    possiblySameAs: null, aliases: []
  },

  // ---- Central Avenue and its predecessors --------------------------------

  "central-ave": {
    spellings: [{ forms: ["Central Avenue"] }],
    namedAfter: "Central not to Los Angeles but to {{Vernon}}, just south of the city limits when it was platted",
    namedAfterLink: "https://en.wikipedia.org/wiki/Vernon,_California",
    categories: ["descriptive"],
    sources: [
      { title: "L.A. Street Names: Central Avenue",
        url: "https://lastreetnames.com/street/central-avenue/" }
    ],
    basis: "attested",
    disputed: false, note: null, possiblySameAs: null, aliases: []
  },

  "vine-central": {
    spellings: [{ forms: ["Vine Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "extensive",
    refuted: [
      { candidate: "the Plaza lane Calle de las Vinas / Wine-Vine Street, now Olvera Street",
        killedBy: "chronology: that lane had been Olvera Street since 1877, twenty years before the 1897 record that leaves our Vine Street alone",
        kind: "identity" }
    ],
    disputed: false,
    note: "A downtown Vine Street between 1st and 2nd near Central Avenue. Vine north of 1st kept its name in the 1897 renaming; that stretch no longer exists.",
    internalNote: "SEARCHED 2026-09-13 on Kenny’s recollection that modern Olvera Street was once part of Vine Street. ★ THE RECOLLECTION IS RIGHT ABOUT OLVERA, AND OLVERA IS A DIFFERENT STREET FROM THIS ONE. The lane beside the Plaza was Calle de las Viñas, rendered in English as both Wine Street and Vine Street, and the council renamed it Olvera Street for Judge Agustín Olvera — Kines says 1873, while Wikipedia, the City of Los Angeles’s own El Pueblo page and LocalWiki all say 1877 by ordinance, three to one for 1877. That street had therefore been Olvera Street for twenty years by 1897 and CANNOT be the Vine Street our 1897 record leaves alone. Ours is the Central Avenue one, which is why the id carries that suffix, and it is a genuine SECOND downtown Vine Street — confirming the two-Vine-Streets warning already in handbook/WANTED.md. No source found documents this second Vine Street; namedAfter stays null. Worth noting only that the Plaza street’s own Spanish name shows how “vine” was being used in this part of town.",
    possiblySameAs: null, aliases: []
  },

  "wolfskill-ave": {
    spellings: [{ forms: ["Wolfskill Avenue"] }],
    namedAfter: "{{William Wolfskill}}'s old citrus ranch, which the street ran through",
    namedAfterLink: "https://en.wikipedia.org/wiki/William_Wolfskill",
    categories: ["person", "landowner"],
    sources: [
      { title: "L.A. Street Names: Central Avenue",
        url: "https://lastreetnames.com/street/central-avenue/" }
    ],
    basis: "attested",
    disputed: false, note: null, possiblySameAs: null, aliases: []
  },

  // ---- the Wolfskill Orchard Tract, 1887 (M.R. 30-9/13) -------------------
  //
  // Joseph Wolfskill's downtown orchard, subdivided into five sheets. Three
  // naming threads run through it, and they are worth keeping apart: the
  // Southern Pacific brass (Towne, Stanford), a run of women's names (Ruth,
  // Gladys), and what looks like an orchard theme (Ceres). Everything here was
  // researched for the hand-authored streets-data.js; these entities carry
  // that work across, with its hedges intact.

  "towne-ave": {
    spellings: [{ forms: ["Towne Avenue"] }],
    namedAfter: "{{Alban Nelson Towne}} (1829–1895), general manager of the Southern Pacific Railroad",
    namedAfterLink: "https://en.wikipedia.org/wiki/Alban_N._Towne",
    namedAfterApproved: "{{Alban Nelson Towne}} (1829–1895), general manager of the Southern Pacific Railroad",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person","alive"],
    sources: [
      { title: "L.A. Street Names: Towne Avenue",
        url: "https://lastreetnames.com/street/towne-avenue-dtla/" }
    ],
    basis: "attested",
    disputed: false,
    note: "Named when the subdividers of Joseph Wolfskill's downtown orchard gave 13 acres at 4th and Alameda for a new Southern Pacific station — the Arcade Depot, opened 1888 — and lettered the railroad's officers onto the surrounding streets. Stanford Avenue and Crocker Street come from the same deal.",
    internalNote: "Carried over from streets-data.js. The plat letters this street “Towne” outright, so the identification needs no inference.",
    possiblySameAs: null,
    aliases: []
  },

  // The Stanford NAME, which is on a different roadway now than it was in
  // 1887: it originated on modern Crocker Street and moved a block east onto
  // the former Ruth Avenue after Feb. 1897. One lineage, one namesake, two
  // grounds — a transfer, exactly like Figueroa's (§3).
  "stanford-ave": {
    spellings: [{ forms: ["Stanford Avenue"] }],
    namedAfter: "{{Leland Stanford}} (1824–1893), president of the Southern Pacific Railroad and governor of California 1862–1863",
    namedAfterLink: "https://en.wikipedia.org/wiki/Leland_Stanford",
    namedAfterApproved: "{{Leland Stanford}} (1824–1893), president of the Southern Pacific Railroad and governor of California 1862–1863",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person","politician","alive","governor"],
    sources: [
      { title: "L.A. Street Names: Towne Avenue (recounts the Crocker/Stanford street swap)",
        url: "https://lastreetnames.com/street/towne-avenue-dtla/" }
    ],
    basis: "attested",
    disputed: false,
    note: "Part of the same 1887 Southern Pacific package as Towne Avenue. The name did not stay put: the street platted “Stanford” in 1887 is modern Crocker Street, and the Stanford name moved a block east onto the former Ruth Avenue — modern Stanford Avenue — some time after Feb. 1897.",
    internalNote: "ROWS ON THIS ENTITY SIT ON MODERN CROCKER STREET, and that is correct: mr030-009 letters “Stanford Ave” there. The transfer onto modern Stanford Avenue is not yet a document row; when the swap ordinance is found it wants a `change` row. The exact year is unresearched — streets-data.js only establishes that Ruth was still Ruth in Feb. 1897.",
    possiblySameAs: null,
    aliases: []
  },

  // The other half of the swap. Crocker is the name that arrived on the 1887
  // "Stanford Avenue" when the Stanford name left it — so this entity and
  // stanford-ave describe the same ground at different times, and neither is
  // the other's continuation: they are two namings, both for railroad men.
  "crocker-street": {
    spellings: [{ forms: ["Crocker Street"] }],
    namedAfter: "{{Charles Crocker}} (1822–1888), Southern Pacific executive and one of the “Big Four” financiers of the Central Pacific",
    namedAfterLink: "https://en.wikipedia.org/wiki/Charles_Crocker",
    categories: ["person","alive"],
    sources: [
      { title: "L.A. Street Names: Towne Avenue (recounts the Crocker/Stanford street swap)",
        url: "https://lastreetnames.com/street/towne-avenue-dtla/" }
    ],
    basis: "pattern",
    disputed: false,
    note: "The third of the Southern Pacific names on Joseph Wolfskill's subdivided orchard, after Towne and Stanford — though this one arrived later than the other two, when the street platted “Stanford Avenue” in 1887 gave that name up and took Crocker's instead.",
    internalNote: "Added 2026-08-31 to replace the generator's auto-stub: the Stanford transfer is only half a story without it. The renaming year is unresearched; streets-data.js establishes only that it is after Feb. 1897, when Ruth was still Ruth. No document row attests Crocker yet — the entity exists so the modern name on that ground is not an “unresearched” placeholder.",
    possiblySameAs: null,
    aliases: []
  },

  "ruth-ave": {
    spellings: [{ forms: ["Ruth Avenue"] }],
    namedAfter: "Probably {{Ruth R. Wolfskill}} (1881–1968), daughter of Joseph William Wolfskill, on whose orchard the street was laid out — she was five when it was surveyed",
    namedAfterLink: "https://www.findagrave.com/memorial/151360846/ruth_r-magee",
    categories: ["person", "alive", "family"],
    sources: [
      { title: "Find a Grave: Joseph William Wolfskill (1843–1928) — the family plot and the children",
        url: "https://www.findagrave.com/memorial/15767623" }
    ],
    basis: "eponymous",
    disputed: false,
    note: "Laid out through Joseph Wolfskill’s orchard as it was cut into building lots, surveyed July–August 1887 and recorded Jan. 11, 1888. Joseph Wolfskill had a daughter Ruth, born Nov. 23, 1881, who was five when the survey was made — the plat sets Ruth beside Gladys, and the Sabichi tract to the south carries Agatha Street for a first cousin. No source states the naming. The street was still Ruth Avenue in Feb. 1897, when the citywide renaming commission proposed changing it and the council committee put the name back; it took the Stanford name later.",
    internalNote: "★★ A PERSON AT LAST, 2026-09-13/14 — the first run of handbook/FAMILY-NAMES.md. Ruth R. Wolfskill (23 Nov. 1881 – 23 Mar. 1968), seventh of eleven or more children of Joseph William Wolfskill (1843–1928) and Elena de Pedrorena, buried in the Wolfskill plot, Section F, Calvary Cemetery. Age five at the survey, six at recording. GRADE B on the file’s own scale: right name, right family, alive before the plat, on her father’s own land, with a cousin-precedent nine years later (Agatha). Hence “Probably” and `unknown` retained. ⚠ TWO REAL WEAKNESSES, both worth carrying: (1) THE EVIDENCE IS FIND A GRAVE, contributor-submitted rather than a record — internally cross-consistent across four memorials in one physical plot, but possibly one upstream compiler. The census check was NOT completed (FamilySearch wanted a login). Ruth was born 1881 so she is absent from the 1880 census; go straight to 1900, Joseph Wolfskill household, Los Angeles, where Elena’s “children born / children living” counts will also test for a child who died young. (2) THE FAMILY MAY NOT HAVE NAMED THE STREETS — see the Land Bureau note on `gladys-ave`. Ruth was a middling-common name (rank ~#84 in 1881), so a bare name match would be weak; what carries this is the landowner link, not the name." +
      " ★ 2026-09-21, CROSS-REFERENCE: this street is where the Stanford name went. After Feb. 1897 the Stanford name moved a block east onto the former Ruth Avenue, so modern Stanford Avenue stands on this street; `stanford-ave` records the same transfer from the other end.",
    possiblySameAs: null,
    aliases: []
  },

  "gladys-ave": {
    spellings: [{ forms: ["Gladys Avenue"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "Los Angeles Daily Herald, July 31 – Aug. 8, 1887 — “THE WOLFSKILL ORCHARD TRACT, NOW OFFERED AT PRIVATE SALE”; “Los Angeles Land Bureau, a Corporation, No. 20 West First Street”, “GEORGE W. FRINK, President”, auctioneers Easton, Eldridge & Co.",
        url: "https://www.loc.gov/resource/sn85042460/1887-07-31/ed-1/?sp=3" }
    ],
    basis: "none",
    searched: "extensive",
    refuted: [
      { candidate: "a Wolfskill daughter named Gladys",
        killedBy: "the eleven recorded children contain no Gladys, and no Gladys Wolfskill exists on the open web",
        kind: "namesake" }
    ],
    disputed: false,
    note: "Laid out with Ruth Avenue through Joseph Wolfskill’s orchard, surveyed July–August 1887 and recorded Jan. 11, 1888. The two were long read together as Wolfskill daughters, and Ruth turns out to be one — but no Gladys has ever been documented in the family. The street runs through the heart of Skid Row today; Gladys Park sits at 6th and Gladys.",
    internalNote: "★★ THE FAMILY READING IS RETIRED, 2026-09-13/14, on the first run of handbook/FAMILY-NAMES.md. Joseph William Wolfskill’s eleven recorded children are Francisca Magdalena, José Ygnacio, William Frederick, Innocent Marie, Elena Stanislaus, David Godfrey, RUTH, John C., Grace, Martin Aloysius and Louis F., plus an infant Christian Reid known only from the press. NO GLADYS — and no Gladys Wolfskill anywhere on the open web. Grace (b. 31 Dec. 1884) is the only phonetic neighbour and her memorial gives no alternate name. The only window an undocumented child could hide in is 1885–88, and there is no positive evidence for one. ⚠ A RARITY CLAIM MADE HERE ON 2026-09-13 WAS WRONG AND IS RETRACTED. It said about forty girls in the whole United States were named Gladys in 1881, from SSA baby-name data. SSA counts SOCIAL SECURITY CARD APPLICANTS, not births: anyone born in 1881 who died before about 1937 never appears, which is most of the cohort. The absolute figure is a floor, not a population — Find a Grave alone indexes over two thousand Gladyses born 1862–1882, and 362 born 1874–1886 buried in California. What survives the correction is the RATIO, which is what the SSA data is good for: Gladys ranks about #151 for the 1880s against Ruth at #66, then jumps to #43 in the 1890s. So Gladys was genuinely much less usual than Ruth in 1887 and became fashionable just afterwards — a real but far weaker point than the one first written here, and NOT enough on its own to argue the street must honour a specific person. ★ WHERE TO LOOK NEXT — THE DEVELOPER SIDE. Phase 0 turned up what nobody had read: the recorder’s certificate on M.R. 30-13 says the map was recorded “at request of LOS ANGELES LAND BUREAU”, “a Corporation” at No. 20 West First Street, president GEORGE W. FRINK, auctioneers EASTON, ELDRIDGE & CO. Frink is no longer wholly untraced: the Huntington holds “Central Pacific Railroad Company to George W. Frink”, 19 Mar. 1888, in the James De Barth Shorb Papers — right name, right place, right year, though identity is not established and one researching agent declined to assume it. ★ AND A LEAD WORTH MORE THAN THE CENSUS: SAN FRANCISCO HAS A GLADYS STREET TOO, and Easton, Eldridge & Co. were a San Francisco firm — one of the largest real-estate houses in the world in the 1880s, under Wendell Easton, with Los Angeles and San Diego offices by 1888. If the auctioneers named both, the name travelled with the firm rather than originating with the landowner, and that would reframe the whole question. Untested. ⚠ Who named the streets is still unsettled. The Bureau’s own copy calls the orchard “in the actual occupancy and Possession of one family for over Fifty Years”, present tense, and its Vernon advertisement says “by Order of the Owners” — promoter and selling agent, with the Wolfskills retaining title. The deed record would settle it and is not online.",
    possiblySameAs: null,
    aliases: []
  },

  "ceres-ave": {
    spellings: [{ forms: ["Ceres Avenue"] }],
    namedAfter: "{{Ceres}}, the Roman goddess of agriculture and the harvest",
    namedAfterLink: "https://en.wikipedia.org/wiki/Ceres_(mythology)",
    categories: ["mythological"],
    sources: [],
    basis: "guess",
    sharesWarrantWith: ["ruth-ave", "gladys-ave"],
    disputed: false,
    note: "This street was laid through Joseph Wolfskill’s orchard as it was being cut into building lots, surveyed July–August 1887 and recorded Jan. 11, 1888. No source names the goddess or anyone called Ceres — but a harvest goddess on a subdivided orchard reads as a choice rather than a coincidence.",
    internalNote: "Carried over from streets-data.js, whose note said the same thing. Re-searched 2026-08-31 (web + Kines): still nothing. Treat as settled-unknown rather than an open lead — the note is the answer the project can give. ★ 2026-09-14: the tract’s naming is now known to be MIXED, which supports the harvest-goddess reading rather than undermining it. On these five sheets Ruth is the owner’s daughter (`ruth-ave`), Poplar is a tree, Gladys is nobody in the family (`gladys-ave`), and Omar is untraced — so a classical name chosen to suit an orchard sits naturally among them. Still nothing states it.",
    possiblySameAs: null,
    aliases: []
  },

  "omar-ave": {
    spellings: [{ forms: ["Omar Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    refuted: [
      { candidate: "an Omar among Joseph Wolfskill's children",
        killedBy: "the eleven recorded children contain no Omar, so the relative-of-the-subdivider reading that covers Ruth does not extend here",
        kind: "namesake" }
    ],
    disputed: false,
    note: "Platted with the rest of the Wolfskill Orchard Tract, surveyed July–August 1887 and recorded Jan. 11, 1888, and apparently never renamed — only the generic drifted, from the plat’s “Omar Ave” to today’s Omar Street. No source names an Omar, and there is none among Joseph Wolfskill’s children.",
    internalNote: "Carried over from streets-data.js. NavigateLA still lists the modern street as “Omar Ave” while OSM has Omar Street, so the Ave/Street difference is a wobble in the records rather than a documented respelling — ONE spelling period here on purpose, using OSM’s form. Identified through 312 Omar St. ★ CHECKED AGAINST THE FAMILY, 2026-09-13/14: there is NO Omar among Joseph William Wolfskill’s eleven recorded children, so the “relative of the subdivider” reading that covers Ruth does not extend here. An agent’s unsourced suggestion, recorded as a lead and not adopted: Omar Khayyám, whose Rubaiyat in FitzGerald’s translation was a defining Anglo-American literary fashion of exactly these decades. Nothing supports it. Note the tract’s naming is plainly MIXED — Ceres is a harvest goddess on an orchard, Poplar is a tree, Ruth is the owner’s daughter — so a literary name among them would not be out of place.",
    possiblySameAs: null, aliases: []
  },

  "san-pedro": {
    spellings: [{ forms: ["San Pedro Street"] }],
    namedAfter: "The port town of {{San Pedro}}, which the street ran toward",
    namedAfterLink: "https://en.wikipedia.org/wiki/San_Pedro,_Los_Angeles",
    categories: ["place", "destination"],
    sources: [
      { title: "L.A. Street Names: San Pedro Street",
        url: "https://lastreetnames.com/street/san-pedro-street/" },
      { title: "Wikipedia: San Pedro Street",
        url: "https://en.wikipedia.org/wiki/San_Pedro_Street" }
    ],
    basis: "intrinsic",
    disputed: false,
    note: "Much older than the tract that letters it here; it no longer reaches San Pedro, " +
      "merging into Avalon Boulevard, and its northernmost block became Judge John Aiso Street " +
      "in 1997.",
    internalNote: "Carried over from streets-data.js. The Wolfskill plat letters it " +
      "“San Pedro Ave”; that is the plat's generic, not a spelling period of the " +
      "name — hence one period, and the ink lives in the row's asWritten (§5.1). " +
      "Id renamed from san-pedro-ave, 2026-08-31, for the same reason.",
    possiblySameAs: null, aliases: ["san-pedro-ave"]
  },

  // ---- the Bliss Tract's other name ---------------------------------------

  "poplar-st": {
    spellings: [{ forms: ["Poplar Street"] }],
    namedAfter: "{{The poplar}} — though no tree here is documented",
    namedAfterLink: "https://en.wikipedia.org/wiki/Populus",
    categories: ["tree"],
    sources: [],
    basis: "lexical",
    disputed: false,
    note: "Named on Dr. Frederick Preston Howard's Bliss Tract in 1886, one block south of the Huber Street that runs through the same subdivision. No namesake is documented; a poplar would be in keeping with the orchard ground it was cut through, but nothing says so.",
    internalNote: "Carried over from streets-data.js (5th Street, “Alameda to Hewitt (Poplar St)”). Same open question as Huber: nothing documents Poplar → Lugo → 5th by name, and a CDNC or city-directory search would settle it. The tree reading is a guess, labelled as one, resting on nothing but the word. ★ The name is also lettered on the Wolfskill Orchard Tract (surveyed July–Aug. 1887, recorded Jan. 11, 1888), whose street names are MIXED in kind — Ruth is the owner’s daughter (`ruth-ave`), Ceres a harvest goddess over an orchard, Gladys nobody in the Wolfskill family (`gladys-ave`), Omar untraced. A tree name among them needs no further explanation, but a mixed tract also cannot support a theme argument, so that sheet neither helps nor hurts the tree reading. That map was filed “at request of Los Angeles Land Bureau”, so the namer may be the firm rather than the family — see documents/mr030-009-p5. RECONCILED 2026-09-21: this note had been overwritten on 2026-09-14 and restored above the replacing paragraph with a “⚠ RESTORED” marker; the two are merged here and nothing of substance was dropped.",
    possiblySameAs: null,
    aliases: []
  },

  // ---- Crown Hill, and the 1909 "Crownwood" sheet (M.B. 15-166) -----------
  //
  // Witmer's own subdivision, so the sheet is evidence about the family that
  // named half the streets on it. Kines covers two of these four; the other
  // two are not covered anywhere I can find, and say so.

  "witmer-street": {
    spellings: [{ forms: ["Witmer Street"] }],
    namedAfter: "{{Henry Clayton Witmer}} (1856\u20131909), banker and real-estate developer, whose family's land was Crown Hill",
    namedAfterLink: "https://lastreetnames.com/street/witmer-street/",
    categories: ["person", "alive", "landowner"],
    sources: [
      { title: "Recorded map: “Crownwood” (Witmer’s Subdivision of parts of Lots 2 and 7, Block 38, Hancock Survey; surveyed Nov. 1909 by Chas. Forman Jr.), M.B. 15-166",
        url: "https://pw.lacounty.gov/smpm/landrecords/pdf/TR0015-166a.pdf" }
    ],
    basis: "eponymous",
    disputed: false,
    note: "Witmer reached Los Angeles in November 1884 and had founded the Los Angeles Improvement Company two months later; the California Bank followed in 1887, with Moses L. Wicks and a son of Henry Mayo Newhall among his partners. Of everything the Witmers owned they were most associated with their 650 acres on Crown Hill, which this street climbs. Named January 1886.",
    internalNote: "As strong as an identification gets: the plat itself is " +
      "\u201cWitmer\u2019s Subdivision\u201d, so the sheet and the namesake attest each other. " +
      "The 1909 sheet also explains modern Witmer\u2019s odd OSM geometry \u2014 the two " +
      "disconnected ways are a real jog the plat draws (research-leads.md). " +
      "Wicks is the Wicks of the Mills and Wicks Extension (M.R. 13-87) already in " +
      "the corpus, and of Lucas Avenue\u2019s tract: worth a cross-link when the map has one." +
      "★★ HE IS ON THE COLINA PARK TITLE BLOCK, three months before this street was named. documents/mr007-036-p2 was recorded Nov. 28, 1885 at the request of six owners including “H. C. WITMER”, and Witmer Street was named in Jan. 1886 — so the family was subdividing on Crown Hill in company with Bradshaw, Hoadley, Ellis, Boring and Stowell before it put its own name on a street there. ★★ AND THAT IS WHY WITMER BEAT NICHOLS. documents/lah-1888-10-11 has the council's committee proposing “Witmer St., Nichols St. and Logan Ave., changed to NICHOLS St.”; the ground kept Witmer. A family that owned the hill, ran the cable railway up it and had built its houses on the street was not going to lose the name to a committee. See `nichols-ave`. ⚠⚠ CROWN HILL CHRONICLES IS A SOURCE TO HANDLE WITH TONGS. The blog (crownhillchronicles.blogspot.com, 2009) says the Witmers “arrived in California in 1850 and purchased 900 acres atop a hill near downtown and named it Crown Hill” and that “Henry and his two siblings constructed large Victorian estates next door to one another on a dirt road and named it Witmer Street” — the second claim is consistent with everything here and is the only part worth keeping; the first contradicts Kines's November 1884 arrival and is not usable. Its own commenters correct the dating of its photographs by a decade, and Kenny flagged it as unreliable when supplying it. ✔ THE 900 vs 650 ACRES APPARENT CONFLICT IS NOT ONE: the same blog's oil-boom post says the Witmers owned “650 of Crown Hill's 900 acres”, which reconciles with Kines.",
    possiblySameAs: null, aliases: []
  },

  "lucas-avenue": {
    spellings: [{ forms: ["Lucas Avenue"] }],
    namedAfter: "{{John Henry \u201cJ.H.\u201d Lucas}} (1836\u20131924), attorney, who was selling the tract it was named on",
    namedAfterLink: "https://lastreetnames.com/street/lucas-avenue/",
    categories: ["person", "alive", "landowner"],
    sources: [
      { title: "Recorded map: “Crownwood” (Witmer’s Subdivision of parts of Lots 2 and 7, Block 38, Hancock Survey; surveyed Nov. 1909 by Chas. Forman Jr.), M.B. 15-166",
        url: "https://pw.lacounty.gov/smpm/landrecords/pdf/TR0015-166a.pdf" }
    ],
    basis: "eponymous",
    disputed: false,
    note: "Named in 1884, on a tract Lucas was selling with Edward Bentley and Moye Wicks. Lucas had been in Tombstone three years earlier and served as both judge and witness at the hearings after the gunfight at the O.K. Corral.",
    internalNote: "Kines hedges with \u201csurely honors\u201d rather than a record; the " +
      "argument is that the street was named on his own tract. Moye Wicks is Moses L. " +
      "Wicks \u2014 Witmer\u2019s California Bank partner, and the Wicks of M.R. 13-87. " +
      "The 1909 Crownwood sheet letters this street but does not date it; the 1884 " +
      "date is Kines\u2019s.",
    possiblySameAs: null, aliases: []
  },

  "crown-hill-ave": {
    spellings: [{ forms: ["Crown Hill Avenue"] }],
    namedAfter: "Not documented, but plainly {{Crown Hill}} itself — the rise the street climbs, and the Witmer family's 650 acres",
    namedAfterLink: "https://lastreetnames.com/street/witmer-street/",
    categories: ["landform"],
    sources: [
      { title: "Recorded map: “Crownwood” (Witmer’s Subdivision of parts of Lots 2 and 7, Block 38, Hancock Survey; surveyed Nov. 1909 by Chas. Forman Jr.), M.B. 15-166",
        url: "https://pw.lacounty.gov/smpm/landrecords/pdf/TR0015-166a.pdf" }
    ],
    basis: "inferred",
    disputed: false,
    note: null,
    internalNote: "NOT COVERED BY KINES (checked 2026-08-31; the site has no Crown Hill Avenue page and Crown Hill is not one of its neighbourhoods). The namesake is an inference from the place name — safe, but an inference. NOTE THE EXTENT: the 1909 sheet letters CROWN HILL AVE. along ground that is modern 3rd Street as well as modern Crown Hill Avenue, so this entity’s rows sit on two modern streets and the name has since shrunk to one of them.",
    possiblySameAs: null,
    aliases: []
  },

  "columbia-avenue": {
    spellings: [{ forms: ["Columbia Avenue"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "Recorded map: “Crownwood” (Witmer’s Subdivision of parts of Lots 2 and 7, Block 38, Hancock Survey; surveyed Nov. 1909 by Chas. Forman Jr.), M.B. 15-166",
        url: "https://pw.lacounty.gov/smpm/landrecords/pdf/TR0015-166a.pdf" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Namesake untraced. The 1909 Crownwood sheet letters it, which is the earliest evidence the project holds for the street, but nothing found says who or what Columbia was meant to be.",
    internalNote: "NOT COVERED BY KINES (checked 2026-08-31 \u2014 no page, and not in the " +
      "Westlake list); a web search turns up nothing for this street specifically. " +
      "research-leads.md had already banked this tract as the future source for a " +
      "Columbia Avenue entry, which is now this. Candidates nobody has evidence for: " +
      "Columbia as the personification of America, Columbia College, or a transferred " +
      "eastern place name. Do not write any of them down as the answer.",
    possiblySameAs: null, aliases: []
  },

  // ---- the Ord/Hutton survey, Aug. 1849 (M.R. 53-66/73) ------------------
  //
  // The survey letters most of its streets twice, in Spanish and English, so
  // every row here carries both forms and each entity carries the English
  // one. Nearly all of this was already worked out in streets-data.js; what
  // is new is that it now hangs off the document that attests it.

  "eighth-street": {
    spellings: [{ forms: ["8th Street"] }],
    namedAfter: "Its ordinal position in the downtown grid — the numbering system was in place by 1849",
    namedAfterLink: null,
    categories: ["number"],
    sources: [
      { title: "L.A. Street Names: 1st Street (on the numbering system)",
        url: "https://lastreetnames.com/street/0001st-street/" }
    ],
    basis: "intrinsic",
    disputed: false,
    note: null,
    internalNote: "One entity per number across the downtown grid, as with 1st–7th. The Ord survey letters it “CALLE 8a”; the English ordinal is the form everything since has used.",
    possiblySameAs: null, aliases: []
  },

  "ninth-street": {
    spellings: [{ forms: ["9th Street"] }],
    namedAfter: "Its ordinal position in the downtown grid — the numbering system was in place by 1849",
    namedAfterLink: null,
    categories: ["number"],
    sources: [
      { title: "L.A. Street Names: 1st Street (on the numbering system)",
        url: "https://lastreetnames.com/street/0001st-street/" }
    ],
    basis: "intrinsic",
    disputed: false,
    note: null,
    internalNote: "One entity per number across the downtown grid, as with 1st–7th. The Ord survey letters it “CALLE 9a”; the English ordinal is the form everything since has used.",
    possiblySameAs: null, aliases: []
  },

  "main-street-dtla": {
    spellings: [{ forms: ["Main Street","Calle Principal"] }],
    namedAfter: "Its standing as the pueblo’s principal street",
    namedAfterLink: null,
    categories: ["descriptive"],
    sources: [
      { title: "L.A. Street Names: Main Street",
        url: "https://lastreetnames.com/street/main-street/" },
      { title: "Wikipedia: Main Street (Los Angeles)",
        url: "https://en.wikipedia.org/wiki/Main_Street_(Los_Angeles)" }
    ],
    basis: "intrinsic",
    disputed: false,
    note: "Older than the survey: the road was the Calle Real, the standard Spanish colonial name for a settlement’s principal road, before it was the Calle Principal. The Ord/Hutton survey fixed the anglicization, which is first found in print in May 1851.",
    internalNote: "Disambiguated at minting because Main Street is a name every town has. streets-data.js records the Calle Real and Calle Principal periods as undated; they are not entered as spelling periods here because no document in the corpus attests them.",
    possiblySameAs: null,
    aliases: []
  },

  "hill-street-downtown": {
    spellings: [{ forms: ["Hill Street","Calle Loma"] }],
    namedAfter: "{{Bunker Hill}} — the knoll the street runs along, though the hill was not formally named until 1873, later than the street",
    namedAfterLink: "https://en.wikipedia.org/wiki/Bunker_Hill_(Los_Angeles)",
    namedAfterApproved: "{{Bunker Hill}} — the knoll the street runs along, though the hill was not formally named until 1873, later than the street",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["landform"],
    sources: [
      { title: "L.A. Street Names: Hill Street",
        url: "https://lastreetnames.com/street/hill-street/" }
    ],
    basis: "attested",
    disputed: false,
    note: null,
    internalNote: "Disambiguated at minting: the downtown Hill Street name was EXTENDED north onto Castelar Street in 1960, so modern N. Hill Street in Chinatown is this lineage arriving, not a second Hill Street — but the 1849 street under it is `bull`, and the two must not be merged. The survey attests the name only within the 1849 grid; its southern extent is not pinned down.",
    possiblySameAs: null,
    aliases: []
  },

  "bull": {
    spellings: [{ forms: ["Bull Street"] }],
    namedAfter: "{{The bull}} — no particular animal, bullring or incident is documented",
    namedAfterLink: "https://en.wikipedia.org/wiki/Bull",
    categories: ["animal"],
    sources: [
      { title: "L.A. Street Names: Hill Street (on Calle del Toro / Castelar / N. Hill)",
        url: "https://lastreetnames.com/street/hill-street/" },
      { title: "Los Angeles Herald, “Common Council”, Feb. 14, 1874 (the petition renaming Bull St. to Castelar)",
        url: "http://cdnc.ucr.edu/cgi-bin/cdnc?a=d&d=LAH18740214.2.12" }
    ],
    basis: "lexical",
    disputed: false,
    note: "No namesake is documented; bullfights were reportedly held in the area until 1872.",
    internalNote: "NOT the same entity as hill-street-downtown, though modern N. Hill Street carries that name today: the downtown Hill name was extended north over this street in 1960. Castelar wants its own entity when a document attests it.",
    possiblySameAs: null,
    aliases: []
  },

  "fort-street": {
    spellings: [{ forms: ["Fort Street","Calle Fortin"] }],
    namedAfter: "{{Fort Moore}}, built on the hill above it after the Mexican–American War",
    namedAfterLink: "https://en.wikipedia.org/wiki/Fort_Moore",
    namedAfterApproved: "{{Fort Moore}}, built on the hill above it after the Mexican–American War",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["place"],
    sources: [
      { title: "L.A. Street Names: Broadway (on Fort Street)",
        url: "https://lastreetnames.com/street/broadway/" }
    ],
    basis: "attested",
    disputed: false,
    note: "Lettered “Calle Fortin” on the 1849 survey.",
    internalNote: "Carried over from streets-data.js when the Ord survey was encoded, 2026-08-31. The survey letters this street in both languages, so the row’s asWritten holds both forms and this entity holds the English one.",
    possiblySameAs: null,
    aliases: []
  },

  "eternity": {
    spellings: [{ forms: ["Eternity Street","Calle de la Eternidad"] }],
    namedAfter: "The concept of the eternity after death — it led to Calvary Cemetery, established in 1844. Though an 1895 account claims instead that it was so named because it had neither beginning nor end.",
    namedAfterLink: null,
    namedAfterApproved: "The concept of the eternity after death — it led to Calvary Cemetery, established in 1844. Though an 1895 account claims instead that it was so named because it had neither beginning nor end.",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["idea"],
    sources: [
      { title: "L.A. Street Names: Broadway (on Calle Eternidad)",
        url: "https://lastreetnames.com/street/broadway/" },
      { title: "Homestead Museum: Calle Eternidad in the 1880s",
        url: "https://homesteadmuseum.blog/2016/07/18/museum-director-musings-through-the-viewfinder-on-calle-eternidad-1880s/" }
    ],
    basis: "attested",
    rival: true,
    disputed: false,
    note: "Renamed Buena Vista in 1888, and folded into North Broadway in November 1909.",
    internalNote: "Carried over from streets-data.js when the Ord survey was encoded, 2026-08-31. The survey letters this street in both languages, so the row’s asWritten holds both forms and this entity holds the English one.",
    possiblySameAs: null,
    aliases: []
  },

  "high-street-chinatown": {
    spellings: [{ forms: ["High Street","Calle Alta"] }],
    namedAfter: "The high ground it climbed — lettered “Calle Alta” on the 1849 survey, which says the same thing in Spanish",
    namedAfterLink: null,
    categories: ["descriptive"],
    sources: [
      { title: "L.A. Street Names: Ord Street (on Calle Alta / Walters / Ord)",
        url: "https://lastreetnames.com/street/ord-street/" }
    ],
    basis: "intrinsic",
    disputed: false,
    note: "It became Walters Street in 1886, for a resident named George Walters, and Ord Street in 1890 — for the surveyor who had declined to name anything after himself in 1849.",
    internalNote: "Disambiguated at minting. Note the spelling trap next door: `waters-street` is a DIFFERENT street (modern Douglas Street, from M.R. 6-138), and Walters Street here is a third name again." +
      " ★ namedAfter drafted 2026-09-15 to go with the visible `basis` grade: the reading was already in the prose and the grade now says how much it is worth, so withholding it from the field only hid it from the map. Kenny to reword.",
    possiblySameAs: null,
    aliases: []
  },

  "hornet": {
    spellings: [{ forms: ["Hornet Street","Calle de las Avispas"] }],
    namedAfter: "{{The insect}} — insects were a common naming source in the young pueblo, as with the Calle de los Chapules that became Figueroa",
    namedAfterLink: "https://en.wikipedia.org/wiki/Wasp",
    categories: ["animal"],
    sources: [
      { title: "L.A. Street Names: Yale Street",
        url: "https://lastreetnames.com/street/yale-street/" }
    ],
    basis: "lexical",
    disputed: false,
    note: "Lettered “Calle de las Avispas” on the 1849 survey — literally Wasp Street, though the English half of the label says Hornet.",
    internalNote: "The English and Spanish halves of this label do not translate each other: avispa is a wasp, not a hornet. That is on the sheet, not a transcription slip, and both forms belong in the row’s asWritten.",
    possiblySameAs: null,
    aliases: []
  },

  "virgin": {
    spellings: [{ forms: ["Virgin Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "L.A. Street Names: Alpine Street",
        url: "https://lastreetnames.com/street/alpine-street/" }
    ],
    basis: "none",
    searched: "partial",
    rival: true,
    disputed: false,
    note: "Lettered “Calle de las Vírgenes” on the 1849 survey, which gives no explanation — bachelorettes, nuns and the Virgin Mary have all been suggested and none is documented.",
    internalNote: "Carried over from streets-data.js when the Ord survey was encoded, 2026-08-31. The survey letters this street in both languages, so the row’s asWritten holds both forms and this entity holds the English one.",
    possiblySameAs: null, aliases: []
  },

  "charity": {
    spellings: [{ forms: ["Charity Street"] }],
    namedAfter: "{{The virtue}} — no institution, benefaction or occasion behind it is documented",
    namedAfterLink: "https://en.wikipedia.org/wiki/Charity_(virtue)",
    categories: ["idea"],
    sources: [
      { title: "L.A. Street Names: Grand Avenue",
        url: "https://lastreetnames.com/street/grand-avenue/" },
      { title: "Wikipedia: Grand Avenue (Los Angeles)",
        url: "https://en.wikipedia.org/wiki/Grand_Avenue_(Los_Angeles)" }
    ],
    basis: "lexical",
    disputed: false,
    note: "Lettered “Calle de Caridad” on the 1849 survey, and opened in 1869. Residents petitioned to be rid of it, tired of jokes about living on charity; the council voted on May 10, 1886 and the change to Grand Avenue was official on Feb. 15, 1887. They had first asked for “Pacific Avenue”, which was refused because a Pacific Street already existed — so Grand was a second choice, picked for sounding well rather than for meaning anything.",
    internalNote: "streets-data.js also records Calle de Caridad as an unverified early name for SPRING Street. If that is ever confirmed it is a second entity that spells alike, not this one.",
    possiblySameAs: null, aliases: []
  },

  "spring": {
    spellings: [{ forms: ["Spring Street"] }],
    namedAfter: "Possibly {{Trinidad Ortega}} (1832–1903), who was nicknamed “Primavera”",
    namedAfterLink: "https://calisphere.org/item/e876794cf7de2e5b0c7b83aae7c4d0da/",
    namedAfterApproved: "Possibly {{Trinidad Ortega}} (1832–1903), who was nicknamed “Primavera”",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person","alive"],
    sources: [
      { title: "L.A. Street Names: Spring Street",
        url: "https://lastreetnames.com/street/spring-street/" },
      { title: "Wikipedia: Spring Street (Los Angeles)",
        url: "https://en.wikipedia.org/wiki/Spring_Street_(Los_Angeles)" }
    ],
    basis: "attested",
    rival: true,
    disputed: false,
    note: "Lettered “Calle Primavera” on the 1849 survey. The nickname story is the usual explanation and is not documented; the season is the plainer reading. Two earlier names are reported for this street — Calle Cuidado (“Caution”) and Calle de Caridad (“Charity”) — but neither is verified.",
    internalNote: "namedAfter is hedged on purpose: Kines gives the Ortega story without a record. Category keeps `unknown` alongside `person` so the map does not present a guess as an answer.",
    possiblySameAs: null,
    aliases: []
  },

  "college": {
    spellings: [{ forms: ["College Street"] }],
    namedAfter: "Descriptive — a church planned in 1849 to build a colegio (secondary school) here, though it never was",
    namedAfterLink: null,
    namedAfterApproved: "Descriptive — a church planned in 1849 to build a colegio (secondary school) here, though it never was",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["company"],
    sources: [
      { title: "L.A. Street Names: College Street",
        url: "https://lastreetnames.com/street/college-street/" }
    ],
    basis: "attested",
    disputed: false,
    note: "A church request in June 1849 for a colegio — a secondary school — on this ground prompted Ord and Hutton to letter it “Calle del Colegio” a month later. The school was never built; the street kept the name.",
    internalNote: "Carried over from streets-data.js when the Ord survey was encoded, 2026-08-31. The survey letters this street in both languages, so the row’s asWritten holds both forms and this entity holds the English one.",
    possiblySameAs: null,
    aliases: []
  },

  "flower": {
    spellings: [{ forms: ["Flower Street","Calle de las Flores"] }],
    namedAfter: "Supposedly the blossom-covered hills behind it",
    namedAfterLink: null,
    namedAfterApproved: "Supposedly the blossom-covered hills behind it",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["plant"],
    sources: [
      { title: "L.A. Street Names: Flower Street",
        url: "https://lastreetnames.com/street/flower-street/" }
    ],
    basis: "attested",
    disputed: false,
    note: null,
    internalNote: "Carried over from streets-data.js when the Ord survey was encoded, 2026-08-31. The survey letters this street in both languages, so the row’s asWritten holds both forms and this entity holds the English one.",
    possiblySameAs: null,
    aliases: []
  },

  "olive": {
    spellings: [{ forms: ["Olive Street"] }],
    namedAfter: "{{The olive}} — though no particular tree or grove here is documented",
    namedAfterLink: "https://en.wikipedia.org/wiki/Olive",
    categories: ["tree"],
    sources: [
      { title: "L.A. Street Names: Olive Street",
        url: "https://lastreetnames.com/street/olive-street/" }
    ],
    basis: "lexical",
    disputed: false,
    note: null,
    internalNote: "Carried over from streets-data.js when the Ord survey was encoded, 2026-08-31. The survey letters this street in both languages, so the row’s asWritten holds both forms and this entity holds the English one.",
    possiblySameAs: null, aliases: []
  },

  "hope": {
    spellings: [{ forms: ["Hope Street"] }],
    namedAfter: "The virtue — or possibly sheriff and state senator {{Dr. Alexander W. Hope}} (c. 1820–1856), which the sources do not settle",
    namedAfterLink: "https://en.wikipedia.org/wiki/Alexander_W._Hope",
    categories: ["idea", "person"],
    sources: [
      { title: "L.A. Street Names: Hope Street",
        url: "https://lastreetnames.com/street/hope-street/" }
    ],
    basis: "inferred",
    rival: true,
    disputed: true,
    note: "Named either for the virtue, alongside Charity one block over, or for Dr. Alexander W. Hope. The virtue reading is supported by the company it keeps on the survey; nothing settles it.",
    internalNote: "Genuinely contested rather than merely unresearched, so both readings are in namedAfter and `unknown` stays in the categories. Not marked `disputed`: that flag is for a claim the project takes a side against, not for an open question.",
    possiblySameAs: null,
    aliases: []
  },

  "adobe": {
    spellings: [{ forms: ["Adobe Street"] }],
    namedAfter: "{{Adobe}} — the sun-dried earth the houses along it were built of; no particular building is documented",
    namedAfterLink: "https://en.wikipedia.org/wiki/Adobe",
    categories: ["material"],
    sources: [],
    basis: "lexical",
    disputed: false,
    note: "Lettered “Calle de las Adobes” on the 1849 survey and still Adobe Street today. The obvious reading is the adobe houses along it, but no source says so.",
    internalNote: "NOT in streets-data.js at all — the old file has no Adobe Street entry, so there was nothing to carry over and nothing found since. Kines has no page (checked 2026-08-31). " +
      "★ namedAfter written 2026-09-15 with `basis: \"lexical\"`: the word names the material and that link is the whole of the identification — which adobe house, or whether one in particular, is exactly what is not known. " +
      "CATEGORIES ARE WRONG AND BLOCKED: `unknown` now understates it (an origin is written) but nothing in the vocabulary fits a street named for a material. This is the case that motivates the `object` branch in ROADMAP §7; fix it there, not here.",
    possiblySameAs: null, aliases: []
  },

  "short-street-chavez": {
    spellings: [{ forms: ["Short Street", "C Corta"] }],
    namedAfter: "Its length — lettered “C CORTA” on the sheet, which says the same thing in Spanish",
    namedAfterLink: null,
    categories: ["descriptive"],
    sources: [],
    basis: "intrinsic",
    disputed: false,
    note: "Lettered on the 1849 survey along ground that roughly follows one block of what is now Cesar E. Chavez Avenue. Descriptive, presumably, but nothing documents it.",
    internalNote: "✓ SECOND FORM CORRECTED 2026-09-13 (Kenny). It read “Calle Alta”, which is High Street’s Spanish name — almost certainly picked up from `high-street-chinatown`, lettered on the same 1849 sheet. Replaced with what this street is actually lettered: C CORTA. Left as the abbreviation the survey uses rather than expanded to “Calle Corta”, since the expansion is not on the sheet. The Chavez entry starts at Macy Street. Disambiguated at minting because Short Street is a name that recurs." +
      " ★ namedAfter drafted 2026-09-15 to go with the visible `basis` grade: the reading was already in the prose and the grade now says how much it is worth, so withholding it from the field only hid it from the map. Kenny to reword.",
    possiblySameAs: null,
    aliases: []
  },

  // ---- the Cameron Tract (1885), the Goodwin Tract (1886), and others -----
  //
  // Two boom-era subdivisions east and south of downtown: one lettered with
  // its owner's Virginia family, the other with trees. Most of this was
  // already worked out in streets-data.js.

  "cameron-lane": {
    spellings: [{ forms: ["Cameron Lane"] }],
    namedAfter: "{{Cameron Erskine Thom}} (1825–1915), who owned and subdivided the tract — district attorney, state senator, Confederate captain, and mayor of Los Angeles 1882–1884",
    namedAfterLink: "https://en.wikipedia.org/wiki/Cameron_E._Thom",
    categories: ["person", "alive", "landowner"],
    sources: [
      { title: "Los Angeles Revisited: The Antebellum Past at Cameron Lane in DTLA",
        url: "https://losangelesrevisited.blogspot.com/2020/07/the-antebellum-past-at-cameron-lane-in.html" }
    ],
    basis: "eponymous",
    disputed: false,
    note: "Thom bought the ground near today's Convention Center in 1855 for $153 and subdivided it as the land boom got going thirty years later, lettering his own family across it: Cameron for himself, Alexander for his grandfather, Catesby and Pembroke for names his brothers and children carried. He had left Los Angeles in 1862 to fight for the Confederacy, was wounded at Gettysburg, came back to serve as district attorney and then as mayor. His family had held slaves in Virginia.",
    internalNote: "The naming is as well attested as these get: the tract is his and the lanes are his relatives. Pembroke Lane is on the same plat and survives; it has no entity yet because no row cites it.",
    possiblySameAs: null, aliases: []
  },

  "alexander-lane": {
    spellings: [{ forms: ["Alexander Lane"] }],
    namedAfter: "{{Alexander Thom}} (c. 1698–1784), Cameron Thom's paternal grandfather, a Clan Cameron Highlander who fled to the American colonies in 1746",
    namedAfterLink: "https://losangelesrevisited.blogspot.com/2020/07/the-antebellum-past-at-cameron-lane-in.html",
    categories: ["person", "family"],
    sources: [],
    basis: "eponymous",
    sharesWarrantWith: ["cameron-lane"],
    disputed: false,
    note: "The oldest name on the tract, and the one that explains the rest: it is Clan Cameron of Lochiel that Cameron Thom's own given name comes from. The lane was absorbed into the Lebanon Street continuation in 1917 — the second downtown alley to go that way, after Park Lane became Lebanon Street in 1897.",
    internalNote: "Dates and the 1746 flight are the blog's; nothing else corroborates them here." +
      " ★ 2026-09-21, CHECKED: the 2026-09-14 basis-grading pass flagged this empty sources array as a missing citation, but the blog is already the namedAfterLink, and tools/check-model.js treats that as the citation (it warns when sources repeats it). So the blog IS cited here, and the flag is withdrawn rather than fixed. `cameron-lane` and `catesby-lane` cite the same post.",
    possiblySameAs: null, aliases: []
  },

  "catesby-lane": {
    spellings: [{ forms: ["Catesby Lane"] }],
    namedAfter: "The Thom family name — Cameron Thom's son was Charles Catesby Thom, and a brother carried it too",
    namedAfterLink: "https://en.wikipedia.org/wiki/Cameron_E._Thom",
    categories: ["person", "alive", "family"],
    sources: [
      { title: "Los Angeles Revisited: The Antebellum Past at Cameron Lane in DTLA",
        url: "https://losangelesrevisited.blogspot.com/2020/07/the-antebellum-past-at-cameron-lane-in.html" }
    ],
    basis: "eponymous",
    sharesWarrantWith: ["cameron-lane"],
    disputed: false,
    note: "Named from the family rather than for one person in particular.",
    internalNote: "THE PLAT LETTERS IT “CATSBY”, without the E, and the row keeps that spelling as its ink (§5.1). The identification rests on the family names around it. A second minted id, `gatsby-lane`, was the same label misread; it cited no rows and was dropped.",
    possiblySameAs: null,
    aliases: []
  },

  "centerbrook-lane": {
    spellings: [{ forms: ["Centerbrook Lane"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "Los Angeles Revisited: The Antebellum Past at Cameron Lane in DTLA",
        url: "https://losangelesrevisited.blogspot.com/2020/07/the-antebellum-past-at-cameron-lane-in.html" }
    ],
    basis: "none",
    searched: "partial",
    refuted: [
      { candidate: "Berry Hill (the Thom family's Culpeper County estate)",
        killedBy: "the Virginia estate name is Berry Hill, not Centerbrook",
        kind: "namesake" }
    ],
    disputed: false,
    note: "Lettered on the 1885 Cameron Tract among the Thom family lanes, but unlike Cameron, Alexander and Catesby it answers to no relative anyone has traced. A Virginia place name would fit the pattern — the family's estate in Culpeper County was Berry Hill, which is not this — but nothing supports it.",
    internalNote: "NOT in the Los Angeles Revisited article, which names only Cameron, Alexander, Catesby and Pembroke; a web search turns up nothing (checked 2026-09-01). The company it keeps is the only evidence there is.",
    possiblySameAs: null, aliases: []
  },

  "palm-st-arts-district": {
    spellings: [{ forms: ["Palm Street"] }],
    namedAfter: "{{The palm}}, one of four tree names platted together on the Goodwin Tract in Oct. 1886 — Palm, Spruce, Tulip and Willow",
    namedAfterLink: "https://en.wikipedia.org/wiki/Arecaceae",
    namedAfterApproved: "{{The palm}}, one of four tree names platted together on the Goodwin Tract in Oct. 1886 — Palm, Spruce, Tulip and Willow",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["tree"],
    sources: [
      { title: "Wikipedia: Arts District, Los Angeles",
        url: "https://en.wikipedia.org/wiki/Arts_District,_Los_Angeles" }
    ],
    basis: "pattern",
    sharesWarrantWith: ["mesquit"],
    disputed: false,
    note: "One of a run of tree and plant names platted on the Goodwin Tract in October 1886 — Palm, Spruce, Tulip and Willow together. None of them is documented beyond the plat, and the theme is the whole of the argument. This one ran along modern Imperial Street. When it became Imperial Street, and why, is not researched.",
    internalNote: "Carried over from streets-data.js when the Goodwin Tract was encoded, 2026-09-01. Disambiguated at minting: Palm Street is a name that recurs. ★ THE GUESS MADE EXPLICIT 2026-09-13 at Kenny’s request: namedAfter now names the plant and `nature` joins the categories on all four of Palm, Spruce, Tulip and Willow. `unknown` STAYS on each, because the warrant is the set and not the individual street — no source says why Goodwin chose tree names, and none of the four is documented beyond the plat. This is the same footing as `ceres-ave`: a reading strong enough to state, resting entirely on the company the name keeps." +
      " ★ 2026-09-21, PROBABLE SUCCESSOR (from the 2026-09-15 pass; the evidence is written up on `mimosa-st`): Garrigues has “Mimosa St., bet. E. 6th & Jesse St., is Imperial St.”, and his list is built from the 1903/04 city map, so Mimosa was on this corridor by then. The sequence is probably Palm (1886) → Mimosa (by 1903) → Imperial. Kept OUT of the public note on purpose: neither step is dated and the two corridors have not been checked block by block. Tract No. 1687 (1912) re-letters Mimosa rather than coining it.",
    possiblySameAs: null,
    aliases: []
  },

  "spruce": {
    spellings: [{ forms: ["Spruce Street"] }],
    namedAfter: "{{The spruce}}, one of four tree names platted together on the Goodwin Tract in Oct. 1886 — Palm, Spruce, Tulip and Willow",
    namedAfterLink: "https://en.wikipedia.org/wiki/Spruce",
    namedAfterApproved: "{{The spruce}}, one of four tree names platted together on the Goodwin Tract in Oct. 1886 — Palm, Spruce, Tulip and Willow",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["tree"],
    sources: [
      { title: "Wikipedia: Arts District, Los Angeles",
        url: "https://en.wikipedia.org/wiki/Arts_District,_Los_Angeles" }
    ],
    basis: "pattern",
    sharesWarrantWith: ["palm-st-arts-district","tulip","willow"],
    disputed: false,
    note: "One of a run of tree and plant names platted on the Goodwin Tract in October 1886 — Palm, Spruce, Tulip and Willow together. None of them is documented beyond the plat, and the theme is the whole of the argument. This one ran along modern Mateo Street.",
    internalNote: "Carried over from streets-data.js when the Goodwin Tract was encoded, 2026-09-01. ★ THE GUESS MADE EXPLICIT 2026-09-13 at Kenny’s request — see `palm-st-arts-district` for the reasoning that covers all four. namedAfter names the plant and `nature` joins the categories; `unknown` stays, because the warrant is the SET (Palm, Spruce, Tulip and Willow platted together) and not this street on its own.",
    possiblySameAs: null,
    aliases: []
  },

  "tulip": {
    spellings: [{ forms: ["Tulip Street"] }],
    namedAfter: "Probably {{the tulip tree}} rather than the tulip itself, since it appears with three other tree names platted together on the Goodwin Tract in Oct. 1886 — Palm, Spruce, Tulip and Willow",
    namedAfterLink: "https://en.wikipedia.org/wiki/Liriodendron",
    categories: ["plant"],
    sources: [
      { title: "Wikipedia: Arts District, Los Angeles",
        url: "https://en.wikipedia.org/wiki/Arts_District,_Los_Angeles" }
    ],
    basis: "pattern",
    sharesWarrantWith: ["palm-st-arts-district","spruce","willow"],
    disputed: false,
    note: "One of a run of tree and plant names platted on the Goodwin Tract in October 1886 — Palm, Spruce, Tulip and Willow together. None of them is documented beyond the plat, and the theme is the whole of the argument. This one ran along modern Santa Fe Avenue, and it lasted ten years: on Aug. 31, 1896 Ordinance No. 3829 changed “Tulip street, from Willow to Seventh” to Santa Fe avenue, extending south over it a name the railway had already given the street further north.",
    internalNote: "Carried over from streets-data.js when the Goodwin Tract was encoded, 2026-09-01. ★ THE GUESS MADE EXPLICIT 2026-09-13 at Kenny’s request — see `palm-st-arts-district` for the reasoning that covers all four. namedAfter names the plant and `nature` joins the categories; `unknown` stays, because the warrant is the SET (Palm, Spruce, Tulip and Willow platted together) and not this street on its own. ⚠ THE PUBLIC NOTE WAS WRONG UNTIL 2026-09-06: it said the street “lasted a matter of months” and took the railway’s name when the Atchison, Topeka and Santa Fe reached Los Angeles in May 1887. The real end is Ordinance No. 3829 of Aug. 31, 1896 (documents/lah-1896-09-03), ten years on.",
    possiblySameAs: null,
    aliases: []
  },

  "willow": {
    spellings: [{ forms: ["Willow Street"] }],
    namedAfter: "{{The willow}}, one of four tree names platted together on the Goodwin Tract in Oct. 1886 — Palm, Spruce, Tulip and Willow",
    namedAfterLink: "https://en.wikipedia.org/wiki/Willow",
    namedAfterApproved: "{{The willow}}, one of four tree names platted together on the Goodwin Tract in Oct. 1886 — Palm, Spruce, Tulip and Willow",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["tree"],
    sources: [
      { title: "Wikipedia: Arts District, Los Angeles",
        url: "https://en.wikipedia.org/wiki/Arts_District,_Los_Angeles" }
    ],
    basis: "pattern",
    sharesWarrantWith: ["palm-st-arts-district","spruce","tulip"],
    disputed: false,
    note: "One of a run of tree and plant names platted on the Goodwin Tract in October 1886 — Palm, Spruce, Tulip and Willow together. None of them is documented beyond the plat, and the theme is the whole of the argument. This one ran along Willow Street, which keeps the name.",
    internalNote: "Carried over from streets-data.js when the Goodwin Tract was encoded, 2026-09-01. ★ THE GUESS MADE EXPLICIT 2026-09-13 at Kenny’s request — see `palm-st-arts-district` for the reasoning that covers all four. namedAfter names the plant and `nature` joins the categories; `unknown` stays, because the warrant is the SET (Palm, Spruce, Tulip and Willow platted together) and not this street on its own.",
    possiblySameAs: null,
    aliases: []
  },

  "mesquit": {
    spellings: [{ forms: ["Mesquit Street"] }],
    namedAfter: "Presumably the {{mesquite}}, alongside the Goodwin Tract's other plant names, but nothing documents it.",
    namedAfterLink: "https://en.wikipedia.org/wiki/Mesquite",
    namedAfterApproved: "Presumably the {{mesquite}}, alongside the Goodwin Tract's other plant names, but nothing documents it.",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["tree"],
    sources: [
      { title: "Wikipedia: Arts District, Los Angeles",
        url: "https://en.wikipedia.org/wiki/Arts_District,_Los_Angeles" }
    ],
    basis: "pattern",
    sharesWarrantWith: ["palm-st-arts-district"],
    disputed: false,
    note: "The plat already spells it “Mesquit” without the terminal E, which is how the street signs still spell it.",
    internalNote: "Carried over from streets-data.js when the Goodwin Tract was encoded, 2026-09-01. Kines has no page. The spelling is the interesting part: a modern oddity that turns out to be original, not a later error.",
    possiblySameAs: null,
    aliases: []
  },

  "santee-street": {
    spellings: [{ forms: ["Santee Street"] }],
    namedAfter: "{{Milton Santee}} (1835–1901), city councilman 1884–1886, later a mining and railroad investor",
    namedAfterLink: "https://en.wikipedia.org/wiki/Milton_Santee",
    namedAfterApproved: "{{Milton Santee}} (1835–1901), city councilman 1884–1886, later a mining and railroad investor",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person","alive","official"],
    sources: [
      { title: "L.A. Street Names: Santee Street",
        url: "https://lastreetnames.com/street/santee-street/" }
    ],
    basis: "attested",
    disputed: false,
    note: "Santee later moved to San Diego County, where in 1893 his second wife had the town of Cowleston renamed Santee in his honour — a name it still keeps.",
    internalNote: "Carried over from streets-data.js when the Goodwin Tract was encoded, 2026-09-01.",
    possiblySameAs: null,
    aliases: []
  },

  "los-angeles-street": {
    spellings: [{ forms: ["Los Angeles Street"] }],
    namedAfter: "The city itself — ultimately Nuestra Señora de los Ángeles de Porciúncula, the 1769 Spanish naming of {{the river}}",
    namedAfterLink: "https://en.wikipedia.org/wiki/Los_Angeles_River",
    categories: ["place"],
    sources: [
      { title: "L.A. Street Names: Los Angeles Street",
        url: "https://lastreetnames.com/street/los-angeles-street/" },
      { title: "Wikipedia: Los Angeles Street",
        url: "https://en.wikipedia.org/wiki/Los_Angeles_Street" }
    ],
    basis: "intrinsic",
    disputed: false,
    note: "In place by 1854 along its through stretch; the Plaza block to the north was a separate street, the Calle de los Negros, until this name was extended over it in 1910.",
    internalNote: "Carried over from streets-data.js when the Goodwin Tract was encoded, 2026-09-01. The Calle de los Negros block is a DIFFERENT lineage and wants its own entity when a document attests it — do not fold it in here on the strength of the modern name.",
    possiblySameAs: null,
    aliases: []
  },

  "pico": {
    spellings: [{ forms: ["Pico Street","Pico Boulevard"] }],
    namedAfter: "{{Pío de Jesús Pico}} (1801–1894), the last Mexican governor of Alta California and a major landowner",
    namedAfterLink: "https://en.wikipedia.org/wiki/Pio_Pico",
    namedAfterApproved: "{{Pío de Jesús Pico}} (1801–1894), the last Mexican governor of Alta California and a major landowner",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person","politician","alive","governor"],
    sources: [
      { title: "L.A. Street Names: Pico Boulevard",
        url: "https://lastreetnames.com/street/pico-boulevard/" }
    ],
    basis: "attested",
    disputed: false,
    note: "Los Angeles never had an official 13th Street downtown — 12th was the last numbered street in the original Hutton/Ord Survey. Pico was added immediately outside the grid. The identification with Pío Pico is L.A. Street Names’; no record of the naming is in this corpus.",
    internalNote: "Carried over from streets-data.js when the Goodwin Tract was encoded, 2026-09-01. The entity is the PICO naming, which the Cameron Tract letters as “Pico Street”; the modern street is a boulevard, and the generic changed without the name doing so." +
      " ⚠ 2026-09-21, from the 2026-09-14 basis-grading pass: this is a bare Kines citation, and the note had been entirely about the absent 13th Street, so nothing told a reader where the identification came from. The note now says so. `attested` stands, since Kines states it; namedAfter is Kenny’s approved wording and was left alone.",
    possiblySameAs: null,
    aliases: []
  },

  "tenth-street": {
    spellings: [{ forms: ["10th Street"] }],
    namedAfter: "Its ordinal position in the downtown grid — the numbering system was in place by 1849",
    namedAfterLink: null,
    categories: ["number"],
    sources: [
      { title: "L.A. Street Names: 1st Street (on the numbering system)",
        url: "https://lastreetnames.com/street/0001st-street/" },
      { title: "Ord/Hutton survey, “Plan de la Ciudad de Los Angeles” (Aug. 29, 1849)",
        url: "https://tessa2.lapl.org/digital/collection/maps/id/42/" }
    ],
    basis: "intrinsic",
    disputed: false,
    note: "Renamed Olympic Boulevard in 1935, for the 1932 Games — the request went in in July 1929, and that they had been the tenth Olympiad seems to have gone unremarked.",
    internalNote: "One entity per number across the downtown grid, as with 1st–9th. NB the 1849 survey's numbered streets ran only as far as 8th, so when Tenth was laid out is not researched — the numbering propagated south later.",
    possiblySameAs: null, aliases: []
  },

  "eleventh-street": {
    spellings: [{ forms: ["11th Street"] }],
    namedAfter: "Its ordinal position in the downtown grid — the numbering system was in place by 1849",
    namedAfterLink: null,
    categories: ["number"],
    sources: [
      { title: "L.A. Street Names: 1st Street (on the numbering system)",
        url: "https://lastreetnames.com/street/0001st-street/" },
      { title: "Ord/Hutton survey, “Plan de la Ciudad de Los Angeles” (Aug. 29, 1849)",
        url: "https://tessa2.lapl.org/digital/collection/maps/id/42/" }
    ],
    basis: "intrinsic",
    disputed: false,
    note: null,
    internalNote: "One entity per number across the downtown grid, as with 1st–9th. NB the 1849 survey's numbered streets ran only as far as 8th, so when Eleventh was laid out is not researched — the numbering propagated south later.",
    possiblySameAs: null, aliases: []
  },

  // Twelfth is the case that shows what the Ord survey does and does not say.
  // The sheet draws this corridor and letters nothing along it — recorded as an
  // `unnamed` row on documents/mr053-067, which dates the pavement without
  // claiming the name (§5.4). So the survey is cited below although it does not
  // letter the street: it is the grid that implicitly numbers it.
  "twelfth-street": {
    spellings: [{ forms: ["12th Street"] }],
    namedAfter: "Its ordinal position in the downtown grid — the numbering system was in place by 1849",
    namedAfterLink: null,
    categories: ["number"],
    sources: [
      { title: "L.A. Street Names: 1st Street (on the numbering system)",
        url: "https://lastreetnames.com/street/0001st-street/" },
      { title: "Ord/Hutton survey, “Plan de la Ciudad de Los Angeles” (Aug. 29, 1849)",
        url: "https://tessa2.lapl.org/digital/collection/maps/id/42/" }
    ],
    basis: "intrinsic",
    disputed: false,
    note: null,
    internalNote: "One entity per number across the downtown grid, as with 1st–11th. NB the 1849 survey's numbered streets ran only as far as 8th, so when Twelfth was laid out is not researched — the numbering propagated south later. The Ord survey draws the corridor unlabelled (documents/mr053-067 carries the `unnamed` row, and the sheet is swept for 12th Street), so it is cited here for the numbering rather than for the name: check-model.js will say the sheet does not letter this name, which is correct and intended. Minted 2026-09-04 at Kenny's request, before the 12th Street pass, so the point would not be lost.",
    possiblySameAs: null, aliases: []
  },

  "fourteenth-street": {
    spellings: [{"forms": ["14th Street"]}],
    namedAfter: "Its ordinal position in the downtown grid — the numbering system was in place by 1849",
    namedAfterLink: null,
    categories: ["number"],
    sources: [
      { title: "L.A. Street Names: 1st Street (on the numbering system)",
        url: "https://lastreetnames.com/street/0001st-street/" },
      { title: "Ord/Hutton survey, “Plan de la Ciudad de Los Angeles” (Aug. 29, 1849)",
        url: "https://tessa2.lapl.org/digital/collection/maps/id/42/" }
    ],
    basis: "intrinsic",
    disputed: false,
    note: null,
    internalNote: "Carried over from the legacy streets-data.js (legacy/streets-data-2026-08.js) 2026-09-17 by an instance, at Kenny's direction: the namesake research the old map carried, put in the entity shape. NOT YET ON THE MAP — no document in documents/ letters this name; it binds to its OSM ways at the next generate and draws grey until a sheet or a renaming record reaches it. One entity per number across the downtown grid, as with 1st–12th. When 14th was laid out is not researched; the 1849 survey stopped at 12th (and there was never an official 13th — see `pico`).",
    possiblySameAs: null, aliases: []
  },
  "eighteenth-street": {
    spellings: [{"forms": ["18th Street"]}],
    namedAfter: "Its ordinal position in the downtown grid — the numbering system was in place by 1849",
    namedAfterLink: null,
    categories: ["number"],
    sources: [
      { title: "L.A. Street Names: 1st Street (on the numbering system)",
        url: "https://lastreetnames.com/street/0001st-street/" },
      { title: "Ord/Hutton survey, “Plan de la Ciudad de Los Angeles” (Aug. 29, 1849)",
        url: "https://tessa2.lapl.org/digital/collection/maps/id/42/" }
    ],
    basis: "intrinsic",
    disputed: false,
    note: null,
    internalNote: "Carried over from the legacy streets-data.js (legacy/streets-data-2026-08.js) 2026-09-17 by an instance, at Kenny's direction: the namesake research the old map carried, put in the entity shape. NOT YET ON THE MAP — no document in documents/ letters this name; it binds to its OSM ways at the next generate and draws grey until a sheet or a renaming record reaches it. One entity per number across the downtown grid. When 18th was laid out is not researched. The stretch in coverage is east of the river's bend; its sheets are Boyle Heights work, deferred until after the changeover (legacy/accepted-differences.js).",
    possiblySameAs: null, aliases: []
  },


  // Fifteenth and Sixteenth join the grid from a later sheet. The Miguel
  // Subdivision (documents/mr053-016, Mar. 1893) letters both, and letters each
  // beside a parenthetical former name — "(formerly Laura St)" and "(formerly
  // Pine St)". Those two predecessors are lineages of their own with no entity
  // yet: the ink is in the rows' asWritten until somebody enters the changes
  // (handbook/research-leads.md, 2026-09-06).

  "fifteenth-street": {
    spellings: [{ forms: ["15th Street"] }],
    namedAfter: "Its ordinal position in the downtown grid — the numbering system was in place by 1849",
    namedAfterLink: null,
    categories: ["number"],
    sources: [
      { title: "L.A. Street Names: 1st Street (on the numbering system)",
        url: "https://lastreetnames.com/street/0001st-street/" }
    ],
    basis: "intrinsic",
    disputed: false,
    note: null,
    internalNote: "One entity per number across the downtown grid, as with 1st–12th. The Ord survey is NOT cited here as it is for 10th–12th: its numbered streets ran only as far as 8th and the sheet does not reach this far south, so nothing in the corpus dates the number. The only sheet that letters it is the 1893 Miguel Subdivision, which also records that this had been Laura Street; when the number replaced that name is not researched. Moved out of names-new.js 2026-09-06.",
    possiblySameAs: null, aliases: []
  },

  "sixteenth-street": {
    spellings: [{ forms: ["16th Street"] }],
    namedAfter: "Its ordinal position in the downtown grid — the numbering system was in place by 1849",
    namedAfterLink: null,
    categories: ["number"],
    sources: [
      { title: "L.A. Street Names: 1st Street (on the numbering system)",
        url: "https://lastreetnames.com/street/0001st-street/" }
    ],
    basis: "intrinsic",
    disputed: false,
    note: null,
    internalNote: "One entity per number across the downtown grid, as with 1st–12th. As with 15th, the Ord survey is not cited: it does not reach this ground. The 1893 Miguel Subdivision letters it and records that this had been Pine Street; that predecessor has no entity yet. Moved out of names-new.js 2026-09-06.",
    possiblySameAs: null, aliases: []
  },

  // ---- minted by the Feb. 1874 renaming ordinance -------------------------
  // Both begin as lineages on Feb. 26, 1874: the ordinance names them, and no
  // document has been found lettering either before that. Their namesakes are
  // where the old entities' prose already pointed, and neither is documented —
  // so the claims live as leads in internalNote rather than as assertions.

  "alpine": {
    spellings: [{ forms: ["Alpine Street"] }],
    namedAfter: "Possibly the Sierra country around {{Alpine County}} — the man who petitioned for the renaming had run a lumber company there, though nothing sourced connects him to the choice",
    namedAfterLink: "https://en.wikipedia.org/wiki/Alpine_County,_California",
    categories: ["place"],
    sources: [],
    basis: "inferred",
    rival: true,
    disputed: false,
    note: null,
    internalNote: "Minted 2026-09-04 from documents/ord-1887-08-22, which declares Virgin Street \u201cchanged to Alpine Street\u201d. The lead, carried over from the `virgin` entity's public note and unsourced there: the petitioner was the real-estate agent William P. McIntosh, who had run a Sierra lumber company near Alpine County \u2014 which would make this a transplanted California place name rather than the Alps. The ordinance gives no reason, as ordinances do not. Worth checking Kines and the Aug. 1887 papers before asserting anything." +
      " ★ namedAfter drafted 2026-09-15 to go with the visible `basis` grade: the reading was already in the prose and the grade now says how much it is worth, so withholding it from the field only hid it from the map. Kenny to reword.",
    possiblySameAs: null, aliases: []
  },

  "broadway": {
    spellings: [{ forms: ["Broadway"] }],
    namedAfter: "{{Broadway}} in New York — the obvious borrowing, and nothing here says so",
    namedAfterLink: "https://en.wikipedia.org/wiki/Broadway_(Manhattan)",
    categories: ["borrowed"],
    sources: [],
    basis: "guess",
    disputed: false,
    note: "The name has no \u201cStreet\u201d: the 1890 papers and the street signs both say simply Broadway.",
    internalNote: "Minted 2026-09-04 from documents/lah-1890-02-20, the Herald reporting that the ordinance renaming Fort Street had been signed by Mayor Hazard and taken effect. The petitioner is SOURCED as of 2026-09-04: the council minutes of Feb. 3, 1890 record “126. From Fred L. Alles et al, asking that the name of Fort street be changed to Broadway” (documents/min-1890-02-03). The clerk writes Fred L. Alles, not Fred Lind Alles, and says nothing about his trade. Still unsourced is the other half of the old note — that the name honours New York's Broadway. Neither the petition nor the Herald says so; the Herald names only Mayor Hazard, who signed the ordinance. The same item predicts that Main Street south of Tenth would be renamed Broadway once Broadway was cut through, and that prediction did NOT come true (checked 2026-09-04 against data/streets-geometry.js): Main does not hold its post-7th bearing south of Olympic and ends up about 95 m east of Broadway at Pico, while Broadway was cut through on an alignment of its own, turning gradually west. So Broadway south of downtown was cut through, not inherited from Main, and there is no Main → Broadway renaming to look for (which says nothing about whether Main south of Tenth was renamed to anything else). Corrected 2026-09-21. NB the 1897 committee report separately renames a \u201cBroadway Street\u201d to Canal Street \u2014 not this one, which had been plain \u201cBroadway\u201d for seven years by then." +
      " ★ namedAfter drafted 2026-09-15 to go with the visible `basis` grade: the reading was already in the prose and the grade now says how much it is worth, so withholding it from the field only hid it from the map. Kenny to reword.",
    possiblySameAs: null, aliases: []
  },

  "castelar": {
    spellings: [{ forms: ["Castelar Street"] }],
    namedAfter: "{{Emilio Castelar}} (1832–1899), president of the First Spanish Republic in 1873–74, just before the name was introduced",
    namedAfterLink: "https://en.wikipedia.org/wiki/Emilio_Castelar",
    namedAfterApproved: "{{Emilio Castelar}} (1832–1899), president of the First Spanish Republic in 1873–74, just before the name was introduced",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person","alive","foreign","politician","official"],
    sources: [
      { title: "L.A. Street Names: Hill Street (on Calle del Toro / Castelar / N. Hill)",
        url: "https://lastreetnames.com/street/hill-street/" }
    ],
    basis: "attested",
    sharesWarrantWith: ["bull"],
    disputed: false,
    note: "Castelar had left office a few weeks before the Los Angeles council renamed the street in February 1874 — the First Republic fell that January.",
    internalNote: "Minted 2026-09-04 from documents/ord-1874-02-26, which renames Bull Street to Castelar Street. The namesake is Kines's claim (lastreetnames.com's Hill Street page), carried over from the `bull` entity's note, where it read “apparently”; nothing contemporary has been found saying so. The dates fit the way a topical naming would: Castelar was the Republic's last president and had just fallen, which is exactly when a city council reaches for a name. Not proof.",
    possiblySameAs: null,
    aliases: []
  },

  "yale": {
    spellings: [{ forms: ["Yale Street"] }],
    namedAfter: "{{Yale University}} — the obvious reading of the word, with nothing tying it to this street",
    namedAfterLink: "https://en.wikipedia.org/wiki/Yale_University",
    categories: ["company"],
    basis: "guess",
    disputed: false,
    note: null,
    sources: [
      { title: "L.A. Street Names: Yale Street",
        url: "https://lastreetnames.com/street/yale-street/" }
    ],
    internalNote: "Minted 2026-09-04 from documents/ord-1874-02-26, which renames Wasp Street to Yale Street. Nothing in the corpus says why Yale — the university is the obvious guess and is only a guess; the same ordinance's Pearl and Castelar share no theme to hang it on. Kines's Yale Street page is cited but has not been read for a namesake." +
      " ★ namedAfter drafted 2026-09-15 to go with the visible `basis` grade: the reading was already in the prose and the grade now says how much it is worth, so withholding it from the field only hid it from the map. Kenny to reword.",
    possiblySameAs: null, aliases: []
  },

  "farmer": {
    spellings: [{ forms: ["Farmer Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "Recorded map: “Crownwood” (Witmer’s Subdivision), M.B. 15-166 (surveyed Nov. 1909)",
        url: "https://pw.lacounty.gov/smpm/landrecords/pdf/TR0015-166a.pdf" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on the 1909 Crownwood sheet along ground that is now Emerald Drive. Nothing found says who or what Farmer was.",
    internalNote: "Searched without result (Kines has no page; no web result for a Farmer Street here) — checked 2026-08-31 and again 2026-09-01.",
    possiblySameAs: null, aliases: []
  },

  // ---- the Mott Tract, Mar. 1869 (M.R. 1-489) -----------------------------
  // T. O. Mott's building lots on Bunker Hill, recorded Mar. 2, 1869 — the
  // oldest recorded subdivision in the corpus. Hope, Charity, Olive, Hill and
  // Fort already have entities; these two are the sheet's own.

  "temple": {
    spellings: [{ forms: ["Temple Street"] }],
    namedAfter: "{{Jonathan Temple}} (1796–1866), the Massachusetts trader who reached the pueblo about 1828, opened its first general store and took Mexican citizenship as Juan Temple",
    namedAfterLink: "https://en.wikipedia.org/wiki/Jonathan_Temple",
    namedAfterApproved: "{{Jonathan Temple}} (1796–1866), the Massachusetts trader who reached the pueblo about 1828, opened its first general store and took Mexican citizenship as Juan Temple",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person"],
    sources: [
      { title: "L.A. Street Names: Temple Street (“christened in 1859”)",
        url: "https://lastreetnames.com/street/temple-street/" },
      { title: "Wikipedia: Temple Street (Los Angeles)",
        url: "https://en.wikipedia.org/wiki/Temple_Street_(Los_Angeles)" }
    ],
    basis: "attested",
    disputed: false,
    note: "Christened in 1859, along the one-block lane Temple had laid out himself beside his own downtown property.",
    internalNote: "Kines writes “John Temple” and Wikipedia “Jonathan Temple”; he went by Juan in the pueblo after taking Mexican citizenship. One man. NOT to be confused with his younger half-brother F. P. F. Temple, who is the Temple of Temple City and Temple Avenue — the families' streets are a standing trap. Minted in review from documents/mr001-489, where the 1869 ink reads “Temple Street”; moved out of names-new.js 2026-09-06.",
    possiblySameAs: null,
    aliases: []
  },

  "court-house-street": {
    spellings: [{ forms: ["Court House Street"] }],
    namedAfter: "{{A court house}} — which one, and whether one stood on this ground at all, is what the search could not settle",
    namedAfterLink: "https://en.wikipedia.org/wiki/Courthouse",
    categories: ["descriptive"],
    sources: [
      { title: "Homestead Museum: the Rocha Adobe / City Hall — the county court house on the west side of Spring between 1st and Temple, sold to the city and county in 1853; “the county court house moved out in 1861”",
        url: "https://homesteadmuseum.blog/2025/06/21/through-the-viewfinder-with-the-rocha-adobe-city-hall-los-angeles-april-may-1886/" },
      { title: "Wikipedia: Clocktower Courthouse — the Market House, leased by the county from May 1861 and bought from Jonathan Temple’s heirs about 1869–71",
        url: "https://en.wikipedia.org/wiki/Clocktower_Courthouse" },
      { title: "L.A. Street Names: Mott Street — Stephen Hathaway Mott (1828–1909) “served as deputy county clerk”",
        url: "https://lastreetnames.com/street/mott-street/" }
    ],
    basis: "lexical",
    rival: true,
    refuted: [
      { candidate: "the Rocha Adobe county court house at First and Temple",
        killedBy: "chronology: it ceased to be the court house in 1861, the sheet is 1869",
        kind: "namesake" }
    ],
    disputed: false,
    note: "Lettered on the Mott Tract sheet of March 1869, running the block between First and Temple; the stretch survives as Community Terrace. There had been a court house on that ground: the Rocha Adobe, on the west side of Spring Street between First and Temple, was bought by the city and county in 1853 and served as the county court house until 1861, after which it remained the seat of city government until it was demolished in 1886. By 1869 the courts themselves sat further south, in the Market House on the Temple Block. Nothing found says which building the street was named for, or who chose the name.",
    internalNote: "RESEARCHED 2026-09-13 on Kenny’s question of whether there was a court house in 1869, or plans for one on the Mott tract. The answer is that there was one at First and Temple — but it had stopped being a court house eight years before this sheet. Chronology now established: rented adobes 1850–53; the Rocha Adobe 1853–61, on Spring between 1st and Temple; the Market House / Clocktower on the Temple Block 1861–91, leased from 1861 and bought from Jonathan Temple’s heirs about 1869–71; the red sandstone courthouse on Poundcake Hill from 1891. NO courthouse PROPOSAL for the First/Temple area in the 1860s was found, and nothing connects the Motts to a courthouse project. ★ THE ONE REAL LINK: Stephen Hathaway Mott, who platted this tract, was a DEPUTY COUNTY CLERK — an officer of the court whose office sat in the court house. ⚠ A researching agent proposed that the street was named for its sightline downhill to the civic block, and that Court House Street is today’s Court Street. NOT ADOPTED: our own rows put this alignment on Community Terrace, and `court-street` is a separate entity. The sightline reading is attractive and unsourced. The obvious reading was previously left unconfirmed because the pre-1891 courthouse locations were not established. They are now, and it is still unconfirmed — but for a better reason.",
    possiblySameAs: null, aliases: []
  },

  // ---- the O. W. Childs Tract, July 1885 (M.R. 6-378) ---------------------
  // Ozro W. Childs — nurseryman, hardware merchant, and a founding benefactor
  // of USC — recorded 200 lots between Eleventh and Twelfth on July 11, 1885.
  // Four of the streets he letters between Los Angeles Street and San Pedro are
  // entities of their own, and not one has a documented namesake. Two are
  // plants, which on a nurseryman's own tract is worth noticing and is not
  // evidence. NB Maple Avenue and San Julian Street both run well north of this
  // tract: the sheet is our earliest sighting of those names, not their origin.

  "william-santee": {
    spellings: [{ forms: ["William Street"], disambiguation: "Childs Tract, later Santee Street" }],
    namedAfter: "Probably {{Ozro William Childs}} (1824–1890) himself — the W of “O. W. Childs” is William — or his eldest surviving son, Ozro William Childs Jr. (1865–1933), who was twenty when the tract was recorded",
    namedAfterLink: "https://en.wikipedia.org/wiki/Ozro_W._Childs",
    categories: ["person", "alive", "landowner"],
    sources: [
      { title: "Find a Grave: Ozro William Childs (1824–1890), memorial 8297711 — full name, and the ten children including Ozro William Childs Jr.",
        url: "https://www.findagrave.com/memorial/8297711/ozro-w-childs" }
    ],
    basis: "eponymous",
    rival: true,
    disputed: false,
    note: "A given name, lettered on the O. W. Childs Tract of July 1885 between Los Angeles Street and Maple Avenue; the stretch is now part of Santee Street. The W in Childs’s own name is William — he was Ozro William Childs — and his eldest surviving son carried the same name.",
    internalNote: "⚠ SPLIT 2026-09-18 (Kenny): this id was `william` and also carried two sightings of a DIFFERENT William Street on modern Bixel Street (mr009-095, mr005-566), in lot 1 of block 37, Hancock's survey — renamed Farragut by Ord. 48 in 1889. Those rows now point at `william-farragut`. This entity is the Childs-tract William only (12017, mr006-378), renamed Santee by Ord. 207 in Jan. 1886. A THIRD William, in the Los Angeles Improvement Co.'s subdivision (lot 2 of block 38), went to Goss by the same Ord. 207 and has no entity. ★ ANSWERED 2026-09-13, on Kenny’s hunch that the W might stand for William. It does: four sources give “Ozro William Childs”, and the strongest is a 1954 Historical Society of Southern California Quarterly article of that title written by his own daughter, Hortense Childs Reynolds. The earlier pass had found only his wife Emeline Huber and a brother Marcus and concluded no William existed in the family; that was wrong because it never checked what the initial stood for. A good lesson: expand the initials before concluding a name is absent. STILL HEDGED — there are now two Williams in frame (Childs himself, and Ozro William Childs Jr., aged twenty in 1885) and NO document says the street honours either, so `unknown` stays. A subdivider lettering his own middle name is ordinary practice, and the family was actively naming streets then (Childs Avenue, 1887, now Griffith Park Boulevard). Kines has no William Street page (checked 2026-09-06).",
    possiblySameAs: null, aliases: []
  },

  "william-farragut": {
    spellings: [{ forms: ["William Street"], disambiguation: "Hancock's block 37, later Farragut Street, now Bixel Street" }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "none",
    disputed: false,
    note: "Lettered in 1888 and 1889 on two subdivisions of lot 1, block 37 of Hancock's survey (documents/mr009-095, documents/mr005-566), between Seventh and Ingraham streets on what is now Bixel Street. Ordinance No. 48 of May 1889 changed it to Farragut Street.",
    internalNote: "Split out of `william` 2026-09-18 (Kenny). ⚠ NOT the Childs-tract William (`william-santee`), which is on Santee Street and whose namesake research (Ozro William Childs) does not transfer — nothing connects Childs to block 37. Also not the L.A. Improvement Co.'s William of Ord. 207 (lot 2, block 38 → Goss). mr009-095 is titled “…Lying South of Orange Street and Westerly from William Street”; mr005-566 was recorded May 9, 1889, the day before Ord. 48 was published, which is why it still letters William. Namesake unresearched.",
    possiblySameAs: null, aliases: []
  },

  "maple-dtla": {
    spellings: [{ forms: ["Maple Avenue"] }],
    namedAfter: "{{The maple}} — a tree name one block from Myrtle on O. W. Childs's 1885 tract, and Childs was the city's leading nurseryman",
    namedAfterLink: "https://en.wikipedia.org/wiki/Maple",
    categories: ["tree"],
    sources: [],
    basis: "inferred",
    sharesWarrantWith: ["myrtle"],
    disputed: false,
    note: "A tree name, undocumented. The earliest sheet here that letters it is the O. W. Childs Tract of July 1885, at Eleventh and Twelfth; the corridor further north was NOT Maple in 1876, when the Moreno Vineyard sheet letters it Regent Street between 5th and 6th. So the name spread along this corridor at some undated point, and where it started is an open question rather than a settled one.",
    internalNote: "Not covered by Kines: no page for a Los Angeles Maple Avenue, and it is absent from his DTLA list (checked 2026-09-06). Wikipedia's Los Angeles County place-name etymology page has no entry either. LEAD: the 1888 Widow Botiller resubdivision (documents/mr029-026) letters the adjoining land “Maple Ave Tract” — a tract named after the street, so its own sheet may date the name. Moved out of names-new.js 2026-09-06." +
      " ★ namedAfter drafted 2026-09-15 to go with the visible `basis` grade: the reading was already in the prose and the grade now says how much it is worth, so withholding it from the field only hid it from the map. Kenny to reword.",
    possiblySameAs: null, aliases: []
  },

  "myrtle": {
    spellings: [{ forms: ["Myrtle Avenue"] }],
    namedAfter: "{{The myrtle}} — a plant name one block from Maple on O. W. Childs's 1885 tract, and Childs was the city's leading nurseryman",
    namedAfterLink: "https://en.wikipedia.org/wiki/Myrtus",
    categories: ["plant"],
    sources: [],
    basis: "inferred",
    sharesWarrantWith: ["maple-dtla"],
    disputed: false,
    note: "A plant name, and the company it keeps is the whole of the argument: the O. W. Childs Tract lays Myrtle one block from Maple, and Childs was the city's leading nurseryman. Nothing documents it. This one ran along modern Wall Street.",
    internalNote: "Kines's Myrtle Avenue page is Monrovia's — laid out 1886 and named both for the plant and for Myrtle Mignonette Monroe, the founder's daughter — and is a different street: do not carry that namesake across (checked 2026-09-06). Not covered for Los Angeles. A second sighting since: the Moran Tract of Apr. 1887 (documents/mr016-027) letters Myrtle Avenue too, so the name was still in use two years after the Childs sheet. Moved out of names-new.js 2026-09-06." +
      " ★ namedAfter drafted 2026-09-15 to go with the visible `basis` grade: the reading was already in the prose and the grade now says how much it is worth, so withholding it from the field only hid it from the map. Kenny to reword.",
    possiblySameAs: null, aliases: []
  },

  "san-julian-st": {
    spellings: [{ forms: ["San Julian Street"] }],
    namedAfter: "Possibly {{St. Julian the Hospitaller}}, patron of travellers and innkeepers — J. Michael Walker's reading in a 2009 survey of the county's saint-named streets, not a documented namesake",
    namedAfterLink: "https://en.wikipedia.org/wiki/Julian_the_Hospitaller",
    categories: ["person"],
    sources: [
      { title: "J. Michael Walker, “Street Saints: Los Angeles Is Full of Them,” U.S. Catholic (Sept. 2009)",
        url: "https://uscatholic.org/articles/200909/street-saints-los-angeles-is-full-of-them/" }
    ],
    basis: "guess",
    disputed: false,
    note: "One of the saints' names in the streets east of Main, with San Pedro two blocks over. Who or what it was named for is not documented. The Moran Tract of April 1887 shows the corridor with a seam in it: San Julian Street south of Ninth, Earl Street north of it, both lettered on the same sheet.",
    internalNote: "Kines has no page (checked 2026-09-06). A 2009 U.S. Catholic survey of the county's saint-named streets dates San Julian to the 1880s and observes that such names were generally chosen by developers with little interest in their origins — context, not an identification. Rancho San Julián, in Santa Barbara County, is a different place and no connection to it is documented. Our earliest sheet, the O. W. Childs Tract (1885), letters only the Eleventh–Twelfth block, and the street runs far north of it. Moved out of names-new.js 2026-09-06. GRADED `guess` 2026-09-18 (Kenny): Walker names the Hospitaller; several saints are called Julian and nothing ties any of them to this street, so the choice is his. The legacy map carried the same hedge.",
    possiblySameAs: null, aliases: []
  },

  // ---- the Widow Botiller Tract resubdivision, Mar. 1888 (M.R. 29-26) ------
  // The sheet subdivides the estate of Juana María Reyes de Botiller, surveyed
  // in March 1888 by J. O. Bernal at the request of Felipe Botiller, Tadeo
  // Botiller and Vicenta B. de Ybarrondo, and letters the adjoining land
  // “Dionicio Botiller”. Three of its street names are entities of their own.

  "botiller-street": {
    spellings: [{ forms: ["Botiller Street"] }],
    namedAfter: "The Botiller family, whose ground it crossed: the sheet subdivides the estate of Juana María Reyes de Botiller, distributed to Tadeo Felipe Botiller and Vicenta B. de Ybarrondo by a decree entered Feb. 27, 1888",
    namedAfterLink: null,
    categories: ["person", "landowner"],
    sources: [
      { title: "Wikipedia: Dionisio Botiller (1842–1915), councilman and city auditor, whose land adjoins this tract on the sheet",
        url: "https://en.wikipedia.org/wiki/Dionisio_Botiller" }
    ],
    basis: "eponymous",
    disputed: false,
    note: "The street ran through the family's own ground, and the sheet letters the land next to it for Dionisio Botiller. It is now part of Santee Street.",
    internalNote: "Identified from the sheet's own dedication (documents/mr029-026), which names the estate, the 1873 partition, the referee Cristóbal Aguilar and the three parties who asked for the survey. No single Botiller is singled out, so the entity names the family rather than a person: Dionisio is cited because the sheet letters his adjoining land, NOT because the street is his. Kines has no Botiller Street page (checked 2026-09-06). NB Kines dates Santee Street's naming to 1886, two years before this sheet letters Botiller Street on ground that is Santee today — so the two names ran in parallel on different stretches and Santee absorbed this one at some later, unresearched date. Moved out of names-new.js 2026-09-06.",
    possiblySameAs: null, aliases: []
  },

  "ida-street": {
    spellings: [{ forms: ["Ida Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "extensive",
    disputed: false,
    note: "A given name on the Widow Botiller Tract resubdivision of March 1888 — presumably someone in the family, though the sheet does not say so. It is now Cecelia Street.",
    internalNote: "The dedication names Juana María Reyes de Botiller, Felipe and Tadeo Botiller, Vicenta B. de Ybarrondo and the adjoining owner Dionisio Botiller; no Ida. Kines's Cecelia Street page is the Cudahy/Bell Gardens street named for Cecelia Cudahy Casserly and has nothing to do with this ground (checked 2026-09-06). Moved out of names-new.js 2026-09-06.",
    possiblySameAs: null,
    aliases: []
  },

  "wall-street": {
    spellings: [{ forms: ["Wall Street"] }],
    namedAfter: "{{Wall Street}} in New York — the pairing with Regent Street on the one 1876 sheet that first letters both is the whole of the argument",
    namedAfterLink: "https://en.wikipedia.org/wiki/Wall_Street",
    categories: ["borrowed"],
    sources: [],
    basis: "inferred",
    sharesWarrantWith: ["regent-street"],
    disputed: false,
    note: "Nothing found says what it was named for. New York’s financial street is the obvious guess, and what supports it is the company it keeps: the Moreno Vineyard Tract sheet of March 1876 letters Wall Street and Regent Street two blocks apart on one new commercial subdivision beside the railroad depot — New York’s and London’s most famous trading addresses named together. As a pair they read as deliberate; singly neither can be shown. The name later spread north, taking Myrtle Avenue on Nov. 13, 1893 by Ordinance No. 1915.",
    internalNote: "Kines does not cover it: no page, and it is absent from his alphabetical W list between Walgrove Avenue and Wallace Avenue (checked 2026-09-06). A search for a Los Angeles-specific origin returned only New York. ★ THE PAIRING ARGUMENT MADE EXPLICIT 2026-09-13 at Kenny’s request — see `regent-street`, which holds the fuller statement. The load-bearing fact is that documents/mr003-166 (Moreno Vineyard Tract, March 1876) is the earliest sighting in this corpus for BOTH names, so they enter the record together. Keep the two entities in step: an argument that weakens one weakens the other." +
      " ★ namedAfter drafted 2026-09-15 to go with the visible `basis` grade: the reading was already in the prose and the grade now says how much it is worth, so withholding it from the field only hid it from the map. Kenny to reword.",
    possiblySameAs: null, aliases: []
  },

  // ---- the Clark and Bryan Tract, Nov. 1893 (M.R. 53-65) ------------------

  "clark-ave": {
    spellings: [{ forms: ["Clark Avenue"] }],
    namedAfter: "Wesley Clark, senior partner in the Los Angeles real-estate firm of Clark & Bryan, who owned this tract with Elden P. Bryan",
    namedAfterLink: null,
    categories: ["person", "alive", "landowner"],
    sources: [
      { title: "Homestead Museum: “No Place Like Home: The Elden P. Bryan Residence” (on the firm of Clark & Bryan)",
        url: "https://homesteadmuseum.blog/2016/12/06/no-place-like-home-the-elden-p-bryan-residence-los-angeles-ca-1907/" }
    ],
    basis: "eponymous",
    disputed: false,
    note: "Clark and Bryan signed the map as owners on Nov. 14, 1893, giving their addresses as 127 West 3rd Street and 202 South Spring Street; the avenue ran through their own subdivision. It is now part of Crocker Street.",
    internalNote: "Identified from the sheet itself (documents/mr053-065), which letters both owners' names and street addresses beside the title and carries their notarised acknowledgment of ownership. The partnership is corroborated by the Homestead Museum's post on Bryan's house, which names Wesley Clark as his partner in Clark & Bryan and dates Bryan's arrival in Los Angeles to the end of 1886. Wesley Clark's own dates were NOT found — no Wikipedia article, no Kines page, nothing in the sources checked 2026-09-06 — so the entity claims the man and not his lifespan. The guess recorded when this was minted (“likely the owner of the tract”) turns out to be right. Moved out of names-new.js 2026-09-06.",
    possiblySameAs: null,
    aliases: []
  },

  // ---- the Moreno Vineyard Tract, recorded Mar. 1876 (M.R. 3-166) ---------
  // “Building Lots near L.A. & I. R.R. Depot on San Pedro Street known as the
  // Moreno Vineyard Tract” — lots sold on their nearness to the Los Angeles and
  // Independence Railroad's depot at San Pedro and Wolfskill (4th), which
  // opened Dec. 1, 1875. Recorded Mar. 1, 1876 at the request of J. S.
  // Cranford. Its two named streets are Regent and Wall, two blocks apart.

  "regent-street": {
    spellings: [{ forms: ["Regent Street"] }],
    namedAfter: "Likely {{Regent Street}} in London — the Moreno Vineyard Tract in 1876 pairs Regent Street with Wall Street next door, London’s and New York’s most famous commercial streets named together on one page.",
    namedAfterLink: "https://en.wikipedia.org/wiki/Regent_Street",
    namedAfterApproved: "Likely {{Regent Street}} in London — the Moreno Vineyard Tract in 1876 pairs Regent Street with Wall Street next door, London’s and New York’s most famous commercial streets named together on one page.",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["borrowed"],
    sources: [],
    basis: "inferred",
    sharesWarrantWith: ["wall-street"],
    disputed: false,
    note: "Lettered between Los Angeles Street and Wall Street on the Moreno Vineyard Tract — the building lots laid out beside the new railroad depot and recorded in March 1876. The corridor is Maple Avenue today, between 5th and 6th.",
    noteApproved: "Lettered between Los Angeles Street and Wall Street on the Moreno Vineyard Tract — the building lots laid out beside the new railroad depot and recorded in March 1876. The corridor is Maple Avenue today, between 5th and 6th.",
    noteApprovedOn: "2026-09-17",
    internalNote: "Kines does not cover it: no page, and it is absent from his alphabetical R list, which runs Reese → Reeves → Reevesbury → Reklaw with no Regent (checked 2026-09-06). ★ THE PAIRING ARGUMENT MADE EXPLICIT 2026-09-13 at Kenny’s request, and it turns on a fact worth stating plainly: documents/mr003-166, the Moreno Vineyard Tract of March 1876, is the FIRST source in this corpus for both names — twelve years earlier than the Botiller resubdivision that had been `wall-street`’s earliest sighting. Two streets, one sheet, one moment of naming. That is why the London/New York reading is worth recording even though namedAfter stays null on both: the evidence is the pair, not either name. It also cuts the other way — if either is ever shown NOT to be the foreign borrowing, the argument for the other weakens with it. Keep the two entities in step. ★ namedAfter drafted 2026-09-15 to go with the visible `basis` grade: the reading was already in the prose and the grade now says how much it is worth, so withholding it from the field only hid it from the map. Kenny to reword.",
    possiblySameAs: null,
    aliases: []
  },

  // ---- the Moran Tract, Apr. 1887 (M.R. 16-27) ----------------------------
  // “Subdivided at the request of Mr J. P. Moran by Fred Eaton C.E. in April
  // 1887”, recorded Apr. 22 at the request of John P. Moran. The surveyor is
  // the Fred Eaton (1856–1934) who became mayor in 1898 and assembled the Owens
  // Valley water rights behind the aqueduct. The sheet is also where the San
  // Julian corridor shows a seam: Earl Street north of Ninth, San Julian Street
  // south of it, both lettered on the same page.

  "earl-st": {
    spellings: [{ forms: ["Earl Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "extensive",
    disputed: false,
    note: "Lettered on four sheets between 1884 and 1887 — the Rowan, Goldsworthy 8th Street, Beck and Moran tracts — along the corridor that is San Julian Street today. The Moran sheet letters Earl north of Ninth Street and San Julian south of it, so for a while the corridor carried both names at once. No Earl is documented.",
    internalNote: "Kines does not cover it: no page, and it is absent from his alphabetical E list, which runs Earhart Avenue → Earlham Drive with no Earl (checked 2026-09-06). The tract was subdivided for J. P. Moran, and a John P. Moran (1857–1916) sat on the Common Council from 1879 and was its president 1881–83 — the right name in the right city at the right time, but a name match and nothing more, so it is not claimed here and would not identify the street even if it held. Whether Earl was a Moran relation, an owner further north, or neither is unknown. Moved out of names-new.js 2026-09-06.",
    possiblySameAs: null, aliases: []
  },

  // ---- the Orchard Tract, Aug. 1882 (M.R. 5-5) ----------------------------
  // “Comprising what was formerly known as the ‘Chapman Tract’, ‘Hunter Tract’
  // and ‘Damisch Tract’ as subdivided for G. W. Morgan, A. H. Judson, and H. W.
  // Mills, July 1882, by H. J. Stevenson, Surveyor” — recorded at the request
  // of Morgan & Judson on Aug. 2, 1882. Of its two street names one is an
  // owner's and the other is not accounted for by anything on the sheet.

  "morgan-lane": {
    spellings: [{ forms: ["Morgan Lane"] }],
    namedAfter: "George W. Morgan, one of the three men the tract was subdivided for and, with A. H. Judson, one of the two at whose request it was recorded",
    namedAfterLink: null,
    categories: ["person", "alive", "landowner"],
    sources: [
      { title: "Wikipedia: Highland Park, Los Angeles (George Morgan and Albert Judson created the Highland Park tract in 1886)",
        url: "https://en.wikipedia.org/wiki/Highland_Park,_Los_Angeles" }
    ],
    basis: "eponymous",
    sharesWarrantWith: ["clark-ave"],
    disputed: false,
    note: "The lane ran through its owners' own subdivision: the sheet says the tract was subdivided for G. W. Morgan, A. H. Judson and H. W. Mills in July 1882, and it was recorded at the request of Morgan & Judson. It did not stay a lane long — in October 1883 the city agreed to accept it as a public street, widen it to sixty feet and rename it Mayo Street. The corridor is 3rd Street today.",
    internalNote: "Identified from the sheet itself (documents/mr005-005), whose title block names the three owners and whose recorder's note reads “Recorded at request of Morgan & Judson Aug 2. 1882” — the same evidence that identifies Clark Avenue. Kines has no Morgan Lane page. A George Morgan and an Albert Judson created the Highland Park tract four years later, in 1886, and the surnames, initials, partnership and period all fit this pair — Wikipedia is cited for that, but identifying the two Morgans with each other is an inference this project has not proved, and the street is claimed for the man on THIS sheet either way. His dates were not found: no biography, no Kines page (the Wikipedia “George W. Morgan” is an Ohio Civil War general, a different man — do not link him). Moved out of names-new.js 2026-09-06. SEQUEL FOUND THE SAME DAY: documents/lah-1883-10-21 has the Council ordering an ordinance drafted to rename the lane Mayo Street on acceptance. That is an instruction to draft, so `mayo` is what was ORDERED and not yet known to have been enacted — no entity minted for it, and the corridor's chain reads Morgan Lane (1882) → Mayo Street (ordered 1883) → … → 3rd Street with the middle step unconfirmed.",
    possiblySameAs: null,
    aliases: []
  },

  "boyd-street": {
    spellings: [{ forms: ["Boyd Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "extensive",
    disputed: false,
    note: "Lettered on the Orchard Tract of July 1882 between Wall Street and San Pedro Street, and still Boyd Street today. No Boyd is documented: the sheet names its three owners, its surveyor and the three earlier tracts it absorbed, and there is no Boyd among them.",
    internalNote: "Kines does not cover it: no page, and it is absent from his alphabetical B list, which runs Bouton → Boyar → Boyce → Boyle → Boylston with no Boyd (checked 2026-09-06). A web search turns up only the 2020 Boyd Street fire. The sheet's other proper names are the owners G. W. Morgan, A. H. Judson and H. W. Mills, the surveyor H. J. Stevenson, the absorbed Chapman, Hunter and Damisch tracts, and the adjoining-owner lines Thom, Baker, Starr and Gohenix — Boyd is none of them, so whoever he was, he was not on this page. ⚠ RESTORED BY HAND 2026-09-06: this entity and morgan-lane were minted in review at 18:30 and an assistant overwrote names-new.js three minutes later, before either had been read; both were rebuilt from the document's rows in the tool's own minting format. If either carried a display form or a note that was typed by hand at minting, it was lost there and wants a second look. Moved into names.js the same day.",
    possiblySameAs: null, aliases: []
  },

  // ---- minted by Ordinance No. 1613, Apr. 3, 1893 --------------------------
  // A merger, not a renaming: "said streets shall hereafter be known as one
  // street, the name of which shall be Scott avenue" (documents/ord-1613). Two
  // lineages end and one begins, on ground north of the project's OSM extract,
  // so none of the three is on any sheet in the corpus and nothing here draws.

  "scott-avenue": {
    spellings: [{ forms: ["Scott Avenue"] }],
    namedAfter: "Parmer Milton “P. M.” Scott (1822–1900) and Elizabeth Morton Scott (1840–1913), real-estate investors who lived on the street",
    namedAfterLink: null,
    namedAfterApproved: "Parmer Milton “P. M.” Scott (1822–1900) and Elizabeth Morton Scott (1840–1913), real-estate investors who lived on the street",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person"],
    sources: [
      { title: "L.A. Street Names: Scott Avenue (“originally two streets called Wyoming Avenue and Cooper Street; it adopted the Scotts’ name in 1893”)",
        url: "https://lastreetnames.com/street/scott-avenue/" }
    ],
    basis: "attested",
    disputed: false,
    note: "Two streets until April 1893: Ordinance No. 1613 (New Series) abolished the names Wyoming Avenue and Cooper Street and made them one street under this one. The Scotts lived on it.",
    internalNote: "Minted 2026-09-06 from documents/ord-1613. The namesake is Kines's and is not otherwise corroborated; what this project adds is the instrument behind the date he gives — number, adoption day (Apr. 3, 1893), mayor's approval (Apr. 6) and publication (Apr. 9). The street is in Echo Park and Silver Lake, north of the OSM extract, so it has no geometry here and the change rows land on no ground.",
    possiblySameAs: null,
    aliases: []
  },

  "wyoming-avenue": {
    spellings: [{ forms: ["Wyoming Avenue"] }],
    namedAfter: "{{The state of Wyoming}} — or Pennsylvania's Wyoming Valley, which named Burbank's street of this name; nothing settles which",
    namedAfterLink: "https://en.wikipedia.org/wiki/Wyoming",
    categories: ["state"],
    sources: [],
    basis: "guess",
    rival: true,
    refuted: [
      { candidate: "Kines's Wyoming Avenue namesake, carried across",
        killedBy: "wrong street: his Wyoming Avenue is Burbank's, platted 1925 and named by Wilkes-Barre developers for Pennsylvania's Wyoming Valley — which leaves the Valley open as an independent reading for this street, but not as an inherited one",
        kind: "identity" }
    ],
    disputed: false,
    note: "Abolished by Ordinance No. 1613 (New Series) on April 3, 1893, when it and Cooper Street were made one street called Scott Avenue.",
    internalNote: "Minted 2026-09-06 from documents/ord-1613, which is the only thing in the corpus that mentions it: no sheet letters it and its extent is unknown. Kines's Wyoming Avenue page is Burbank's — a 1925 street named for Pennsylvania's Wyoming Valley by developers from Wilkes-Barre — and is a different street; do not carry that namesake across (checked 2026-09-06)." +
      " ★ namedAfter drafted 2026-09-15 to go with the visible `basis` grade: the reading was already in the prose and the grade now says how much it is worth, so withholding it from the field only hid it from the map. Kenny to reword.",
    possiblySameAs: null, aliases: []
  },

  "cooper-street": {
    spellings: [{ forms: ["Cooper Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Abolished by Ordinance No. 1613 (New Series) on April 3, 1893, when it and Wyoming Avenue were made one street called Scott Avenue.",
    internalNote: "Minted 2026-09-06 from documents/ord-1613, the only thing in the corpus that mentions it; no sheet letters it and its extent is unknown. Kines has no page (checked 2026-09-06).",
    possiblySameAs: null, aliases: []
  },

  // ---- the Whisler Subdivision, Dec. 1886 (M.R. 12-64) --------------------

  "whisler-st": {
    spellings: [{ forms: ["Whisler Street"] }],
    namedAfter: "Mrs. Lourena Whisler, the owner at whose request the subdivision was made and recorded",
    namedAfterLink: null,
    categories: ["person", "alive", "landowner"],
    sources: [],
    basis: "eponymous",
    disputed: false,
    note: "The sheet is “subdivided at request of Mrs. Lourena Whisler, Nov. 25th 1886” and was recorded three weeks later at her request; the street runs through her own ground. It is part of San Julian Street today.",
    internalNote: "Identified from the sheet itself (documents/mr012-064), whose title block and recorder's note both name her — the same evidence that identifies Clark Avenue and Morgan Lane, and the first of the three where the owner is a woman. Her dates and her husband's name were not looked for. Kines has no Whisler Street page (checked 2026-09-06). The surveyor is John Goldsworthy, County Surveyor-elect, who also surveyed the Goldsworthy 8th St. Tract (documents/mr011-008) and whose name is on the land adjoining the Widow Botiller tract — a recurring figure in this corner of the corpus. Moved out of names-new.js 2026-09-06.",
    possiblySameAs: null,
    aliases: []
  },

  // ---- extended over Tulip Street by Ordinance No. 3829, Aug. 1896 ---------

  "santa-fe-ave": {
    spellings: [{ forms: ["Santa Fe Avenue"] }],
    namedAfter: "The {{Atchison, Topeka and Santa Fe Railway}}, whose passenger depot opened by the street's junction with 1st Street in May 1887",
    namedAfterLink: "https://en.wikipedia.org/wiki/Atchison,_Topeka_and_Santa_Fe_Railway",
    namedAfterApproved: "The {{Atchison, Topeka and Santa Fe Railway}}, whose passenger depot opened by the street's junction with 1st Street in May 1887",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["company"],
    sources: [
      { title: "L.A. Street Names: Santa Fe Avenue (“Named for the Atchison, Topeka & Santa Fe Railway”; May 1887, at the depot by 1st Street)",
        url: "https://lastreetnames.com/street/santa-fe-avenue/" }
    ],
    basis: "attested",
    disputed: false,
    note: "Named for the railway in May 1887, when its passenger depot opened near 1st Street. The name spread south later: on Aug. 31, 1896 Ordinance No. 3829 changed Tulip Street, from Willow to Seventh, to Santa Fe Avenue (documents/lah-1896-09-03).",
    internalNote: "Minted 2026-09-06 to be the `to` of the Tulip change row. The 1887 naming is Kines's and is not otherwise sourced here; what this project has is the 1896 extension, in print. `categories: [\"company\"]` is a NEW category value in this file — no entity here had been named after a business before — and is Kenny's to rename if he would rather fold it into something existing.",
    possiblySameAs: null,
    aliases: []
  },

  // ---- renamed by Ordinance No. 3829, Aug. 1896 ---------------------------

  "cincinnati": {
    spellings: [{ forms: ["Cincinnati Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "none",
    disputed: false,
    note: "Renamed Jessie Street on Aug. 31, 1896 by Ordinance No. 3829, along the block between Mateo and Mesquit streets. The ordinance places it “in the Wingerter tract”, which is the only thing said about it anywhere in this corpus.",
    internalNote: "Minted 2026-09-06 from documents/lah-1896-09-03. No sheet here letters it and no Wingerter tract is in the corpus; the ordinance's own extent is what places it. Kines has no Cincinnati Street page (not checked as of minting — the name is a US city and the search would need care). Whether it was named for the city, for somebody, or for a tract feature is unknown.",
    possiblySameAs: null, aliases: []
  },

  "jesse": {
    spellings: [{ forms: ["Jesse Street", "Jessie Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "none",
    disputed: false,
    note: "Arrived on Aug. 31, 1896, when Ordinance No. 3829 changed Cincinnati Street, between Mateo and Mesquit, to this name. The ordinance spells it “Jessie”; the modern street is Jesse.",
    internalNote: "Minted 2026-09-06 from documents/lah-1896-09-03 as the `to` of that change. Both spellings sit in one period rather than two: the 1896 ink and the modern sign are the same name and nothing dates the loss of the i. A given name with no person attached — the obvious guess is somebody's daughter or wife, and nothing supports it.",
    possiblySameAs: null, aliases: []
  },

  // ========================================================================
  // Batch of 2026-09-13 — 34 names minted by the map tool's review mode,
  // researched and moved out of names-new.js. Kines coverage is thin here:
  // of the 34, lastreetnames.com covers 7. Every "NOT COVERED BY KINES" below
  // was checked against the site's own ?s= search endpoint on 2026-09-13, so
  // nobody needs to check twice.
  // ========================================================================

  // ---- the Requena Subdivision, 1876 (documents/mr003-146) ----------------

  "requena-street": {
    spellings: [{ forms: ["Requena Street"] }],
    namedAfter: "{{Manuel Requena}} (c. 1802–1876), Campeche-born merchant who settled in Los Angeles in 1834, alcalde under Mexican rule 1844–45, county supervisor, long-serving councilman and briefly acting mayor in 1856, whose own property the street ran through",
    namedAfterLink: "https://en.wikipedia.org/wiki/Manuel_Requena",
    categories: ["person", "alive", "landowner"],
    sources: [
      { title: "Los Angeles Revisited: “Beneath Parker Center” (Requena Street, its earlier name Libertad, and its 1904 change to Market Street)",
        url: "https://losangelesrevisited.blogspot.com/2016/06/beneath-parker-center-paris-inn-cafe.html" },
      { title: "LMU Digital Collections: “Subdivision of the property of Don Manuel Requena, February 1875”",
        url: "https://digitalcollections.lmu.edu/Documents/Detail/subdivision-of-the-property-of-don-manuel-requena-february-1875/11282" },
      { title: "J. M. Guinn, “The Passing of Our Historic Street Names” (1912–13) — “Calle Libertad became Requena street in honor of Manuel Requena, a municipal statesman of the old regime… He was a large landowner on the line of the street and a most estimable gentleman.”",
        url: "https://www.jstor.org/stable/41168896" }
    ],
    basis: "eponymous",
    disputed: false,
    note: "The street bounded Requena's own subdivision, and it is still alive in Sept. 1896, when a fire-district boundary is described as running to it (documents/min-1896-09-14). It was changed to Market Street on a July 1904 petition from North Main Street merchants, and the ground is now under Temple Street and the Civic Center. Los Angeles Revisited records that the original length of the street had earlier been called Libertad.",
    internalNote: "Moved from names-new.js 2026-09-13. NOT COVERED BY KINES. ✔ THE NAMESAKE IS NOW STATED, NOT INFERRED (2026-09-17): documents/guinn-1912 has “Calle Libertad became Requena street in honor of Manuel Requena… He was a large landowner on the line of the street”, which is exactly the claim this entry had been unable to source, from a historian writing within forty years of the naming and describing Requena's offices as this entity does. The “Almost certainly” hedge has been dropped. Guinn also confirms Libertad as the original name. ⚠ THE EARLIER POSITION, kept because it shows what changed: neither previously cited source said the street was named FOR Requena — Los Angeles Revisited only places his property on it (“Requena Street was also where the zanja madre … flowed, making Manuel Requena’s property a prime location”), and the LMU sheet only titles the subdivision as his. The inference — his own subdivision, his own boundary street, his name — is about as safe as an inference gets, hence “Almost certainly”, but `unknown` stays in the categories until something says it outright. Two things to reconcile: the LMU sheet of this subdivision is dated February 1875 and ours (documents/mr003-146) is 1876, so they may be different filings of the same ground; and the 1904 Requena → Market change is from Los Angeles Revisited, not from an instrument — it belongs in WANTED as a renaming to trace. `alive` because the subdivision is his own property, platted in his lifetime.",
    possiblySameAs: null, aliases: []
  },

  "commercial-street": {
    spellings: [{ forms: ["Commercial Street"] }],
    namedAfter: "The businesses it was laid out for",
    namedAfterLink: null,
    namedAfterApproved: "The businesses it was laid out for",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["descriptive"],
    sources: [
      { title: "L.A. Street Names: Commercial Street (“so called because it was set up for businesses”; in print in the Los Angeles Star, June 19, 1852)",
        url: "https://lastreetnames.com/street/commercial-street/" }
    ],
    basis: "attested",
    disputed: false,
    note: "One of the oldest named streets in Los Angeles — in print by June 19, 1852, and on Kines's reading older in practice than Flower or Hope, which were drawn in 1849 but stayed paper streets for years. Nearly the whole corridor was erased in the twentieth century by Civic Center expansion and the Hollywood Freeway.",
    internalNote: "Moved from names-new.js 2026-09-13. Our sighting is the 1876 Requena Subdivision (documents/mr003-146-p2), twenty-four years after the Star advertisement, so this project's ink is not the naming event.",
    possiblySameAs: null,
    aliases: []
  },

  "wilmington-street": {
    spellings: [{ forms: ["Wilmington Street"] }],
    namedAfter: "{{Wilmington}}, the harbour town — the 1868 sheet letters it beside San Pedro Street, two adjacent harbour towns as two adjacent streets",
    namedAfterLink: "https://en.wikipedia.org/wiki/Wilmington,_Los_Angeles",
    categories: ["place"],
    sources: [],
    basis: "inferred",
    sharesWarrantWith: ["san-pedro"],
    disputed: false,
    note: "A lost downtown street, lettered on the Garden of J. Murat in 1868 (documents/mr010-008) and on the Requena Subdivision in 1876 (documents/mr003-146), and still alive in Sept. 1896, when a fire-district boundary runs along its centre line between First and Requena Streets (documents/min-1896-09-14). Its ground is today Judge John Aiso Street.",
    internalNote: "Moved from names-new.js 2026-09-13. NOT COVERED BY KINES as a downtown street. ★★ KENNY’S OBSERVATION, 2026-09-13, and the sheets bear it out: WILMINGTON AND SAN PEDRO ARE ADJACENT HARBOUR TOWNS, AND THESE WERE ADJACENT PARALLEL STREETS. The Garden of J. Murat sheet of 1868 (documents/mr010-008) letters BOTH — San Pedro Street on the line that is now Astronaut Ellison S. Onizuka Street, and Wilmington Street one block over on the line that is now Judge John Aiso Street. `san-pedro` is securely named for the port town it ran toward, so a companion street named for the town next door, on the same sheet, is the destination principle applied twice. That is a much better argument than the chain previously rejected here (Banning named Wilmington for his Delaware birthplace, therefore the street is named for the town), because it does not depend on Banning at all — but it is still an argument from company rather than a statement, so namedAfter stays null. It also disposes of the annexation objection: naming a street for a neighbouring town in 1868 needs no annexation, and Wilmington was founded in 1863. ⚠ AND THE SAN PEDRO NAME MOVED. The 1868 sheet’s San Pedro Street is today Onizuka; what became NORTH San Pedro Street, and then Judge John Aiso Street, is the WILMINGTON line. So San Pedro appears to have absorbed Wilmington rather than merely neighboured it, and when is undocumented anywhere found. Los Angeles Revisited describes the Aiso renaming as having replaced San Pedro Street and does not mention Wilmington at all. (Kines dates San Pedro → Judge John Aiso to 1997, Wikipedia to 1999.)" +
      " ★ namedAfter drafted 2026-09-15 to go with the visible `basis` grade: the reading was already in the prose and the grade now says how much it is worth, so withholding it from the field only hid it from the map. Kenny to reword.",
    possiblySameAs: null, aliases: []
  },

  // ---- Bunker Hill and City West ------------------------------------------

  "beaudry-st": {
    spellings: [{ forms: ["Beaudry Street"], disambiguation: "later Fremont Avenue" }],
    namedAfter: "{{Prudent Beaudry}} (c. 1819–1893), Montreal-born merchant turned hillside subdivider who developed Bunker Hill, sat on the City Council from 1871 and was mayor from 1874",
    namedAfterLink: "https://en.wikipedia.org/wiki/Prudent_Beaudry",
    categories: ["person", "alive", "landowner"],
    sources: [
      { title: "L.A. Street Names: Beaudry Avenue (“Beaudry Avenue itself was born Beaudry Street, at the corner of 6th, on 1868's bluntly-titled Beaudry tract”)",
        url: "https://lastreetnames.com/street/beaudry-avenue/" }
    ],
    basis: "eponymous",
    disputed: false,
    note: "Named on Beaudry's own 1868 tract (documents/mr001-462), and born as Beaudry Street before drifting to Beaudry Avenue. In Oct. 1890 an ordinance would have changed Beaudry Street, from Bellevue Terrace to Temple Street, to Fremont Avenue — but Mayor Hazard vetoed the whole measure (documents/lah-1890-10-28).",
    internalNote: "Moved from names-new.js 2026-09-13. ⚠ TWO PIECES OF GROUND, possibly two entities. Our row on the 1868 tract is `vanished` — that stretch of Bunker Hill is gone — while modern Beaudry Avenue survives to the west and north, and is the “Beaudry Avenue” used as a cross street in documents/ord-1887-08-22 (which already notes the Street/Avenue drift). Kines treats them as one street. ★ THE GEOMETRY TEST THIS ENTRY ASKED FOR WAS RUN 2026-09-17 AND THE INK PARTITIONS THE ROWS CLEANLY: every row inked “Beaudry St” is on the modern FREMONT AVENUE line, and every row inked “Beaudry”, “Beaudry avenue” or “BEAUDRY AVE.” is on modern BEAUDRY AVENUE — no exceptions across eight rows and forty years. On that reading this entity is the Beaudry STREET lineage that became Fremont, which is exactly what the vetoed Oct. 1890 ordinance above describes (“from Bellevue Terrace to Temple Street, to Fremont Avenue”), and the five Beaudry-Avenue rows it currently holds — mr006-115, mr007-026-p2 (the “Beaudry” one), tr0001-052, tr0006-150a and tr0010-175a — belong to `beaudry-avenue`. The Jan. 1885 Park Tract sheets are the control: mr007-026-p1 and -p2 each letter BOTH names, on two parallel roadways about 300 m apart. ⚠ KINES IS NOT CONTRADICTED BY THIS, he is describing other ground: his “born Beaudry Street, at the corner of 6th” is about lat 34.045, south of everything this corpus covers. ✔ DONE 2026-09-17, on Kenny's word: the five Beaudry-Avenue rows were repointed to `beaudry-avenue`, and this entity is now the Fremont lineage alone — three rows, all inked “Beaudry St”. The second spelling form (“Beaudry Avenue”) went with them, since it was only ever here because of those rows. THE RULE, if a new sheet turns up: ink reading “Beaudry St” is this entity; ink reading “Beaudry”, “Beaudry Ave” or “Beaudry Avenue” is `beaudry-avenue`. That held for all twelve rows in the corpus without exception. The authored disambiguation stays because the two entities are still one name on two roadways. ★★ AND A DOCUMENT FROM 1888 LANDS ON THE SAME SIDE OF THE INK RULE, found 2026-09-17. documents/lah-1888-10-11 carries “Crescent Ave., changed to Beaudry St.” Crescent Avenue is lettered on mr007-026-p1 — the Park Tract control sheet that letters both Beaudry names — and its trace BEGINS 1.4 m from where this entity’s row on that sheet ENDS (34.06091,−118.24904 against 34.06091,−118.24905), while the `beaudry-avenue` row on the same sheet is 371 m away at its nearest point. So the committee was extending BEAUDRY STREET over its own continuation, on the Fremont line, and an independent 1888 source agrees with a rule derived from the ink. See `crescent-park-tract`.",
    possiblySameAs: null, aliases: []
  },

  "grand-ave": {
    spellings: [{ forms: ["Grand Avenue"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "L.A. Street Names: Grand Avenue (Charity Street, designated 1849, opened 1869; council vote May 10, 1886)",
        url: "https://lastreetnames.com/street/grand-avenue/" },
      { title: "Wikipedia: Grand Avenue (Los Angeles) — renamed Feb. 15, 1887",
        url: "https://en.wikipedia.org/wiki/Grand_Avenue_(Los_Angeles)" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "The name Charity Street's residents got instead, after petitioning to be rid of jokes about living on charity: the council voted on May 10, 1886 and the change was official on Feb. 15, 1887. They had first asked for “Pacific Avenue”, which was refused because a Pacific Street already existed. No source gives a reason for the word “Grand” beyond its being more pleasing than Charity. The name later grew: in 1895 the city attorney was instructed to draw an ordinance changing Philadelphia Street to Grand Avenue, on petition No. 639 of J. E. Fay et al. (documents/lah-1895-07-02).",
    internalNote: "Moved from names-new.js 2026-09-13; the successor of `charity`, whose note carries the Calle de Caridad side. namedAfter left null on purpose — “Grand” is a chosen-for-sound name and nothing documents an intended referent, so `aspiration` sits beside `unknown` rather than replacing it. The instrument is now held: documents/ord-286, Ord. 286 (Old Series) of Feb. 15, 1887, Charity Street to Grand Avenue, which carries the charity → grand-ave change row (repointed 2026-09-21; it had said no document attested the act).",
    possiblySameAs: null, aliases: []
  },

  "orange-st-wilshire": {
    spellings: [{ forms: ["Orange Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "L.A. Street Names: Orange Street (the old Orange Street ran between Figueroa and Alvarado and “became part of Wilshire in April 1924”)",
        url: "https://lastreetnames.com/street/orange-street/" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "The street that became the downtown end of Wilshire Boulevard, lettered here on the 1878 Nichols Addition (documents/mr003-569). It took two attempts. In about June 1908 the council renamed it Wilshire Boulevard and sign posts went up, and in December the ordinance was repealed after Wilshire Boulevard's own residents protested — “Orange street is still Orange street” (documents/lah-1908-07-14, documents/lah-1908-12-05). On Apr. 1, 1924 the council passed the change again, unanimously, and Mayor George E. Cryer signed it on Apr. 11 (documents/laevex-1924-04-01, documents/lae-1924-04-12).",
    internalNote: "Moved from names-new.js 2026-09-13. Id keeps the `-wilshire` suffix the tool minted: it disambiguates from the surviving Orange Street in Beverly Grove, which Kines suspects is a deliberate homage to this one. Namesake NOT FOUND and NOT COVERED BY KINES in its own right — his Orange Street page is the Beverly Grove street. The geometry is what ties this to Wilshire: our row on mr003-569 aligns it to modern Wilshire Boulevard, and the ordinance extent (Figueroa to Alvarado) matches. The change row orange-st-wilshire → wilshire is not written yet — the documents are in hand and it is Kenny's to confirm." +
      "★★★ THE ORDINANCE NUMBERS ARE ON THE PLATS, found 2026-09-18 when Kenny asked about the dual-labelled sheets. Two county copies carry the whole 1908 episode written on and then struck off, and between them they number it: documents/mr005-566 (recorded 1889) and documents/mr055-014 (surveyed 1893) both show a cursive “Wilshire … Blvd.” overwrite tagged “ORD 16790”, STRUCK THROUGH, with an unstruck “ord.16915” / “ord 16916” beside the surviving Orange. mr005-566 then carries a clean marginal note in a later hand: “Orange St. changed to Wilshire Blvd. ORD. 48435”. ★ THE READING, which fits the newspapers exactly: ORD. 16790 is the ordinance of about June 1908 that made this street Wilshire Boulevard and put the sign posts up; ORD. 16915 and 16916 are the December 1908 repeal that restored Orange, which is why they are unstruck and the Wilshire ink is not; and ORD. 48435 is the April 1924 change that stuck. The numbers are consecutive-looking in the right places and the annotations behave exactly as a recorder would make them behave. ⚠ BUT THE NUMBERS ARE NOT YET DATED FROM A SOURCE — which ordinance is which is inferred from where the pen struck, not from the ordinance index. The City Clerk's index would settle all four in one lookup and it is a far better lead than any of the newspaper searches on this street. ⚠ TWO NUMBERS FOR ONE REPEAL is the loose end: 16915 and 16916 are on different sheets covering different stretches, so they may be consecutive ordinances for adjacent segments rather than one act. ✔ ROW ASSIGNMENT SETTLED, on Kenny's rule — a sheet showing both names goes to the entity in force at the SHEET'S date. mr005-566 (1889) and mr055-014 (1893) were repointed from `wilshire` to this entity on 2026-09-18. Both are doubly clear: not only was Orange the name at the time, the Wilshire annotation is the half that was cancelled.",
    possiblySameAs: null, aliases: []
  },

  "moore-st": {
    spellings: [{ forms: ["Moore Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "L.A. Street Names: Francisco Street (“the former Moore Street and Okey Street” were renamed Francisco Street in 1903)",
        url: "https://lastreetnames.com/street/francisco-street/" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on the 1878 Nichols Addition (documents/mr003-569) on ground that is modern Francisco Street. Moore Street and Okey Street were together renamed Francisco Street in 1903.",
    internalNote: "Moved from names-new.js 2026-09-13. Namesake NOT FOUND. The identification rests on geometry, not the name: our row aligns this street to modern Francisco Street, and Kines independently names Moore as one of Francisco's two predecessors. Okey Street is not in this corpus and has no entity. No change row written — the 1903 act is Kines's date with no instrument behind it (WANTED.md §2a).",
    possiblySameAs: null, aliases: []
  },

  "florida-st": {
    spellings: [{ forms: ["Florida Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "A lost street of the 1878 Nichols Addition, west of downtown (documents/mr003-569).",
    internalNote: "Moved from names-new.js 2026-09-13. NOT COVERED BY KINES, and no namesake documented anywhere checked. Whether it is the state, a person or a plant is unknown — the Nichols Addition's other names (Ruby, Ward, Moore, Loomis, Orange) form no theme that would settle it.",
    possiblySameAs: null, aliases: []
  },

  "loomis-st": {
    spellings: [{ forms: ["Loomis Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "George Garrigues, Los Angeles street changes (“Loomis St., south of 6th St., is under the 110”)",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on the 1878 Nichols Addition (documents/mr003-569), and the street whose name blocked a public work: in Feb. 1893 the city attorney presented an ordinance changing a portion of Loomis Street to Sixth Street to cure a court objection to the opening of Sixth (documents/lah-1893-02-21), and in March the ordinance was returned and laid on the table (documents/lah-1893-03-07). In Jan. 1894 Loomis Street was one of several proposed for Echo Park Road (documents/lah-1894-01-26). What survived is under the Harbor Freeway.",
    internalNote: "Moved from names-new.js 2026-09-13. NOT COVERED BY KINES; no namesake documented. ⚠ The 1893 and 1894 items may not be the same ground as our sheet — our row is `vanished` and is not aligned to 6th Street, and Echo Park is some way north-west. Loomis may simply have been long. Do not merge the three without geometry.",
    possiblySameAs: null, aliases: []
  },

  "ruby-st": {
    spellings: [{ forms: ["Ruby Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "A lost street of the 1878 Nichols Addition (documents/mr003-569), on ground now covered by 8th Place.",
    internalNote: "Moved from names-new.js 2026-09-13. NOT COVERED BY KINES; no namesake documented. ⚠ NOT the Ruby Street of documents/lah-1889-11-06, where “Ruby and Ames” become Thirty-ninth Street — that is far to the south. Two Ruby Streets.",
    possiblySameAs: null, aliases: []
  },

  "ward-st": {
    spellings: [{ forms: ["Ward Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "A lost street of the 1878 Nichols Addition, west of downtown (documents/mr003-569).",
    internalNote: "Moved from names-new.js 2026-09-13. NOT COVERED BY KINES; no namesake documented. ⚠ Probably NOT the Ward Street of documents/lah-1897-12-07, which runs “from Hoover to Bautista” and was to become Sixth Street — that is well west of this one. Check geometry before merging.",
    possiblySameAs: null, aliases: []
  },

  "francisco": {
    spellings: [{ forms: ["Francisco Street"] }],
    namedAfter: "The {{Francisco family}} — an Ohio clan led by Andrew Wiggins “Andy” Francisco (1825–1898), who came to Los Angeles in 1883 and worked in newspapers, real estate and politics — who lived at the corner of 9th and Figueroa",
    namedAfterLink: "https://lastreetnames.com/street/francisco-street/",
    namedAfterApproved: "The {{Francisco family}} — an Ohio clan led by Andrew Wiggins “Andy” Francisco (1825–1898), who came to Los Angeles in 1883 and worked in newspapers, real estate and politics — who lived at the corner of 9th and Figueroa",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person"],
    sources: [],
    basis: "attested",
    disputed: false,
    note: "Not named for San Francisco. Moore Street and Okey Street were renamed Francisco Street in 1903, five years after Andy Francisco's death.",
    internalNote: "Moved from names-new.js 2026-09-13. Our sightings are 1964 and 2017 tract maps, long after the naming; the predecessor Moore Street is in this file from the 1878 Nichols Addition. namedAfterLink points at Kines rather than a biography — no Wikipedia article exists for the family." +
      "★★ A DOCUMENTED ACT, found 2026-09-17 in this corpus rather than on the web: the Subdivision of the Bigelow Tract (documents/mr024-081) was recorded on Oct. 14, 1887 “at request of A. W. FRANCISCO” — Andrew Wiggins Francisco, four years after he reached Los Angeles and while he was working in real estate, exactly as Kines describes him. ⚠ THIS DOES NOT MOVE THE NAMESAKE, which is already `attested`; what it adds is a primary record of the man acting in the city, and a link between two documents in this corpus that looked unrelated. ⚠ It does NOT make Francisco the Bigelow Tract's owner — recording a plat at one's request is an agent's act as often as an owner's, and the tract is named Bigelow, not Francisco.",
    possiblySameAs: null,
    aliases: []
  },

  "ingraham": {
    spellings: [{ forms: ["Ingraham Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "extensive",
    disputed: false,
    note: "A street of the City West pocket, west of downtown.",
    internalNote: "Moved from names-new.js 2026-09-13. NOT COVERED BY KINES, and no namesake documented in any accessible source — checked Kines, Los Angeles Revisited (including its street-origins index), the Wikipedia LA County etymology list, LAPL's street-name posts and Garrigues. Presumably the subdivider of the Bixel/Witmer pocket; no person found to attach. Likely needs ordinance files or the original tract map.",
    possiblySameAs: null, aliases: []
  },

  "kip-street": {
    spellings: [{ forms: ["Kip Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "George Garrigues, Los Angeles street changes (“Kip St. — north of 7th St., now under the 110”)",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "none",
    searched: "partial",
    refuted: [
      { candidate: "the Kip family of 'History of the Kip Family in America'",
        killedBy: "a New York Dutch lineage with no established Los Angeles connection",
        kind: "namesake" }
    ],
    disputed: false,
    note: "A short street of the City West pocket, north of 7th Street; what there was of it is under the Harbor Freeway.",
    internalNote: "Moved from names-new.js 2026-09-13. NOT COVERED BY KINES; no namesake documented. The genealogy “History of the Kip Family in America” is a New York Dutch lineage with no established Los Angeles connection — do not use it.",
    possiblySameAs: null, aliases: []
  },

  "wilshire": {
    spellings: [{ forms: ["Wilshire Boulevard"] }],
    namedAfter: "{{H. Gaylord Wilshire}} (1861–1927), developer, publisher and socialist candidate, who subdivided the tract the first stretch ran through",
    namedAfterLink: "https://en.wikipedia.org/wiki/H._Gaylord_Wilshire",
    categories: ["person", "alive", "landowner"],
    sources: [
      { title: "Council minutes, Sept. 21, 1896 — H. G. Wilshire's petition about Sixth Street (documents/min-1896-09-21)",
        url: "https://clerkapps.lacity.org/oldcfidocs/",
        context: true },
      { title: "Los Angeles Herald, Dec. 7, 1897 — “Sixth street, Hoover street to west city boundary, changed to Wilshire boulevard” (documents/lah-1897-12-07)",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18971207.1.11" }
    ],
    basis: "eponymous",
    disputed: false,
    note: "Named in Dec. 1897, when Sixth Street from Hoover Street to the west city boundary was changed to Wilshire Boulevard — fifteen months after H. G. Wilshire petitioned the council about that street. The name then travelled east in stages: Orange Street, between Figueroa and Alvarado, was folded into it in April 1924 after a first attempt in 1908 had been repealed (documents/laevex-1924-04-01, documents/lae-1924-04-12). The council's stated aim in 1924 was “a continuous thoroughfare from the heart of the business district of the city to the ocean”.",
    internalNote: "Moved from names-new.js 2026-09-13. Unusually well anchored for a name in this batch: both the petition and the naming are primary records already in this corpus, so no secondary citation is needed. `alive` — Wilshire was 36 at the naming. Our two sightings are 1964 and 2017 tract maps." +
      "★ THE 1908 AND 1924 ORDINANCE NUMBERS ARE NOW IN HAND, from plat annotations rather than from the newspapers: ORD. 16790 for the June 1908 change to Wilshire Boulevard, ORD. 16915/16916 for the December 1908 repeal, and ORD. 48435 for the April 1924 change that held. See `orange-st-wilshire`, which carries the evidence and the caveats. ⚠ NONE OF THESE APPLIES TO THE ORIGINAL NAMING, which is the Dec. 1897 change of Sixth Street west of Hoover (documents/lah-1897-12-07) and belongs to different ground — the numbers above are all about the downtown extension over Orange Street. ✔ AND TWO SHEETS WERE REPOINTED AWAY FROM THIS ENTITY on 2026-09-18: documents/mr005-566 and documents/mr055-014 letter Orange with a STRUCK-OUT Wilshire overwrite, and belong to `orange-st-wilshire` by the name in force at the sheet's date.",
    possiblySameAs: null, aliases: []
  },

  "park-lane": {
    spellings: [{ forms: ["Park Lane"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "Los Angeles Revisited: “The Alleys of Downtown L.A.” (Park Lane, 6th to 7th between Figueroa and Flower, renamed Lebanon Street in 1897)",
        url: "https://losangelesrevisited.blogspot.com/2018/05/the-alleys-of-downtown-la-infamous.html" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "An alley running from 6th to 7th Street between Figueroa and Flower, lettered on Block 22½ of Hancock's Survey in 1875 (documents/mr003-016). It was renamed Lebanon Street in 1897.",
    internalNote: "Moved from names-new.js 2026-09-13. NOT COVERED BY KINES; no namesake documented, and the name reads as descriptive without a source saying so, hence `unknown` rather than `descriptive`. ★ Connects to `alexander-lane`, which this file already records as absorbed into “the Lebanon Street continuation” in 1917 — so Lebanon Street took in at least two older lanes, twenty years apart. No Lebanon Street entity exists yet; both changes want instruments before rows.",
    possiblySameAs: null, aliases: []
  },

  // ---- Ozier Lane becomes Winston Street, 1887 ----------------------------
  // One lineage under two names, tied together by geometry: the 1881 Rivara
  // and Vignolo Tract letters "Ozier Lane" on the ground our 1886 and 1889
  // sheets letter "Winston Street" (documents/mr005-110, mr012-026, mr039-069).

  "ozier-lane": {
    spellings: [{ forms: ["Ozier Lane"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "extensive",
    refuted: [
      { candidate: "Judge Isaac Stockton Keith Ogier (1819-1861)",
        killedBy: "wrong street: the Ogier Street named for him lay north of Macy and appears only from 1897, while this lane was already renamed by 1887",
        kind: "identity" }
    ],
    disputed: false,
    note: "A downtown lane between Main and Los Angeles Streets near 5th, lettered on the Rivara and Vignolo Tract in 1881 (documents/mr005-110). In June 1887 an ordinance changing its name to Winston Street was before the council and action was postponed (documents/lah-1887-06-14); the change was made later that year.",
    internalNote: "Moved from names-new.js 2026-09-13. NOT COVERED BY KINES; no namesake documented for this lane. ⚠ A tempting but UNPROVEN link: Wikipedia renders the predecessor of Winston Street as “Ogier Street”, and Los Angeles Revisited documents an Ogier Street named for Judge Isaac Stockton Keith Ogier (1819–1861) — but that one is north of Macy, appears in directories only from 1897, and died under the Terminal Annex. It is a DIFFERENT street from this lane, which was already renamed by 1887. The spelling correspondence Ozier/Ogier is suggestive and the attribution is not transferable.",
    possiblySameAs: null, aliases: []
  },

  "winston-st": {
    spellings: [{ forms: ["Winston Street"] }],
    namedAfter: "{{James Brown Winston}} (1820–1884), the city's first health officer, Common Council member, county supervisor and who with his wife operated the Bella Union Hotel, and who had lived on the street",
    namedAfterLink: "https://en.wikipedia.org/wiki/James_Brown_Winston",
    categories: ["person"],
    sources: [
      { title: "Los Angeles Herald, June 14, 1887 — “An ordinance changing the name of Ozier Lane to Winston street. Action postponed.” (documents/lah-1887-06-14)",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18870614.1.2" }
    ],
    basis: "attested",
    disputed: false,
    note: "Given to Ozier Lane in 1887, three years after Winston's death, for a man who had lived on it. The council's first attempt was postponed in June (documents/lah-1887-06-14).",
    internalNote: "Moved from names-new.js 2026-09-13. NOT COVERED BY KINES — the namesake is Wikipedia's, citing a county biography. ★ A NAME IN USE BEFORE IT WAS OFFICIAL: Mills' Tract letters “Winston Street” in Nov. 1886 (documents/mr012-026), seven months before the June 1887 ordinance was postponed. That is the same gap between used and official names seen at Fort Street/Broadway in 1908 and at Orange Street/Sunset Place — worth checking whether the tract's recording date is later than its survey date before leaning on it. Wikipedia spells the predecessor “Ogier”; our ordinance and our 1881 sheet both say “Ozier”. The June ordinance was postponed; the act that carried it is now held, documents/ord-320 (Ord. 320 of July 5, 1887, Ozier Lane to Winston Street), which carries the ozier-lane → winston-st change row (repointed 2026-09-21).",
    possiblySameAs: null, aliases: []
  },

  // ---- El Aliso and the Union Station ground ------------------------------

  "vignes-street": {
    spellings: [{ forms: ["Vignes Street"] }],
    namedAfter: "The {{Vignes family}}, principally Jean-Louis Vignes (1780–1862), the Bordeaux-born cooper who bought 104 acres beside the El Aliso sycamore and founded California's first commercial winery",
    namedAfterLink: "https://en.wikipedia.org/wiki/Jean-Louis_Vignes",
    namedAfterApproved: "The {{Vignes family}}, principally Jean-Louis Vignes (1780–1862), the Bordeaux-born cooper who bought 104 acres beside the El Aliso sycamore and founded California's first commercial winery",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person","landowner"],
    sources: [
      { title: "L.A. Street Names: Vignes Street (named 1874; “the street is named for the family”)",
        url: "https://lastreetnames.com/street/vignes-street/" }
    ],
    basis: "attested",
    disputed: false,
    note: "Named in 1874, twelve years after Jean-Louis Vignes's death, on the ground of his El Aliso vineyard. His nephews Jean-Marie (1826–1906) and Vital (1827–1902) worked the winery from about 1850 and became prominent Angelenos, and their obituaries claimed them as the namesakes — which is why Kines settles on the family rather than the uncle alone.",
    internalNote: "Moved from names-new.js 2026-09-13. Recorded as a FAMILY naming on Kines's explicit reasoning, not as an unambiguous dedication to Jean-Louis. Our only sighting is a 1928 tract (documents/tr0145-062), fifty-four years after the naming.",
    possiblySameAs: null,
    aliases: []
  },

  "banning-street": {
    spellings: [{ forms: ["Banning Street"] }],
    namedAfter: "Probably {{Phineas Banning}} (1830–1885), the harbour builder — the obvious candidate for any Banning street in this county, and no source says so for this one",
    namedAfterLink: "https://en.wikipedia.org/wiki/Phineas_Banning",
    categories: ["person"],
    sources: [],
    basis: "guess",
    disputed: false,
    note: "A short street on the Union Station ground, near Alameda and Vignes Streets.",
    internalNote: "Moved from names-new.js 2026-09-13. NOT COVERED BY KINES — his only Banning street is Banning Boulevard in Carson/Wilmington, which he attributes to Phineas Banning (1830–1885). Phineas is the obvious candidate for any Banning street in this county and a rail-adjacent tract by the station fits him, but NO SOURCE says so for this street, so namedAfter stays null. Left deliberately, not overlooked." +
      " ★ namedAfter drafted 2026-09-15 to go with the visible `basis` grade: the reading was already in the prose and the grade now says how much it is worth, so withholding it from the field only hid it from the map. Kenny to reword.",
    possiblySameAs: null, aliases: []
  },

  "turner-street": {
    spellings: [{ forms: ["Turner Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "extensive",
    refuted: [
      { candidate: "Joel Turner, and the Los Angeles Turnverein",
        killedBy: "Joel Turner was mayor of a different city and the Turnverein's hall was not on this street",
        kind: "namesake" }
    ],
    disputed: false,
    note: "Lettered near Alameda Street on Tract No. 9771 (documents/tr0145-062). In May 1883 the council passed an ordinance changing Turner Street, from First to Alameda, to Jackson Street (documents/lah-1883-05-13).",
    internalNote: "Moved from names-new.js 2026-09-13. NOT COVERED BY KINES; no namesake documented — and two candidates are worth warning off: Joel Turner, a mayor of a different city, and the Los Angeles Turnverein, whose hall was not on this street. ⚠ TWO TURNER STREETS IN 1883. Ours aligns by geometry to modern Jackson Street, matching the May 1883 First-to-Alameda change; the OTHER, “Turner street, west of Main street”, became Sonora Street in the Aug./Sept. 1883 omnibus (documents/lah-1883-08-19, lah-1883-09-02). Do not merge them. ⚠ Also unresolved: our sheet is dated 1928 and still letters Turner, forty-five years after the Jackson change — either the sheet uses a historic name, or Turner survived alongside Jackson on adjoining ground. No change row until that is settled.",
    possiblySameAs: null, aliases: []
  },

  // ---- the wine and produce district, 7th to 9th at Central ---------------

  "kohler": {
    spellings: [{ forms: ["Kohler Street"] }],
    namedAfter: "{{Charles Kohler}} (1830–1887), German-born musician turned wine merchant who with John Frohling built California's largest wine house from 1856 and co-founded Anaheim in 1857, and who worked the Los Angeles vineyards this street crosses",
    namedAfterLink: "https://en.wikipedia.org/wiki/Charles_Kohler",
    namedAfterApproved: "{{Charles Kohler}} (1830–1887), German-born musician turned wine merchant who with John Frohling built California's largest wine house from 1856 and co-founded Anaheim in 1857, and who worked the Los Angeles vineyards this street crosses",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person","landowner"],
    sources: [
      { title: "L.A. Street Names: Kohler Street (named 1887, months after Kohler's death; the original Kohler Street ran where 9th Street now runs between San Pedro and Alameda)",
        url: "https://lastreetnames.com/street/kohler-street/" }
    ],
    basis: "attested",
    disputed: false,
    note: "Named in 1887, months after Kohler was felled by a stroke in San Francisco.",
    internalNote: "Moved from names-new.js 2026-09-13. ⚠ TWO KOHLER STREETS. Kines says the ORIGINAL Kohler Street ran where 9th Street now runs between San Pedro and Alameda, and that the current one was named in 1887. Our four sightings run 1887–1927 (documents/mr021-046, mr054-051, tr0105-001-p2, tr0141-011) and are all on the current street; whether any of them letters the older one has not been checked. Also note the date tension: our Kohler Tract sheet is 1894, seven years after Kines's naming date, so the tract is not the naming event.",
    possiblySameAs: null,
    aliases: []
  },

  "merchant-st": {
    spellings: [{ forms: ["Merchant Street"] }],
    namedAfter: "The wholesale merchants of the district it crossed — or the Kohler and Frohling wine house, whose own street is lettered beside it on every sheet that shows either; nothing states which",
    namedAfterLink: null,
    categories: ["descriptive"],
    sources: [],
    basis: "inferred",
    disputed: false,
    note: "Runs beside Kohler Street through the old vineyard ground between 7th and 8th at Central Avenue, and is lettered with it on every sheet in this corpus that shows either (documents/mr021-046, mr054-051, tr0001-046, tr0141-011).",
    internalNote: "Moved from names-new.js 2026-09-13. NOT COVERED BY KINES; nothing states whether it is descriptive or commemorative. An unsupported lead, recorded so it is not mistaken for a finding: Kines calls the Kohler and Frohling firm California's largest wine MERCHANT house, and Merchant Street is lettered alongside Kohler Street on the Kohler Tract — which makes a commemorative reading imaginable. No source asserts it." +
      " ★ namedAfter drafted 2026-09-15 to go with the visible `basis` grade: the reading was already in the prose and the grade now says how much it is worth, so withholding it from the field only hid it from the map. Kenny to reword.",
    possiblySameAs: null, aliases: []
  },

  "melendrez-st": {
    spellings: [{ forms: ["Melendrez Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on two tracts recorded the same day in Nov. 1887 (documents/mr026-059, mr026-060), along ground that is part of modern Gladys Avenue. The name is lost; the street is not.",
    internalNote: "Moved from names-new.js 2026-09-13. ✓ PLACEMENT VERIFIED 2026-09-13 (Kenny asked): projecting the rows through each sheet’s own alignment puts Melendrez on Gladys Avenue between 8th Street and 9th — 34.0359,-118.2460 to 34.0349,-118.2467, against modern Gladys × 8th at 34.0359,-118.2460. The tracts are placed correctly. ★ AND THE THREE-NAMES-ON-ONE-LINE PUZZLE RESOLVES AS ADJACENT SEGMENTS rather than an alignment error: `helena-ave` is Gladys from 7th to 8th, this is Gladys from 8th to 9th, and `gladys` is the name that ended up covering the run. Modern Gladys Avenue was assembled from differently-named segments on adjoining 1887 tracts — the same operation the boulevards performed on a larger scale. NOT COVERED BY KINES, and no namesake found in any accessible source; searches returned only surname-genealogy aggregators with no Los Angeles content. A Californio surname on an 1887 boom tract fits the pattern of a landowner or subdivider, but that is a pattern, not evidence. Likely needs county recorder, Sanborn or city-directory work.",
    possiblySameAs: null, aliases: []
  },

  "elmore-ave": {
    spellings: [{ forms: ["Elmore Avenue"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on the Valenzuela Tract of June 1887, near 7th and 8th Streets at Ceres and Gladys Avenues (documents/mr018-092).",
    internalNote: "Moved from names-new.js 2026-09-13. NOT COVERED BY KINES; no namesake documented. Nor is the Valenzuela family of the tract itself documented anywhere found, so the usual fallback — a subdivider naming streets for relatives — cannot be tested here.",
    possiblySameAs: null, aliases: []
  },

  "helena-ave": {
    spellings: [{ forms: ["Helena Avenue"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "extensive",
    disputed: false,
    note: "Lettered with Elmore Avenue on the Valenzuela Tract of June 1887 (documents/mr018-092).",
    internalNote: "Moved from names-new.js 2026-09-13. ✓ PLACEMENT VERIFIED 2026-09-13 (Kenny asked): projected through the Valenzuela Tract’s own alignment, Elmore lands on Ceres Avenue between 7th and 8th to within a metre of the modern intersections, and Helena lands on Gladys Avenue over the same block. The sheet is placed correctly. See `melendrez-st` for why Gladys carries three historic names — they are adjacent segments. NOT COVERED BY KINES — he has no Helena Avenue or Helena Street at all. ⚠ Do NOT connect this to 1st Helena Drive in Brentwood, nor to the Helena Modjeska streets. A follow-up search of Helena, Elmore and Valenzuela TOGETHER (2026-09-13, Kenny’s suggestion, on the theory that the pair might be a couple or siblings) returned nothing historical at all — no Los Angeles Valenzuela family with either name, and no evidence that Elmore was even a surname here. Worth noting that Elmore and Helena are both distinctly Anglo names sitting oddly on a Spanish-surname tract, which fits the common boom-year pattern in which the TRACT name honours the prior owner while the STREET names come from an Anglo syndicate that bought or optioned the parcel. Untested: the remaining leads are offline — the Recorder’s June 1887 book of maps names the recording party, and archive.org full-text search of the 1889 Illustrated History was blocked.",
    possiblySameAs: null, aliases: []
  },

  "parker-drive": {
    spellings: [{ forms: ["Parker Drive"] }],
    namedAfter: "{{J. B. Parker}}, for whose subdivision the plat that first letters this street is titled — the man himself is untraced",
    namedAfterLink: null,
    categories: ["landowner"],
    sources: [],
    basis: "eponymous",
    disputed: false,
    note: "Lettered on the J. B. Parker Subdivision of April 1898, near 8th Street and Central Avenue (documents/mr070-051).",
    internalNote: "Moved from names-new.js 2026-09-13. NOT COVERED BY KINES. The subdivision's own title is the evidence and it is self-documenting — the street is named from the subdivider — but WHO J. B. Parker was is undocumented in every source checked, so namedAfter stays null rather than asserting a person nobody has identified. This is the cleanest case in the batch of a name whose origin is obvious and whose namesake is unknown." +
      " ★ namedAfter drafted 2026-09-15 to go with the visible `basis` grade: the reading was already in the prose and the grade now says how much it is worth, so withholding it from the field only hid it from the map. Kenny to reword.",
    possiblySameAs: null, aliases: []
  },

  // ---- the Wolfskill and Sabichi women's names ----------------------------

  "agatha": {
    spellings: [{ forms: ["Agatha Street"] }],
    namedAfter: "Probably {{Agatha Sabichi}} (1871–1963), fourth of the thirteen children of the attorney and council president Frank Sabichi and Magdalena Wolfskill, on whose father's land the street was named",
    namedAfterLink: "https://en.wikipedia.org/wiki/Frank_Sabichi",
    namedAfterApproved: "Probably {{Agatha Sabichi}} (1871–1963), fourth of the thirteen children of the attorney and council president Frank Sabichi and Magdalena Wolfskill, on whose father's land the street was named",
    namedAfterApprovedOn: "2026-09-15",
    categories: ["person","alive","family"],
    sources: [
      { title: "L.A. Street Names: Agatha Street (“This 1897 street surely honors Agatha Sabichi (1871-1963) as it was named on land owned by her father, a very prominent Angeleno in his day”)",
        url: "https://lastreetnames.com/street/agatha-street/" }
    ],
    basis: "eponymous",
    sharesWarrantWith: ["gladys-ave"],
    disputed: false,
    note: "Named in 1897, on land owned by Frank Sabichi, who had married Magdalena Wolfskill and was credited with opening East 7th Street through the family properties. Agatha Sabichi worked as a bank clerk and in 1908 married John Joseph Fay Jr., later president of the water board.",
    internalNote: "Moved from names-new.js 2026-09-13. HEDGED ON PURPOSE: Kines’s own wording is “surely honors”, which is his inference from the land’s ownership, not a cited naming document — hence “Probably”, and `unknown` kept alongside `person`. Wikipedia independently confirms the daughter and the land, but does not mention Agatha Street at all and cannot be cited for the naming. Note that `gladys-ave` already carried the Sabichi/Wolfskill link and cited the same sheet (Wilde and Strong’s Subdivision of the Frank Sabichi Tract, M.R. 66-64) before this entity existed; what is new here is the Kines page for Agatha herself. ⚠ BIRTH YEAR IN DISPUTE, flagged 2026-09-14 and NOT resolved: Kines gives 1871–1963 and this entity follows him, but Find a Grave’s Sabichi plot gives Agatha Sabichi Fay as 1881–1963 — death year agreeing, birth year ten years apart. A sibling, Leopold Albert Sabichi, is also given as 1881. It matters: at the 1897 naming she is either 26 or 16, and on the 1881 reading she and Ruth Wolfskill (`ruth-ave`) are first cousins BOTH BORN IN 1881, each with a street named on her own father’s land nine years apart — which would be a real pattern rather than two coincidences. Resolve before leaning on Agatha as the methodological control in handbook/FAMILY-NAMES.md. The 1900 census, or the Calvary Cemetery interment book, decides it.",
    possiblySameAs: null,
    aliases: []
  },

  // ---- the Arts District --------------------------------------------------

  "messer-street": {
    spellings: [{ forms: ["Messer Street"] }],
    namedAfter: "Almost certainly {{K. Messer}}, the adjoining landowner — the plat that letters this street writes “K. Messer” across the holding along the tract’s northern edge",
    namedAfterLink: null,
    categories: ["person", "alive", "landowner"],
    sources: [],
    basis: "eponymous",
    disputed: false,
    note: "Lettered with Rose Street on the Johnston Tract of March 1871, between 1st and 2nd Streets east of Alameda (documents/mr002-092). The plat names its neighbours on the sheet — “K. Messer” along the northern edge, “Sanchez Vineyard” along the western — and this is the Messer side of the tract, which is where the name comes from. It did not last: the same corridor is lettered GAREY STREET on the Thomas Tract of May 19, 1875 (documents/mr003-060-p2) and is Garey Street today, so Messer gave way to Garey inside four years.",
    internalNote: "Moved from names-new.js 2026-09-13. NAMESAKE ADDED 2026-09-14, from the plat itself rather than from any source that states it: mr002-092-p1 writes “K. Messer” across the adjoining holding on the tract’s northern edge, in the same hand as the other annotations (read at 300 dpi). The same sheet names Messer Street and Rose Street, and letters its other neighbour as “Sanchez Vineyard” — so the sheet demonstrably names streets for the people whose land it touches. That is the whole of the evidence, hence “almost certainly” and not a flat assertion. ⚠ WHO K. MESSER WAS IS UNRESEARCHED: the initial is all the sheet gives, and a web search for a Messer landowner in 1870s Los Angeles turned up nothing. A city directory or a deed for the ground north of the Johnston Tract is the next step; it would also settle the “alive” category, which here rests only on his being labelled a current owner in March 1871. NOT COVERED BY KINES. ⚠ Do not conflate with Mesmer Avenue in Westchester (the Mesmer family) — different name, and the likeliest false positive. The tool’s spelling period carries the plat’s terminal full stop (“Messer STREET.”); normalised here to “Messer Street”.",
    possiblySameAs: null, aliases: []
  },

  "rose-street": {
    spellings: [{ forms: ["Rose Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on the Johnston Tract of March 1871 east of Alameda (documents/mr002-092) and still running through the Arts District today.",
    internalNote: "Moved from names-new.js 2026-09-13. NOT COVERED BY KINES; no namesake documented. ⚠ THREE ROSE STREETS, and this is the one that survived. NOT the Rose Street of East Los Angeles that became Kuhrts Street in the Aug./Sept. 1883 omnibus (documents/lah-1883-08-19, lah-1883-09-02); and NOT the Highland Park Rose Street that Kines says became Thorne Street. The tool's spelling period carries the plat's terminal full stop; normalised here.",
    possiblySameAs: null, aliases: []
  },

  "traction-avenue": {
    spellings: [{ forms: ["Traction Avenue"] }],
    namedAfter: "The {{electric traction motor}} that powered the streetcars running along it",
    namedAfterLink: "https://en.wikipedia.org/wiki/Traction_motor",
    namedAfterApproved: "The {{electric traction motor}} that powered the streetcars running along it",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["tool"],
    sources: [
      { title: "L.A. Street Names: Traction Avenue (the former Stephenson Ave. renamed in 1915; “the word referred to the electric traction motor that powered streetcars via a trolley pole”)",
        url: "https://lastreetnames.com/street/traction-avenue/" }
    ],
    basis: "attested",
    disputed: false,
    note: "Stephenson Avenue until 1915, when it was renamed to avoid confusion with the larger Stephenson Avenue on the East Side — which itself became Whittier Boulevard five years later. Traction-powered trolleys ran along it to the nearby Santa Fe depot.",
    internalNote: "Moved from names-new.js 2026-09-13. ⚠ KINES DOES NOT name the Los Angeles Traction Company — he names the TECHNOLOGY, and the company appears on his page only in a photo caption (“Los Angeles Traction Company car c. 1900”). That is a statement about Kines, not about every source: the company did operate here in the right period and no wider survey has been done; and the chronology cuts against the company reading anyway — the company was bought by the Southern Pacific in 1903 and folded into the Los Angeles Railway by 1911, four to twelve years before the 1915 renaming. Do not assert the company link. The Stephenson Avenue entity now exists (`stephenson-avenue`, minted 2026-09-18); the 1915 change wants an instrument (WANTED.md §2a).",
    possiblySameAs: null,
    aliases: []
  },

  // ---- Little Tokyo -------------------------------------------------------

  "japanese-village-plaza-mall": {
    spellings: [{ forms: ["Japanese Village Plaza Mall"] }],
    namedAfter: "{{Japanese Village Plaza}}, the Little Tokyo shopping centre built around it in 1978",
    namedAfterLink: "https://discovernikkei.org/en/journal/2016/11/16/shopping-mall/",
    categories: ["place"],
    sources: [],
    basis: "intrinsic",
    disputed: false,
    note: "The walkway through Japanese Village Plaza, built in 1978 after two earlier attempts failed, by an association of twenty-two local Japanese American businesses that raised $1.4 million from community merchants and professionals. It was designed by David Hyun (1917–2012), the first Korean American architect in United States immigration history, with imported Sanshu blue roof tiles and a five-storey yagura fire tower at the First Street entrance.",
    internalNote: "Moved from names-new.js 2026-09-13. NOT COVERED BY KINES. A development name rather than a namesake, so `place`. Businesses carry postal addresses on it (“100 Japanese Village Plaza Mall”), but whether it is a dedicated public right-of-way or a private way with city-assigned addressing is NOT established — given its CRA-era origins the latter is likelier, and that is an inference. The youngest name in this file by some margin.",
    possiblySameAs: null, aliases: []
  },

  "woodworth-court": {
    spellings: [{ forms: ["Woodworth Court"] }],
    namedAfter: "Probably {{Wallace Woodworth}} (1832–1882), an early settler whose adobe and later house stood at Second and San Pedro Streets, on the ground this court occupies",
    namedAfterLink: "https://oac.cdlib.org/findaid/ark:/13030/c8wd41ck/",
    categories: ["person"],
    sources: [
      { title: "Calisphere: house of Wallace Woodworth (1832–1882) on San Pedro Street between 1st and 2nd",
        url: "https://calisphere.org/item/507151935ea7e85871c3aad994c50b98/" }
    ],
    basis: "inferred",
    disputed: false,
    note: "A short court in Little Tokyo, near 2nd and San Pedro Streets. Wallace Woodworth came to Los Angeles in the early 1850s and ran Perry-Woodworth and Company in furniture and woodworking supplies; his house stood on this corner, next to the Antonio Maria Lugo adobe — his widow Maria was Lugo's great-granddaughter.",
    internalNote: "Moved from names-new.js 2026-09-13. HEDGED: the sources place the Woodworth home on exactly this corner, but NO source states that the court was named for him — the connection is this project's inference from the location, hence “Probably” and `unknown` alongside `person`. NOT COVERED BY KINES. Our only sighting is a 1980 tract (documents/tr0938-051-p3), a century after Woodworth's time, so the naming event is unlocated.",
    possiblySameAs: null, aliases: []
  },

  // ---- and one lane on the Botiller and Reyes lots ------------------------

  "moran-s-lane": {
    spellings: [{ forms: ["Moran's Lane"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "extensive",
    refuted: [
      { candidate: "John P. Moran (1857-1916), council president 1881-83",
        killedBy: "chronology: he was sixteen when the lane was lettered in 1873",
        kind: "namesake" }
    ],
    disputed: false,
    note: "A lane on the Botiller and Reyes lots of 1873, between Main and Spring Streets around 7th to 9th (documents/11824).",
    internalNote: "Moved from names-new.js 2026-09-13. NOT COVERED BY KINES; no namesake documented. ⚠ Explicitly ruled out: John P. Moran (1857–1916), council member from 1879 and council president 1881–83, is the name the searches surface — and he was sixteen when this lane was lettered. If it honours a Moran it is a parent or the family, and nothing supports even that. Separately, research-leads.md records a Moran Tract of 1887 in the same part of town (M R 16-27), which may or may not be the same family; it is NOT the same document as this one.",
    possiblySameAs: null, aliases: []
  },


  // ---- the Morris Plan's tree names --------------------------------------
  // M.R. 3-38 is two documents here: the Morris Plan (p1) and the Vineyard
  // Subdivision sold by Wiley & Berry (p2). The set is on p1, which letters
  // California, Elm, Laurel, Palm and Pine together — its only coined names,
  // the sheet's other three (Charity, Hill, Pico) being through streets that
  // already existed. Four of the five are trees, and the set is the whole of
  // the argument for each of those four, on the same footing as the Goodwin
  // Tract's Palm/Spruce/Tulip/Willow run.
  //
  // ⚠ THE SHEET ITSELF IS UNDATED in this corpus — p1 carries only
  // "before 1915-05-04" — so it is NOT what makes these names old. That comes
  // from two ordinances already here: No. 207 of Jan. 1886 and the numbering
  // ordinance adopted Nov. 12, 1889, which between them name four of the five
  // and say what each became.

  "california-street-14th": {
    spellings: [{ forms: ["California Street"] }],
    namedAfter: "{{The state of California}} — no source says so; the state is simply what the word names",
    namedAfterLink: "https://en.wikipedia.org/wiki/California",
    categories: ["state"],
    sources: [
      { title: "Los Angeles Herald, Oct. 11, 1888 — the special committee’s street-name list: “Consuelo St. changed to California St.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18881011.1.3" },
      { title: "Ordinance No. 207, adopted Jan. 6, 1886 — bounds the Elm Street renaming “from Pico street to California street”, which places this street where the sheets draw it",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18860115.1.1",
        context: true },
      { title: "Los Angeles Herald, Nov. 13, 1889 — the same ordinance “was read and adopted” at the Council meeting of Nov. 12",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18891113.1.2" }
    ],
    basis: "guess",
    disputed: false,
    note: "Lettered across two halves of one recorded sheet (documents/mr003-038-p1 and -p2) along what is now 14th Street. It was already standing in Jan. 1886, when Ordinance No. 207 used it as the southern bound of the Elm Street renaming, and it was one of four names — with Consuelo, Greenwell and Vejar — folded into Fourteenth Street by the numbering ordinance, read to the Council on Nov. 5, 1889 and adopted a week later. Consuelo Street was itself proposed for change to California Street in October 1888, so on this corridor the name arrived over Consuelo a year before it gave way to the number.",
    internalNote: "Moved from names-new.js 2026-09-15. ★ TWO PRIMARY ANCHORS, both already in this corpus and neither previously connected to this entity: documents/lah-1886-01-15 (Ordinance No. 207) bounds the Elm Street renaming “from Pico street to California street”, and documents/lah-1889-11-06 prints the numbering ordinance folding California into Fourteenth Street. Both agree with the alignment, which had put this corridor on modern 14th Street from the sheets alone — an independent check on all three. ⚠ DO NOT MERGE with the other California Street: Garrigues has “California St., on the west side of Fort Moore Hill, is under the 101”, and research-leads.md records Sand Street becoming California Street in 1896 — a different roadway a mile north. `basis: guess` follows the `nevada-1886` precedent for a bare state name — the same reasoning, but its OWN evidence, so no sharesWarrantWith: that field is for a shared source, not a shared style of argument. Neither ordinance says anything about why the name was chosen; both document the act. NOT COVERED BY KINES — no California Street page, and ?s=California returns twenty unrelated streets. ★★ ONE OF THE FOUR NAMES IN THAT ORDINANCE WAS THIS STREET’S OWN PREDECESSOR. documents/lah-1888-10-11 carries “Consuelo St. changed to California St.”, so the Nov. 1889 list — “California, Consuelo, Greenwell and Vejar” — is not four parallel names but a sequence caught mid-transition, with Consuelo still in the clerk’s head thirteen months after the committee proposed replacing it. See `consuelo`.",
    possiblySameAs: null, aliases: []
  },

  "elm-street": {
    spellings: [{ forms: ["Elm Street"] }],
    namedAfter: "{{The elm}}, one of four tree names lettered together on the Morris Plan — Elm, Laurel, Palm and Pine",
    namedAfterLink: "https://en.wikipedia.org/wiki/Elm",
    namedAfterApproved: "{{The elm}}, one of four tree names lettered together on the Morris Plan — Elm, Laurel, Palm and Pine",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["tree"],
    sources: [],
    basis: "pattern",
    sharesWarrantWith: ["laurel-dtla","palm-street-margo","pine-street-venice"],
    disputed: false,
    note: "Lettered on the Morris Plan (documents/mr003-038-p1) along what is now Olive Street. Ordinance No. 207, adopted Jan. 6, 1886 and approved Jan. 14, changed “Elm street, and extending from Pico street to California street” to Olive street. One of a run of tree names on the one sheet — Elm, Laurel, Palm and Pine — none of them documented beyond the plat, and the theme is the whole of the argument.",
    internalNote: "Moved from names-new.js 2026-09-15. ★ PRIMARY ANCHOR: documents/lah-1886-01-15 is Ordinance No. 207, and its §1 is this street by name AND by extent — whose southern bound is California Street, which is `california-street-14th`, so the two entities confirm each other and both confirm the alignment. ⚠ SEVERAL ELM STREETS EXISTED. The Oct. 1888 committee list (documents/lah-1888-10-11) also proposes “Elm St. changed to Olive St.”, two years after Ord. 207 did it — either a second Elm or a committee listing a change already made; and the 1897 omnibus has “Elm to Bush street”, which is a third. Do not merge any of them without geometry. The tree-set reading is this project's, on exactly the footing set out under `palm-st-arts-district`: four tree names on one sheet, and nothing saying why. NOT COVERED BY KINES (?s=Elm returns Elmina in Pomona and eighteen unrelated streets).",
    possiblySameAs: null,
    aliases: []
  },

  "laurel-dtla": {
    spellings: [{ forms: ["Laurel Street"] }],
    namedAfter: "{{The laurel}}, one of four tree names lettered together on the Morris Plan — Elm, Laurel, Palm and Pine",
    namedAfterLink: "https://en.wikipedia.org/wiki/Laurus_nobilis",
    namedAfterApproved: "{{The laurel}}, one of four tree names lettered together on the Morris Plan — Elm, Laurel, Palm and Pine",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["tree"],
    sources: [
      { title: "Los Angeles Herald, Nov. 13, 1889 — the same ordinance “was read and adopted” at the Council meeting of Nov. 12",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18891113.1.2" },
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “Laurel St., bet. Pacific & Magnolia, is part of W. 15th St. (06)”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "pattern",
    sharesWarrantWith: ["elm-street","palm-street-margo","pine-street-venice"],
    disputed: false,
    note: "Lettered on the Morris Plan and the Vineyard Subdivision (documents/mr003-038-p1 and -p2) and on the Josefa Subdivision of Nov. 1886 (documents/mr011-094), along what is now 15th Street. The numbering ordinance read to the Council on Nov. 5, 1889 and adopted a week later folds “Laurel and Adele” into Fifteenth Street. One of a run of tree names on the Morris sheet — Elm, Laurel, Palm and Pine — and the theme is the whole of the argument.",
    internalNote: "Moved from names-new.js 2026-09-15. ★ THIS CLOSES A LEAD in research-leads.md, which asked whether the 1893 Miguel Subdivision's parenthetical “(formerly Laura St)” was a misreading of Laurel, given the Nov. 1889 ordinance's “from Laurel and Adele to Fifteenth street”. The alignment now puts this Laurel on the modern 15th Street corridor, which IS that ordinance's outcome — so the ordinance and these three sheets are about one street. Laura stays a separate question: documents/lah-1888-10-11 has “Cumberland Ave. and Laura St., changed to Boston St.” in 1888, which is a different street again. Garrigues corroborates the absorption from the other end, though his ZIP is 90006 and this ground is 90015, so his row may describe a further-west stretch of the same absorption rather than this one — cited for the outcome, not for the extent. NOT COVERED BY KINES (?s=Laurel returns only Laurel Avenue and Laurel Canyon, both Hollywood).",
    possiblySameAs: null,
    aliases: []
  },

  "palm-street-margo": {
    spellings: [{ forms: ["Palm Street"] }],
    namedAfter: "{{The palm}}, one of four tree names lettered together on the Morris Plan — Elm, Laurel, Palm and Pine",
    namedAfterLink: "https://en.wikipedia.org/wiki/Arecaceae",
    namedAfterApproved: "{{The palm}}, one of four tree names lettered together on the Morris Plan — Elm, Laurel, Palm and Pine",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["tree"],
    sources: [
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “Palm St. is Margo St. (15). Palm Drive, bet. 23rd St. & Adams, still exists as an unpaved street.”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "pattern",
    sharesWarrantWith: ["elm-street","laurel-dtla","pine-street-venice"],
    disputed: false,
    note: "Lettered on the Morris Plan (documents/mr003-038-p1) along what is now Margo Street, a short street west of Main near 14th. Unlike Elm, Laurel and Pine, it was not taken into the numbered grid: it still carried the name on the city map of 1903 and became Margo Street later. When, and why, is not researched.",
    internalNote: "Moved from names-new.js 2026-09-15. ⚠ NOT the Arts District's Palm Street: `palm-st-arts-district` is the Goodwin Tract's 1886 name on modern Imperial Street, two miles east and a different naming entirely. Kept separate per §3's default; nothing connects them but the word, and nothing here is evidence about that one. Garrigues confirms the outcome independently — “Palm St. is Margo St. (15)”, and 90015 is exactly this ground — and since his base map is the 1903/04 Chamber of Commerce sheet drawn by Félix Violé, Palm survived under that name past 1904, which is why it is missing from the 1886 and 1889 ordinances that took its three neighbours. NOT COVERED BY KINES, and there is no Margo Street page either (?s=Margo returns nothing at all).",
    possiblySameAs: null,
    aliases: []
  },

  "pine-street-venice": {
    spellings: [{ forms: ["Pine Street"] }],
    namedAfter: "{{The pine}}, one of four tree names lettered together on the Morris Plan — Elm, Laurel, Palm and Pine",
    namedAfterLink: "https://en.wikipedia.org/wiki/Pine",
    namedAfterApproved: "{{The pine}}, one of four tree names lettered together on the Morris Plan — Elm, Laurel, Palm and Pine",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["tree"],
    sources: [
      { title: "Los Angeles Herald, Nov. 13, 1889 — the same ordinance “was read and adopted” at the Council meeting of Nov. 12",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18891113.1.2" },
      { title: "L.A. Street Names: Venice Boulevard — “Between present-day La Cienega and DTLA it was plain old West 16th Street”, rebranded in a process that “wasn't completed until 1938”",
        url: "https://lastreetnames.com/street/venice-boulevard/" }
    ],
    basis: "pattern",
    sharesWarrantWith: ["elm-street","laurel-dtla","palm-street-margo"],
    disputed: false,
    note: "Lettered on the Morris Plan and the Vineyard Subdivision (documents/mr003-038-p1 and -p2) and on J. H. Bryan's Figueroa Street Subdivision of Aug. 1887 (documents/mr021-032), along what is now Venice Boulevard. The numbering ordinance read to the Council on Nov. 5, 1889 and adopted a week later folds “Pine and Rowland” into Sixteenth Street; West 16th Street in turn became Venice Boulevard, in a rebranding completed in 1938. One of a run of tree names on the Morris sheet — Elm, Laurel, Palm and Pine — and the theme is the whole of the argument.",
    internalNote: "Moved from names-new.js 2026-09-15. ⚠ PINE IS THE WORST NAME IN THIS FILE FOR FALSE MATCHES, and this entity is fixed by its OUTCOME, not by its spelling: the 1889 ordinance sends Pine to Sixteenth Street, which is where the alignment independently puts these three sheets. research-leads.md tracks at least three other Pines — one in Bell's addition that became Cherry, one that became Twenty-fourth, and the 1897 omnibus's Pine among Turner, Elm, Georgia and Rose — and Garrigues's only Pine is “west of Ave. 50, is Lynn St. (Mt. Wash. dist.)”. None of them is this one. ⚠ research-leads.md also says explicitly that Pine is NOT in the Goodwin Tract's run (Palm, Spruce, Tulip, Willow); that is a different sheet and a different set. This one's set is the Morris Plan's. NOT COVERED BY KINES for the street itself; the Venice Boulevard page is cited only for the 16th → Venice step.",
    possiblySameAs: null,
    aliases: []
  },

  // ---- the Josefa Subdivision of the Celis Vineyard Tract ------------------

  "consuelo": {
    spellings: [{ forms: ["Consuelo Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "Los Angeles Herald, Oct. 11, 1888 — the special committee’s street-name list: “Consuelo St. changed to California St.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18881011.1.3" },
      { title: "Los Angeles Herald, Nov. 13, 1889 — the same ordinance “was read and adopted” at the Council meeting of Nov. 12",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18891113.1.2" },
      { title: "L.A. Street Names: De Celis Place — “His widow Josefa and sons Eulogio Fidencio, Pastor, and José Miguel then returned to Los Angeles to oversee the family's holdings.”",
        url: "https://lastreetnames.com/street/de-celis-place/" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "A Spanish given name on the Josefa Subdivision of the Celis Vineyard Tract, recorded Nov. 9, 1886 (documents/mr011-094), along what is now 14th Street. Eulogio de Celis's widow Josefa returned to Los Angeles to oversee the family's holdings, and the subdivision appears to carry her name, so Consuelo is presumably another woman of that household — but the sheet says neither thing, and no Consuelo de Celis has been traced. The numbering ordinance read to the Council on Nov. 5, 1889 and adopted a week later folds “California, Consuelo, Greenwell and Vejar” into Fourteenth Street. Thirteen months before that, in October 1888, the same council’s street-name committee had proposed changing Consuelo Street to California Street — so the four names the ordinance folded together were not four parallel streets but a sequence: Consuelo became California, and California became Fourteenth.",
    internalNote: "Moved from names-new.js 2026-09-15. The shape is `ida-street`'s exactly: a woman's given name on a family's own subdivision, with the family documented and the individual not — so `none` with no categories, per §3.1, rather than tagging `person` on a guess. SEARCHED AND EMPTY, recorded so it is not repeated: Kines has no Consuelo page and ?s=Consuelo returns nothing at all; Los Angeles Revisited has zero posts for Consuelo, Celis or Josefa (feed search, verified against a control term); Guinn's 1915 History of California vol. 3 has no Consuelo and no de Celis; the SFgenealogy Spanish-California obituary index has only Adolfo Celis (1883) and Eulogio F. de Celis (1903). The de Celis women that ARE documented are Josefa herself (María Josefa Antonia Argüello, c. 1825–1893) and Eulogio F.'s wife, given in genealogy records as Mary Jesusa Nofrega — no Consuelo among them. ⚠ One conflict to resolve before leaning on Josefa: Wikipedia makes her a daughter of Governor Luís Antonio Argüello and so Californian, while the Los Angeles Times obituary of her son (26 May 1903) calls both parents “natives of Spain”. NEXT STEP: the 1880 census for the de Celis household, or a Calvary Cemetery interment record — human or browser jobs. ⚠ Note that `california-street-14th` is the OTHER pre-1889 name on this same corridor; two distinct names folded into one numbered street is ordinary, not a sign that either is misplaced. ★★ THE CHAIN IS CLOSED, 2026-09-17. documents/lah-1888-10-11, now transcribed in full, carries “Consuelo St. changed to California St.” That resolves what read as an oddity in the Nov. 1889 numbering ordinance — four names (“California, Consuelo, Greenwell and Vejar”) collapsing into one number — into a two-step history on this corridor: Consuelo → California (Oct. 1888) → Fourteenth (Nov. 1889). ⚠ It does not touch the namesake question, which stands exactly where it was. It does mean `california-street-14th` is this entity’s immediate successor and not merely a neighbour, and a change row between them waits only on Ordinance No. 48.",
    possiblySameAs: null, aliases: []
  },

  // ---- M. L. Wicks's Kiefer Tract: two oceans and a city ------------------
  // Seven names on Wicks's sheet of June 1887, and four of them — Seventh,
  // Mateo, Santa Fe and Lemon — are already lettered on earlier sheets in this
  // corpus. The three he COINED are Atlantic, Pacific and San Francisco, all
  // three toponyms: that is what makes them a set the document establishes
  // rather than a grouping we assembled. What Wicks meant by it is another
  // matter — two coasts, or the Atlantic & Pacific Railroad and its St. Louis
  // & San Francisco partner, both of which fit the month — and every attempt
  // to source either came back with nothing. Kiefer himself is untraced.

  "atlantic-st-dtla": {
    spellings: [{ forms: ["Atlantic Street"] }],
    namedAfter: "{{The Atlantic Ocean}}, one of three place names lettered together on M. L. Wicks's Kiefer Tract sheet of June 1887 — Atlantic, Pacific and San Francisco",
    namedAfterLink: "https://en.wikipedia.org/wiki/Atlantic_Ocean",
    categories: ["water"],
    sources: [
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “Atlantic St., east of Wilson St., is E. 7th Pl. (21)”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "pattern",
    sharesWarrantWith: ["pacific-st-dtla", "san-francisco-st-dtla"],
    disputed: false,
    note: "Lettered on M. L. Wicks's subdivision of the Kiefer Tract, recorded June 11, 1887 (documents/mr018-025), and still lettered on Tract No. 1836 in May 1913 (documents/tr0023-054c), along what is now 7th Place. These three are the only names the Wicks sheet coins — its other four were already lettered on earlier sheets — and all three are place names. None is documented beyond the plat, and the set is the whole of the argument for each.",
    internalNote: "Moved from names-new.js 2026-09-15. Garrigues confirms the corridor independently of the alignment; note his parenthetical is a ZIP suffix, not a year, and that his list compares the 1904 Chamber of Commerce map (drawn 1903 by Félix Violé) with the 2002 Thomas Guide, so it dates nothing — it only says the street was there in 1903 and was E. 7th Place by 2002. TWO READINGS OF THE SET, BOTH UNEVIDENCED AND NEITHER ADOPTED. (1) Two coasts: Kines documents that convention in this region five years earlier, at Willmore City (Long Beach), where W. E. Willmore flanked American Avenue with Pacific and Atlantic “just like the U.S.A., get it?” — different city, different subdivider, recorded only as evidence the convention existed. (2) A railroad: the Atlantic & Pacific was the Santa Fe's eastern route and was jointly owned with the St. Louis & San Francisco, which would make all three names one company's, and the Santa Fe reached Los Angeles in May 1887, one month before this sheet was recorded. Nothing found connects Wicks or the Kiefer Tract to either. NOT COVERED BY KINES (?s=Atlantic returns only the Long Beach and East L.A. streets). Kiefer is untraced — absent from Kines, Los Angeles Revisited, Garrigues and every biographical source checked. Wicks himself is well documented (Kines has two pages) but nothing describes how he named streets, and his 1902 Edendale tract used A, B, C.",
    possiblySameAs: null, aliases: []
  },

  "pacific-st-dtla": {
    spellings: [{ forms: ["Pacific Street"] }],
    namedAfter: "{{The Pacific Ocean}}, one of three place names lettered together on M. L. Wicks's Kiefer Tract sheet of June 1887 — Atlantic, Pacific and San Francisco",
    namedAfterLink: "https://en.wikipedia.org/wiki/Pacific_Ocean",
    namedAfterApproved: "{{The Pacific Ocean}}, one of three place names lettered together on M. L. Wicks's Kiefer Tract sheet of June 1887 — Atlantic, Pacific and San Francisco",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["water"],
    sources: [],
    basis: "pattern",
    sharesWarrantWith: ["atlantic-st-dtla","san-francisco-st-dtla"],
    disputed: false,
    note: "Lettered on M. L. Wicks's subdivision of the Kiefer Tract, recorded June 11, 1887 (documents/mr018-025), on an east-west road between the Atlantic and San Francisco frontages. No modern street follows it. One of three place names on the sheet — Atlantic, Pacific and San Francisco — and the set is the whole of the argument for each.",
    internalNote: "Moved from names-new.js 2026-09-15. See `atlantic-st-dtla` for the set argument and the two unadopted readings of it; this entity adds nothing to the case and carries no source of its own. ⚠ TRAP: Garrigues has “Pacific Ave., bet. 17th & Pico, is part of Orchard Ave. (?) (06)” — a different street in 90006, west of downtown, and exactly the row anyone matching by name will land on. This Pacific is absent from his list entirely, consistent with its having gone before the 1903 city map. ⚠ Likewise the 1897 omnibus's Pacific, which research-leads.md tracks among Turner, Elm, Pine, Georgia and Rose, is NOT established as this street. NOT COVERED BY KINES.",
    possiblySameAs: null,
    aliases: []
  },

  "san-francisco-st-dtla": {
    spellings: [{ forms: ["San Francisco Street"] }],
    namedAfter: "{{San Francisco}}, one of three place names lettered together on M. L. Wicks's Kiefer Tract sheet of June 1887 — Atlantic, Pacific and San Francisco",
    namedAfterLink: "https://en.wikipedia.org/wiki/San_Francisco",
    namedAfterApproved: "{{San Francisco}}, one of three place names lettered together on M. L. Wicks's Kiefer Tract sheet of June 1887 — Atlantic, Pacific and San Francisco",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["place"],
    sources: [],
    basis: "pattern",
    sharesWarrantWith: ["atlantic-st-dtla","pacific-st-dtla"],
    disputed: false,
    note: "Lettered on M. L. Wicks's subdivision of the Kiefer Tract, recorded June 11, 1887 (documents/mr018-025), on the southern east-west road across the tract. No modern street follows it. One of three place names on the sheet — Atlantic, Pacific and San Francisco — and the set is the whole of the argument for each.",
    internalNote: "Moved from names-new.js 2026-09-15. The weakest attested of the three: one sighting, no modern successor, absent from Garrigues entirely (searched for both “San Francisco” and “Francisco”), no Kines page, and nothing anywhere else. See `atlantic-st-dtla` for the set argument. ⚠ Not to be confused with the modern Francisco Street near 9th and Flower, which is `francisco` and a different name with a different origin.",
    possiblySameAs: null,
    aliases: []
  },

  "lemon-st-arts-district": {
    spellings: [{ forms: ["Lemon Street"] }],
    namedAfter: "{{The lemon}} — nothing documents why the name was chosen",
    namedAfterLink: "https://en.wikipedia.org/wiki/Lemon",
    categories: ["tree"],
    sources: [
      { title: "L.A. Street Names: Wilson Street — three 1887 facts about David Curry “D.C.” Wilson (1833–1906), including “the Los Angeles City Directory showing him residing on nearby Lemon Street” and “a news blurb about Wilson selling a lot on the newly-named Wilson Street to developer Moses L. Wicks”",
        url: "https://lastreetnames.com/street/wilson-street/" }
    ],
    basis: "lexical",
    disputed: false,
    note: "Lettered on the E. B. Millar Tract of Jan. 1887 (documents/mr013-091) and on M. L. Wicks's Kiefer Tract sheet of June 1887 (documents/mr018-025), along what is now Wilson Street. Kines dates Wilson Street's naming to 1887, for the real-estate agent David Curry Wilson (1833–1906), and reports the city directory of that year showing Wilson residing on “nearby Lemon Street” and a news item about his selling a lot on the newly-named Wilson Street to M. L. Wicks — the same Wicks whose June 1887 sheet still letters this corridor Lemon. Whether Lemon was Wilson Street's predecessor or a separate street beside it is unsettled: Kines describes it as nearby, and a Lemon Street survives just south of this ground.",
    internalNote: "Moved from names-new.js 2026-09-15. ★ THE READING IS THIS PROJECT'S INFERENCE, NOT A SOURCE'S CLAIM, and it is worth stating plainly: both 1887 sheets letter Lemon on the corridor the alignment calls modern Wilson Street, and Kines's Wilson Street page has all three of his 1887 facts sitting together — Wilson living on Lemon Street, Wilson Street newly named, Wilson selling a lot on it to Wicks. Read together, that makes Lemon the predecessor of Wilson, renamed in 1887 for a man who lived on it. ⚠ KINES READS IT OTHERWISE, calling Lemon a “nearby” street, and a Lemon Street survives today at 1212 Lemon St, 90021 — which is just south of the dtla bbox, so it is not in the OSM extract and could NOT be checked here. Two readings stay live: the name moved off this corridor onto a neighbouring one, or Kines's “nearby” is a slip. DO NOT write a Lemon → Wilson change row until the modern Lemon Street's line has been checked against this corridor; that is the single cheapest next step and it needs only an extract one block wider. Garrigues uses Lemon as a live reference street twice (“Kercheval St., bet. Lemon & Santa Fe Ave.”; “E. 8th St. east of Lemon St. is Damon St.”), so it was on the 1903 map and is on the modern one. The lemon itself is graded `lexical` on the `olive` precedent — the word names one thing and nothing says why it was chosen. Nothing on the Millar sheet makes a set with it: its other three names are Channing, Lawrence and Warren. NOT COVERED BY KINES as a street of its own.",
    possiblySameAs: null, aliases: []
  },

  // ---- the E. B. Millar Tract of Jan. 1887 --------------------------------
  // Four names on one sheet — Channing, Lawrence, Warren and Lemon — and not
  // one of them has a documented namesake after two passes. What the second
  // pass did produce is the tract's man; see `channing-st`.

  "channing-st": {
    spellings: [{ forms: ["Channing Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "Los Angeles Herald, Feb. 5, 1887 — “For Sale. The E. B. Millar Property”, 26 lots bounded by Seventh Street, Alameda St. and Lemon St., “first-class vineyard”, “Just near the famous Wolfskill Orchard”; agents Byram & Poindexter, 27 W. First St.",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18870205.1.4" }
    ],
    basis: "none",
    searched: "extensive",
    disputed: false,
    note: "Lettered on the E. B. Millar Tract, recorded Jan. 25, 1887 (documents/mr013-091), in the warehouse pocket east of Alameda, and still Channing Street today. Nothing found says who or what it was named for.",
    internalNote: "Moved from names-new.js 2026-09-15; searched again and still empty, after the 2026-07 Arts District batch recorded the same result — hence `extensive`. NOT COVERED BY KINES: no page, and ?s=Channing returns no results at all. Zero posts on Los Angeles Revisited; absent from Garrigues, which for his list means the name has not changed since the 1903 map; absent from the Wikipedia L.A. County etymology list and from SurveyLA's Central City North survey. ★ WHAT DID COME BACK IS THE TRACT'S MAN. E. B. Millar was senior partner of E. B. Millar & Co., wholesale grocers of Lansing, Michigan, removed to Chicago in the early 1870s as importers of teas, coffees and spices; Guinn's 1915 History of California gives him twice as the brother-in-law and first business partner of George Doddridge Rowan (1844–1902), who left the firm in 1876 for Los Angeles and became one of the city's leading real-estate men. That is the channel by which Chicago money reached an 1887 Los Angeles subdivision — and it is inference: no document seen links Millar himself to this land, and his given name and dates are still unknown (absent as a headword from the Book of Chicagoans 1905 and 1911, and from the 1889 Illustrated History of Los Angeles County). ⚠ IT ALSO WEAKENS THE OBVIOUS READING OF THIS SHEET. Channing, Lawrence and Warren together invite a Boston set — William Ellery Channing, Lawrence the mill city, Joseph Warren of Bunker Hill — but Millar's documented world is Michigan, Chicago and upstate New York, and the sheet's fourth name is Lemon, which is in no such set. Recorded as a hypothesis with nothing under it; it is NOT graded `pattern` and should not be. NEXT STEP: CDNC's Los Angeles Herald for 1887 surfaces several “E. B. Millar” items in search-engine results and CDNC needs a browser. ★ THE TRACT IS INDEPENDENTLY CORROBORATED, 2026-09-17, though the name still is not. A Herald advertisement of Feb. 5, 1887 — eleven days after documents/mr013-091 was recorded — offers “The E. B. Millar Property” as 26 lots bounded by SEVENTH STREET, ALAMEDA ST. and LEMON ST., “first-class vineyard”, “Just near the famous Wolfskill Orchard”, through Byram & Poindexter of 27 W. First St. That confirms this project’s alignment of the tract, whose eastern boundary on Lemon Street had rested on the sheet alone. ⚠ It adds nothing about Channing himself: the advertisement names no streets inside the tract and no partner beyond Millar. What it does add is a local agent — Byram & Poindexter — whose own papers or advertisements might carry the lot plan with the street names on it.",
    possiblySameAs: null, aliases: []
  },

  "lawrence": {
    spellings: [{ forms: ["Lawrence Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "extensive",
    disputed: false,
    note: "Lettered on the E. B. Millar Tract, recorded Jan. 25, 1887 (documents/mr013-091), and still Lawrence Street today. Nothing found says who or what it was named for.",
    internalNote: "Moved from names-new.js 2026-09-15; second pass, same result as the 2026-07 Arts District batch — hence `extensive`. NOT COVERED BY KINES: ?s=Lawrence returns five pages (Paljay Ave, Bohlig Rd, Hadley St, Cardiff Ave, Schoenborn St), none this street and none downtown. Zero posts on Los Angeles Revisited; absent from Garrigues. See `channing-st` for what is now known about E. B. Millar, and for why the Boston-set reading of this sheet — which would make this street Lawrence, Massachusetts, or Captain James Lawrence — is recorded as a hypothesis rather than acted on.",
    possiblySameAs: null, aliases: []
  },

  "warren-st-arts-district": {
    spellings: [{ forms: ["Warren Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "Los Angeles Herald, Oct. 11, 1888 — the special committee’s street-name list: “Warren St., in S. part of city, changed to Decatur St.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18881011.1.3" },
      { title: "Los Angeles Herald, Feb. 5, 1887 — “For Sale. The E. B. Millar Property”, 26 lots bounded by Seventh Street, Alameda St. and Lemon St., “first-class vineyard”, “Just near the famous Wolfskill Orchard”; agents Byram & Poindexter, 27 W. First St.",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18870205.1.4" }
    ],
    basis: "none",
    searched: "extensive",
    disputed: false,
    note: "Lettered on the E. B. Millar Tract, recorded Jan. 25, 1887 (documents/mr013-091), along what is now Decatur Street. The city council’s street-name committee proposed changing it to Decatur Street in October 1888, twenty-one months after the tract was recorded. Nothing found says who or what Warren was named for.",
    internalNote: "Moved from names-new.js 2026-09-15, first pass on this name, but a thorough one — Kines's thirteen result pages for Warren read through, Garrigues checked, two false matches run down and the successor identified — so `extensive`, to stop anyone re-running it. ★ IT BECAME DECATUR: the corridor this sheet letters Warren St. is the one Tract No. 1836 letters DECATUR ST. in May 1913 (documents/tr0023-054c), so Warren gave way to Decatur somewhere in those 26 years and `decatur-st` is its successor. ★★ AND AS OF 2026-09-17 IT IS SOURCED. documents/lah-1888-10-11, now transcribed in full, carries “Warren St., in S. part of city, changed to Decatur St.” The renaming was an inference from the alignment when this note was written; it is now a line in the record, and the date collapses from “somewhere in those 26 years” to October 1888. ⚠ It is a COMMITTEE PROPOSAL, not an instrument — several lines in that list did not survive into Ordinance No. 48 — so what is established is that the council intended the change in Oct. 1888 and that Decatur was on the corridor by 1913. The subdivider of Tract No. 1836 is no longer the obvious next question; Ordinance No. 48 is. ★ THE TRACT IS CORROBORATED TOO: a Herald advertisement of Feb. 5, 1887, eleven days after the sheet was recorded, offers “The E. B. Millar Property” as 26 lots bounded by SEVENTH STREET, ALAMEDA ST. and LEMON ST. That independently confirms this project’s alignment of the tract’s eastern boundary on Lemon Street, which had rested on the sheet alone. ⚠ TWO FALSE MATCHES: a Warren Street survives in 90033 (Lincoln Heights), and El Sereno's Warwick Avenue “was originally called Warren Avenue when it was laid out on the Navarro tract in 1908” per Kines — neither is this street. NOT COVERED BY KINES (?s=Warren returns thirteen pages, none of them this one); absent from Garrigues. See `channing-st` for E. B. Millar and the Boston-set hypothesis.",
    possiblySameAs: null, aliases: []
  },

  "decatur-st": {
    spellings: [{ forms: ["Decatur Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "Los Angeles Herald, Oct. 11, 1888 — the special committee’s street-name list: “Warren St., in S. part of city, changed to Decatur St.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18881011.1.3" }
    ],
    basis: "none",
    searched: "extensive",
    disputed: false,
    note: "Lettered on Tract No. 1836, recorded May 23, 1913 (documents/tr0023-054c), east of Alameda near 7th, and still Decatur Street today. The same corridor was lettered Warren Street on the E. B. Millar Tract of 1887, and the city council’s street-name committee proposed the change from Warren to Decatur in October 1888. Nothing found says who or what Decatur was.",
    internalNote: "Moved from names-new.js 2026-09-15; second pass, same result as the 2026-07 Arts District batch. ⚠ THE STEPHEN DECATUR GUESS IS DROPPED, and deliberately NOT recorded in `refuted`: the 2026-07 note floated the naval hero (1779–1820) as “a common namesake for American streets of this name”, and two passes have found nothing tying this street to him or to any Decatur city. Nothing killed the candidate; there was simply never anything under it, and `refuted` is for leads that were pursued and died. NOT COVERED BY KINES — /street/decatur-street/ is a 404 and ?s=Decatur returns one unrelated North Hollywood page, so the absence is now verified rather than assumed. Absent from Garrigues, which for his list is positive evidence of continuity since 1903, not a gap. ★★ THE NAMING EVENT IS NOW DATED, 2026-09-17: documents/lah-1888-10-11 carries “Warren St., in S. part of city, changed to Decatur St.” The name arrives in Oct. 1888, not “somewhere between 1887 and 1913”, and the subdivider of Tract No. 1836 is no longer the person to identify — the 1888 council’s street-name committee is. ⚠ That is a committee PROPOSAL; Ordinance No. 48 of May 1889 would confirm it. ★ AND THE CONTEXT ARGUES AGAINST THERE BEING A NAMESAKE AT ALL. Read in its own column, this line sits in the duplicate cull, where the committee is disposing of two Warrens at once — the other becomes Putnam, in Ling’s Addition — by reaching for replacement names off a shelf. Its neighbours on that shelf are Putnam, Cushing, Farragut, Sheridan, Sherman, McPherson, Quebec, Concord, Hartford and Dartmouth. Decatur belongs to a batch of American naval, military and New England names chosen to be UNUSED rather than to commemorate anything local. That does not prove Stephen Decatur was not in the committee’s mind, but it explains why no local connection has ever turned up, and it is the reason to stop looking for one.",
    possiblySameAs: null, aliases: []
  },

  // ---- F. B. Wilde's Coronel Tract subdivision of 1885 --------------------

  "wilde-st": {
    spellings: [{ forms: ["Wilde Street"] }],
    namedAfter: "{{F. B. Wilde}}, for whose subdivision the plat that first letters this street is titled — the man himself is untraced",
    namedAfterLink: null,
    categories: ["landowner"],
    sources: [],
    basis: "eponymous",
    disputed: false,
    note: "Lettered on F. B. Wilde's Subdivision of a Part of the Coronel Tract, recorded Oct. 17, 1885 (documents/mr055-081), and on two later sheets down to 1945; still Wilde Street today, near Central Avenue and 4th Place. The plat is titled for its subdivider, which is where the name comes from. Who he was is not documented in any source checked.",
    internalNote: "Moved from names-new.js 2026-09-15. The shape is `parker-drive`'s exactly — the subdivision's own title is the evidence, it is self-documenting, and the man is unidentified — so `eponymous` with `landowner`, and a namedAfter that names him without pretending to place him. CONTEXT WORTH KEEPING: the ground is Antonio Franco Coronel's, and Wilde also appears on Wilde and Strong's Subdivision of the Frank Sabichi Tract (M.R. 66-64, the sheet behind `agatha` and `gladys-ave`) — Sabichi married Magdalena Wolfskill and Coronel was his uncle — so Wilde was an active subdivider working that one family's land with a partner named Strong. NOT COVERED BY KINES (/street/wilde-street/ is a 404; ?s=Wilde returns eight unrelated streets), zero posts on Los Angeles Revisited, absent from Garrigues, and neither Guinn 1915 nor Newmark has him: their only Wilde is Charles L. Wilde, an 1850s–60s city clerk, with no evident connection. NEXT STEP: CDNC for “F. B. Wilde” and “Wilde & Strong”, 1885–1890 — boom-era real-estate columns name subdividers routinely, and that is a browser job.",
    possiblySameAs: null, aliases: []
  },

  "easton": {
    spellings: [{ forms: ["Easton Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on F. B. Wilde's Subdivision of a Part of the Coronel Tract, recorded Oct. 17, 1885 (documents/mr055-081), and again on the Industrial Tract of 1904 and Power Plant Tract No. 1 of 1906, along what is now Industrial Street. On the 1906 sheet the printed “EASTON ST.” carries a handwritten “Industrial” beside it with an ordinance number — the renaming recorded on the face of the map.",
    internalNote: "Moved from names-new.js 2026-09-15. Coined on the same sheet as `wilde-st`, which is titled for its subdivider — and the sheet's OTHER coined name is `kohler`, Charles Kohler (1830–1887), an identified man. So Wilde's plat names one street for himself and at least one for somebody else in his circle, which makes an associate the first thing to look for here; a place or a family member are equally open. Nothing found: no Kines page (?s=Easton returns Darlington Ave and Waltonia Dr only), zero posts on Los Angeles Revisited, absent from Garrigues. The only modern Easton Street in Los Angeles is in 90022, East Los Angeles, and is a different street. ⚠ CHASED AND DROPPED, recorded so nobody chases it twice: the San Francisco auction house Easton, Eldridge & Co., who ran boom-era California subdivision sales — plausible in shape, with nothing whatever connecting them to this sheet. ★ THE ORDINANCE NUMBER pencilled beside “Industrial” on documents/tr0009-075 is the renaming instrument, and it is sitting in this corpus unread: the row's note records that a number is there but not what it is. Reading it off the scan would date Easton → Industrial exactly, and is probably the cheapest primary anchor available anywhere in this batch.",
    possiblySameAs: null, aliases: []
  },

  // ---- Dr. F. P. Howard's Bliss Tract of 1886 -----------------------------
  // One Kines paragraph, filed under Colyton Street, accounts for four of this
  // sheet's names: Colyton and Seaton for two Devon towns three miles apart,
  // Huber and Carolina for Howard's wife Caroline Huber. `huber-st` and
  // `hewitt` already cite it. Poplar and Palmetto are the two it does not
  // explain, and they are the sheet's two plant names.

  "carolina-arts-district": {
    spellings: [{ forms: ["Carolina Street"] }],
    namedAfter: "Most likely {{Caroline Howard (née Huber)}}, wife of the tract’s subdivider Dr. Frederick Preston Howard (1835–1900): Kines names Carolina Street and Huber Street together on Howard’s 1886 tract and adds that his wife was born Caroline Huber",
    namedAfterLink: null,
    namedAfterApproved: "Not documented; most likely {{Caroline Howard (née Huber)}}, wife of the tract's subdivider Dr. Frederick Preston Howard (1835–1900) — Carolina and Huber Street would be the same woman, named a block apart on one tract",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person","family"],
    sources: [
      { title: "L.A. Street Names: Colyton Street — “Dr. Howard's tract also included Huber Street (now part of 4th Street) and Carolina Street (now Hewitt Street): his wife was born Caroline Huber.”",
        url: "https://lastreetnames.com/street/colyton-street/" },
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “Carolina St., bet. Palmetto & E. 4th St., is part of S. Hewitt St. (13)”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "attested",
    sharesWarrantWith: ["huber-st"],
    disputed: false,
    note: "Named in 1886 on F. P. Howard & Co.'s Subdivision of the Bliss Tract (documents/mr012-042), between Palmetto and 4th Street, and still lettered Carolina on the Industrial Center Tract of 1907 (documents/tr0012-101). It was later absorbed into South Hewitt Street, which the modern corridor carries.",
    internalNote: "Moved from names-new.js 2026-09-15. ⚠ KINES DOES NOT QUITE SAY IT. His sentence lists the two streets and then gives the wife's maiden name; the naming inference is the reader's, and it is a pointed juxtaposition rather than an assertion — hence “most likely”, which is also how `huber-st` words the same claim, and the two should stay worded alike. The evidence is that one sentence of his, and it sits on the Colyton Street page rather than on a page of its own — which is why searching his site for Hewitt, not for Huber, is what found it (see `huber-st`). That single sentence carries four entities: this one, `huber-st`, `colyton` and `seaton`; sharesWarrantWith points at `huber-st`, which already cited it, so a count of what we know does not add the same sentence twice. Garrigues corroborates the outcome independently. ⚠ See `hewitt`, whose own namesake is still unknown and whose note carries the chronology problem this pair creates: Hewitt is lettered north of 4th in 1871, fifteen years before Carolina exists to the south, so Hewitt spread onto Carolina's ground rather than the reverse." +
      " ★ 2026-09-21: namedAfter reworded to drop “Not documented”, which contradicted `attested` and the Kines sentence in sources; “Most likely” stays for the reason given above, and `huber-st` was reworded to match.",
    possiblySameAs: null,
    aliases: []
  },

  "colyton": {
    spellings: [{ forms: ["Colyton Street"] }],
    namedAfter: "{{Colyton}}, Devon, a town on the River Coly three miles from Seaton — Dr. Frederick Preston Howard, who platted the street, was born in Devon",
    namedAfterLink: "https://en.wikipedia.org/wiki/Colyton",
    namedAfterApproved: "{{Colyton}}, Devon, a town on the River Coly three miles from Seaton — Dr. Frederick Preston Howard, who platted the street, was born in Devon",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["place"],
    sources: [
      { title: "L.A. Street Names: Colyton Street — “There could only be one source for this street's name: Colyton, Devon, England, a small town next to the River Coly… Both byways were named in 1886 on a tract owned by Dr. Frederick Preston Howard (1835-1900), who happened to have been born in Devon.”",
        url: "https://lastreetnames.com/street/colyton-street/" }
    ],
    basis: "attested",
    sharesWarrantWith: ["seaton"],
    disputed: false,
    note: "Named in 1886 on F. P. Howard & Co.'s Subdivision of the Bliss Tract (documents/mr012-042), one block east of Seaton Street and named the same year on the same sheet, for a town three miles from Seaton's. Howard was born in Devon; no record has been found proving he came from the Colyton and Seaton area itself.",
    internalNote: "Moved from names-new.js 2026-09-15, carrying the research the legacy streets-data.js already held; the page was re-checked and is live. Kines's own hedge is worth preserving rather than smoothing away: “Unfortunately I haven't found any records that could prove he specifically came from the Colyton/Seaton area, but one can assume.” The TOWN attribution is flat — “There could only be one source for this street's name” — and only the reason for choosing it is the assumption. ⚠ THE COLYTON AND SEATON PAGES SERVE THE SAME ARTICLE TEXT at two URLs, verified by two fetches returning character-identical paragraphs, so citing both is citing one claim — hence sharesWarrantWith. The category is `place` alone: `borrowed` in this vocabulary means a street in another city, and Colyton is a town, so the legacy pair `place, borrowed` was wrong on the current tree.",
    possiblySameAs: null,
    aliases: []
  },

  "seaton": {
    spellings: [{ forms: ["Seaton Street"] }],
    namedAfter: "{{Seaton}}, Devon, the seaside town three miles from Colyton — Dr. Frederick Preston Howard, who platted the street, was born in Devon",
    namedAfterLink: "https://en.wikipedia.org/wiki/Seaton,_Devon",
    namedAfterApproved: "{{Seaton}}, Devon, the seaside town three miles from Colyton — Dr. Frederick Preston Howard, who platted the street, was born in Devon",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["place"],
    sources: [
      { title: "L.A. Street Names: Seaton Street — Colyton “happens to be just three miles away from the larger seaside town of Seaton – which must then be the inspiration for L.A.'s Seaton Street, one block west of Colyton Street.”",
        url: "https://lastreetnames.com/street/seaton-street/" }
    ],
    basis: "attested",
    sharesWarrantWith: ["colyton"],
    disputed: false,
    note: "Named in 1886 on F. P. Howard & Co.'s Subdivision of the Bliss Tract (documents/mr012-042), one block west of Colyton Street and named the same year on the same sheet, for the larger town three miles from Colyton.",
    internalNote: "Moved from names-new.js 2026-09-15, carrying the research the legacy streets-data.js already held; the page was re-checked and is live. ⚠ It serves the SAME article text as the Colyton page, character for character — one claim at two URLs — so the warrant is shared and not doubled. Note also that Kines reaches Seaton by inference from Colyton (“which must then be the inspiration”), not from a separate record: Colyton is the anchored end of the pair. The category is `place` alone; see `colyton` on why the legacy `borrowed` tag was dropped.",
    possiblySameAs: null,
    aliases: []
  },

  "palmetto": {
    spellings: [{ forms: ["Palmetto Street"] }],
    namedAfter: "{{The palmetto}} palm — nothing documents the choice",
    namedAfterLink: "https://en.wikipedia.org/wiki/Sabal",
    categories: ["tree"],
    sources: [
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “Palmetto St., bet. the tracks & L.A. River, is part of E. 5th St. (13)”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "lexical",
    refuted: [
      { candidate: "South Carolina, the Palmetto State — pairing with Carolina Street on the same sheet",
        killedBy: "Carolina is the subdivider's wife Caroline Huber, not the state, and the Hubers were the Kentucky-born children of German immigrants, with no South Carolina connection",
        kind: "namesake" }
    ],
    disputed: false,
    note: "Lettered on F. P. Howard & Co.'s Subdivision of the Bliss Tract, recorded Dec. 6, 1886 (documents/mr012-042), and on six later sheets down to 1966; still Palmetto Street today, except at its eastern end between the railroad tracks and the river, which was absorbed into East 5th Street. The Bliss Tract sheet notes that “Palmetto St as herein shown is 30 feet wide and is wholly within the Bliss Tract”.",
    internalNote: "Moved from names-new.js 2026-09-15, after a third pass. ⚠ THE SOUTH CAROLINA READING IS DEAD and is recorded in `refuted` so it is not revived: Palmetto beside Carolina on one sheet is the obvious pairing, and it fails twice over — Kines derives Carolina from Howard's wife Caroline Huber, not from the state, and the Hubers were German immigrants' children from Jefferson County, Kentucky (Find a Grave's memorial for Caroline's sister Emeline Huber Childs gives the birthplace and the parents, Joseph and Apolonia Huber, both born in Germany). So there is no state on the sheet for Palmetto to pair with. ★ WHAT IS ON THE SHEET is `poplar-st`, whose earliest lettering this also is and which is equally unexplained — two plant names coined together. That is NOT enough to lift the grade: §3.1's `inferred` wants an anchor that is independently sourced, and a second unexplained plant name is not one, while `pattern` wants three. It stays `lexical`, and the pairing is recorded here as the thing to test if a third plant name turns up on Howard's ground. ★ THE OTHER LEAD IS THE SHEET'S OWN ANNOTATION: “wholly within the Bliss Tract” reads as Howard describing a street that was already on the ground rather than one he was laying out — which would explain why Palmetto is the odd name out on a sheet whose others are all accounted for. That is a reading of the annotation, not a source's claim, and it moves the question onto Bliss, who is untraced (?s=Bliss returns two false positives, and no O. H. Bliss turns up in any reachable source). The palmetto itself is graded `lexical` on the `olive` precedent — the word names one thing and nothing says why it was chosen here. NOT COVERED BY KINES, verified against his whole DTLA index (42 entries over three pages) rather than by guessing URLs.",
    possiblySameAs: null, aliases: []
  },

  // ---- the industrial pocket east of Alameda ------------------------------

  "mateo": {
    spellings: [{ forms: ["Mateo Street"] }],
    namedAfter: "{{Matthew Keller}} (c. 1811–1881), the Irish-born shopkeeper, vintner and councilman known by the Spanish honorific “Don Mateo”, whose Rising Sun Vineyard lay just west of the street",
    namedAfterLink: "https://en.wikipedia.org/wiki/Matthew_Keller",
    namedAfterApproved: "{{Matthew Keller}} (c. 1811–1881), the Irish-born shopkeeper, vintner and councilman known by the Spanish honorific “Don Mateo”, whose Rising Sun Vineyard lay just west of the street",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person","landowner"],
    sources: [
      { title: "L.A. Street Names: Mateo Street — “Matthew Keller (c. 1811-1881), shopkeeper, vintner, and councilman, was known by the Spanish honorary ‘Don Mateo’”, and his “Rising Sun Vineyard was located due west of present-day Mateo Street, named in his memory in 1886”",
        url: "https://lastreetnames.com/street/mateo-street/" },
      { title: "Los Angeles Revisited: Downtown's Mateo Street & Keller Street — “Mateo Street was named for an Irishman Mathew Keller (1811-1881) and his vineyard near this street.”",
        url: "https://losangelesrevisited.blogspot.com/2011/02/downtowns-mateo-street-keller-street.html" }
    ],
    basis: "attested",
    disputed: false,
    note: "Named in memory of the vintner whose Rising Sun Vineyard covered the ground just west of the street — in 1886, on Kines's account, five years after Keller's death. It is the best-attested name in the warehouse pocket, lettered from the Wingerter Tract of Mar. 1887 down to Tract No. 10542 of 1928. Keller also owned Rancho Topanga Malibu, sold by his son to the Rindge family in 1892.",
    internalNote: "Moved from names-new.js 2026-09-15, carrying the research the legacy streets-data.js already held; both the Kines and Los Angeles Revisited pages were re-checked and are live. The blog spells him Mathew, Kines Matthew. ⚠ THE YEAR: Kines says the street was named in 1886; the earliest sheet in this corpus lettering it is the Wingerter Tract of Mar. 29, 1887 (nine documents letter it in all), so the corpus can only show “by 1887” and the 1886 is his, not ours. An earlier draft of this entry quoted him as writing “named by 1887”, which he does not — corrected 2026-09-15. `landowner` rather than `alive`: the vineyard adjoined the street rather than underlying it, which is `messer-street`'s shape, and Keller died in 1881, six years before the earliest sheet here letters the name — so the naming is posthumous on this evidence and `alive` would be wrong. Keller Street, north of the Arts District, is the same man and will want its own entity when that ground is encoded; research-leads.md holds the Los Angeles Revisited source for it. ⚠ Mateo is also the street the 1896 renaming touched: Ordinance No. 3829 wrote “Mateo, or Shafer, street” and made that stretch Molino — see `molino-st`.",
    possiblySameAs: null,
    aliases: []
  },

  "industrial-st": {
    spellings: [{ forms: ["Industrial Street"] }],
    namedAfter: "The industrial district east of downtown that the street was platted into",
    namedAfterLink: null,
    categories: ["descriptive"],
    sources: [
      { title: "SurveyLA, Industrial Development 1850–1980 (historic context statement) — “As early as 1892, the Los Angeles Times was running editorials in favor of creating ‘industrial districts’ where factories could be built without brooking complaints”; “In 1906, the City established the first industrial district in the city.” and “The district was located in a likely strip of land that paralleled the Salt Lake, Southern Pacific, and Santa Fe Railroads east of Downtown.”",
        url: "https://planning.lacity.gov/odocument/ad40500b-cf5a-436e-8c80-a81606544c01/IndustrialDevelopment_1850-1980.pdf" }
    ],
    basis: "lexical",
    disputed: false,
    note: "Lettered on the Industrial Tract, recorded Mar. 15, 1904 (documents/tr0005-056a), and on two later sheets; still Industrial Street today, and the modern street also carries the older Easton Street corridor to its west. The idea the name comes from was already in public circulation: the Los Angeles Times was calling for industrial districts as early as 1892, and in 1906 the City established its first one on the strip beside the Salt Lake, Southern Pacific and Santa Fe railroads east of downtown — the ground this tract sits on.",
    internalNote: "Moved from names-new.js 2026-09-15. ★ THE SOURCING IS UPGRADED, which was the point of the pass: the legacy entry called this “descriptive of the surrounding warehouse and manufacturing district” and cited only the Wikipedia Arts District page, which says nothing of the kind. SurveyLA's industrial context statement dates the idea instead, and the interesting result is the ORDER — the 1904 tract named itself for something already in civic circulation but not yet official, two years before the City designated the district. ⚠ GRADED `lexical`, NOT `intrinsic`, and the SurveyLA find is exactly why: §3.1 says that if some particular institution might yet be found, the value is `lexical` — and there is one, a district the City designated in 1906, two years AFTER this street was lettered. So the word's meaning is what we have, and which of the district, the tract and the street named which is still open. The 1906 date is kept in the note and out of `namedAfter`, so the origin line does not claim a referent that postdates the naming. NOT COVERED BY KINES, verified against his whole DTLA index; absent from Garrigues, so the name has not changed since the 1903 map.",
    possiblySameAs: null,
    aliases: []
  },

  "factory-place": {
    spellings: [{ forms: ["Factory Place"] }],
    namedAfter: "The {{factories}} of the industrial district it was platted into — no source states the occasion",
    namedAfterLink: "https://en.wikipedia.org/wiki/Factory",
    categories: ["descriptive"],
    sources: [],
    basis: "inferred",
    sharesWarrantWith: ["industrial-st"],
    disputed: false,
    note: "Lettered on the Industrial Center Tract, recorded Apr. 11, 1907 (documents/tr0012-101), and still Factory Place today.",
    internalNote: "Moved from names-new.js 2026-09-15; second pass, and still no source states why it is called Factory Place. Graded `inferred` rather than `intrinsic`, which is the difference between this and `industrial-st`: the anchor is the tract's own title, Industrial Center, which is independently on the document — but the buildings that make the name obvious today date to the 1920s, so what a person standing there in 1907 would have seen is not established, and something is left over. The 2026-07 entry flagged the descriptive reading as speculation; this states it and lets the grade carry the hedge. ⚠ THE BUILDING HISTORY IS OUT: the 2026-07 note had 1300 and 1308 Factory Place beginning as a smoked-fish plant and a stationery warehouse and converting to artists' lofts in 1981. The complex's own site says something narrower — ONE building, “this old paper stationery storage warehouse became a smoked fish facility”, bought in 1981 and converted to creative office in 2009, with 1308 not mentioned. It was a 2020s building history either way, it justified nothing about a 1907 naming, and §3's schema wants `sources` to carry what justifies the ORIGIN claim — so it is dropped rather than corrected in place. NOT COVERED BY KINES, verified against his whole DTLA index. ⚠ The Industrial Center Tract's subdivider is NOT FOUND and the phrase has no indexed occurrence on the open web — archive.org returns numFound 0. That sheet's title block would probably settle Factory Place, Mill and Molino together, since all three are lettered on it, and it is a Kenny download.",
    possiblySameAs: null, aliases: []
  },

  "mill-st-arts-district": {
    spellings: [{ forms: ["Mill Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "extensive",
    disputed: false,
    note: "Lettered on the Industrial Tract of Mar. 1904 (documents/tr0005-056a) and on four later sheets; still Mill Street today. No mill on or near it is documented.",
    internalNote: "Moved from names-new.js 2026-09-15; second pass, same result as the 2026-07 Arts District batch. ⚠ THE ZANJA-GRISTMILL GUESS IS DROPPED: the 2026-07 note floated one of early Los Angeles's zanja-powered mills, and nothing ties this street to any mill — no gristmill, planing mill or milling company found east of Alameda, the searches surfacing only Capitol Milling on North Spring Street and El Molino Viejo in San Marino, neither relevant. ★ A CHRONOLOGY WORTH HOLDING: `molino-st`, the Spanish word for the same thing three blocks away, was fixed by Ordinance No. 3829 on Aug. 31, 1896, eight years before Mill Street's earliest lettering here — so if the two are related, the English name is the ECHO and the Industrial Tract made it, not the council. That reverses the 2026-07 note's framing, and it has a hole: Mill's absence from Garrigues means only that the name did not change between 1903 and 2002, not that the street was missing from the 1903 map, so Mill could predate 1904 and the order could flip back. The 1903 Chamber of Commerce map settles it in one look. NOT COVERED BY KINES, verified against his whole DTLA index; zero posts on Los Angeles Revisited.",
    possiblySameAs: null, aliases: []
  },

  "molino-st": {
    spellings: [{ forms: ["Molino Street"] }],
    namedAfter: "{{Molino}}, Spanish for “mill” — the council's choice in 1896, with no mill on or near the street documented",
    namedAfterLink: "https://en.wikipedia.org/wiki/Mill_(grinding)",
    categories: ["object"],
    sources: [
      { title: "Los Angeles Herald, Aug. 11, 1896 — the earlier ordinance proposing “Shafer” for the same stretch",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18960811.1.5" },
      { title: "L.A. History Archive, East of Alameda timeline — the North Ontario Packing Company's building at 508 Molino Street caught fire in 1905",
        url: "https://lahistoryarchive.org/resources/Alameda_East/timeline.html" }
    ],
    basis: "lexical",
    disputed: false,
    note: "The name arrived by Council action rather than from a subdivider: Ordinance No. 3829, adopted Aug. 31, 1896, renamed this stretch Molino, three weeks after an Aug. 10 ordinance had proposed “Shafer” for the same ground — the later ordinance settling the matter by fiat, writing “Mateo, or Shafer, street”. It was in use by 1905, when a packing-house fire at 508 Molino Street was reported, and it is lettered on the Industrial Center Tract of 1907 (documents/tr0012-101). Why the council chose the Spanish word for “mill” is not documented.",
    internalNote: "Moved from names-new.js 2026-09-15, and upgraded from the legacy entry's flat “speculation only”: the word determinately names a mill, which is `lexical`'s whole content, and the grade now carries the hedge that the prose used to. ⚠ CATEGORY TO REVIEW: a mill is neither an organism nor a landform, so `object` is the nearest node the tree offers — the same gap `adobe` opened when `material` was added. If Kenny wants a finer node, `tool` (“a tool or a machine”) is the candidate. NOTHING FOUND on the council's reasoning: no committee report, no Herald coverage of the Aug.–Sept. 1896 renaming beyond the two documents this corpus already holds, no historian's account. Google Books, the one remaining route to 1890s municipal reports and compiled ordinance volumes, returned HTTP 429 on every attempt across two sessions and is worth retrying later. See `mill-st-arts-district` for the chronology the two names make together. NOT COVERED BY KINES, verified against his whole DTLA index; zero posts on Los Angeles Revisited.",
    possiblySameAs: null, aliases: []
  },

  "mimosa-st": {
    spellings: [{ forms: ["Mimosa Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “Mimosa St., bet. E. 6th & Jesse St., is Imperial St.”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on Tract No. 1687, recorded Apr. 15, 1912 (documents/tr0020-053b), along what is now Imperial Street, and already standing on the city map of 1903. “Mimosa” names three different plants in ordinary use — the sensitive plants of the genus Mimosa, the silk tree grown as an ornamental, and the florist's acacia — and nothing on the sheet or off it says which was meant.",
    internalNote: "Moved from names-new.js 2026-09-15. ⚠ TRACT NO. 1687 DID NOT COIN THIS NAME — it re-lettered a street already on the 1903 map — so the row's scope should not claim an origin. The Huntington's Solano-Reeve survey collection holds an undated item located “Mimosa St. to Santa Fe Ave., Seventh St.”, consistent with a 19th-century Mimosa. ★ THIS BEARS ON `palm-st-arts-district`, whose note says “When it became Imperial Street, and why, is not researched”: Palm ran along modern Imperial, Mimosa was on the same corridor by 1903, and Imperial came later — so the sequence looks like Palm (1886, Goodwin Tract) → Mimosa (by 1903) → Imperial, and Palm's missing successor is probably Mimosa rather than Imperial. Logged in research-leads.md and deliberately NOT written into Palm's own entry, because nothing yet dates either step and the two corridors have not been checked against each other block by block. ⚠ GRADED `none`, NOT `lexical`, on the `florida-st` and `virgin` precedent rather than `olive`'s: §3.1's test for `lexical` is that the word names ONE thing determinately enough to link, and “mimosa” names three plants — Mimosa the genus, Albizia julibrissin the ornamental silk tree, and Acacia dealbata the florist's mimosa. A draft of this entry linked the genus, which is almost certainly the wrong one of the three for a street tree. Nothing on this ground chooses between them, so there is no referent to write. NOT COVERED BY KINES (?s=Mimosa returns nothing at all); zero posts on Los Angeles Revisited; Tract 1687's subdivider is not indexed anywhere on the web and is a question for the sheet's title block.",
    possiblySameAs: null, aliases: []
  },

  // ---- and two on their own ----------------------------------------------

  "belmont-kincaid": {
    spellings: [{ forms: ["Belmont Avenue"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "Los Angeles Herald, Oct. 11, 1888 — the special committee’s street-name list: “Belmont Ave., from Pico to Eleventh St., changed to Trenton St.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18881011.1.3" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on Kincaid's Tract, recorded July 24, 1886 (documents/mr010-030), on a north-south corridor between the tract's two blocks of numbered lots, around 11th and 12th east of Figueroa. No modern street follows it.",
    internalNote: "Moved from names-new.js 2026-09-15. ⚠ NOT modern Belmont Avenue, which runs two kilometres north in Crown Hill and is the successor of Aztec Avenue (`aztec-avenue`) — different ground, no propagation, separate entities by §3's default. ⚠ THE ID CARRIES THE DISAMBIGUATION ON PURPOSE. It was minted as the bare `belmont`, which the Crown Hill Belmont will need when that lineage is encoded; Kenny renamed it to `belmont-kincaid` on 2026-09-16, following `state-street` → `state-colton`. NO ALIAS was left behind — this is a rename, not a merge, and `aliases` is for ids folded INTO an entity — so the one document row that pointed at `belmont` (documents/mr010-030) was repointed in the same change. NOTHING FOUND on the namesake: absent from Garrigues entirely (the whole B run was read and there is no Belmont), no Kines page, nothing on Los Angeles Revisited, and Kincaid is equally untraced (?s=Kincaid returns nothing). The likeliest fate, and this is inference, is obliteration rather than renaming: its neighbours on that block — Bryan, Denver and Sentous Streets — are all recorded by Garrigues as “under the 110”. ★ WHY THIS IS `partial` AND NOT `extensive`: there are now FOUR accounts of where a Belmont came from and none is settled. The Herald of Jan. 4, 1887 reports “Texas street to Belmont avenue” adopted (documents/lah-1887-01-04); the Oct. 1888 committee list has “Aztec Ave. changed to Girard St.” where Kines has Aztec becoming Belmont (documents/lah-1888-10-11); Kines's own account is the third; and this 1886 sheet is now a fourth, six months earlier than the Texas item. Whether any of them is this street is exactly the open question, and it is live. ★ A NEW SIGHTING AND A POSSIBLE SUCCESSOR, 2026-09-17: documents/lah-1888-10-11 carries “Belmont Ave., from Pico to Eleventh St., changed to Trenton St.” ⚠ THE GROUND IS THE QUESTION. This entity sits on Kincaid’s Tract around 11th and 12th east of Figueroa, which is within a block of the stretch the committee names, and the 1888 line is the only qualified-by-extent Belmont in the list. If they are the same street, TRENTON is this entity’s successor and the corpus gains a date; if not, there was a third Belmont in 1888 besides this one and the Crown Hill one. Kincaid’s corridor runs north-south and the committee’s runs “from Pico to Eleventh”, which is also north-south, so they are at least compatible. Worth ten minutes with the sheet before anyone treats it as settled.",
    possiblySameAs: null, aliases: []
  },

  "market-st": {
    spellings: [{ forms: ["Market Street"] }],
    namedAfter: "{{West Market Street}}, a short street from Main to Spring that this one was renamed to match — J. M. Guinn, who sat on the city's street-naming commission, called the name meaningless",
    namedAfterLink: null,
    categories: ["place"],
    sources: [
      { title: "J. M. Guinn, “The Passing of Our Historic Street Names,” Annual Publication of the Historical Society of Southern California v.9 (1912–13) — “The meaningless name of East Market street was recently conferred upon it to connect it with West Market — a little tag of a street extending from Main to Spring street”",
        url: "https://www.jstor.org/stable/41168896" },
      { title: "Los Angeles Revisited: Beneath Parker Center — “Market Street's name came about through a petition filed in July of 1904 by the merchants along North Main Street”; “The City Council approved changing out Requena to Market”; “Before that, the original length of the street was called Libertad.”",
        url: "https://losangelesrevisited.blogspot.com/2016/06/beneath-parker-center-paris-inn-cafe.html" },
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “Market St. is under the City Hall”, listed separately from “Requeña St. is under the City Hall & Parker Center”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "attested",
    disputed: false,
    note: "A short street between Main and San Pedro, on the ground now under City Hall. It was Calle Libertad, then Requena Street, and became East Market Street after a petition filed in July 1904 by the merchants along North Main Street, which the City Council approved. The name was not taken from any market on the street: it was borrowed from West Market Street, a short street from Main to Spring, so that the two would match. It went with the clearance for the Civic Center: Los Angeles Revisited has it running only from Main to San Pedro by the 1950s and gone around the 1952 Parker Center groundbreaking. No sheet in this corpus letters it: the name is carried here by the record of the renaming rather than by a map.",
    internalNote: "Moved from names-new.js 2026-09-15. ★ THE MOTIVE IS NOW SOURCED, AND IT OVERTURNS THE FIRST READING. This entity was graded `inferred` on 2026-09-17 with a namedAfter about “the market trade of the North Main Street merchants”, reasoning from the petition. Guinn, writing within a decade and from inside the commission, says plainly that the name was “conferred upon it to connect it with West Market” — so the referent is another street, not a trade, and the earlier reading was wrong. Regraded `attested`. ⚠ West Market Street has no entity and is not in this corpus. This entity is the third name on a roadway whose second is `requena-street`, already in this file, and whose first, Libertad, has no entity yet. Graded `inferred` rather than `lexical` because the petition by merchants is an independently sourced anchor for reading the name as the trade rather than as a particular market house — and no market building on the street is documented. The parent map is confirmed from outside the corpus: Loyola Marymount catalogues “Subdivision of the property of Don Manuel Requena, February 1875”, surveyors Moore and Kelleher, bounded by First, Los Angeles, Commercial, Requena and Wilmington Streets. ⚠ TWO TRAPS. Kines DOES have a /street/market-street/ page and it is VENICE's Market Street, created in 1925 out of the former Altair Canal — wrong street entirely. And Garrigues flags a later Market Court “bet. 7th & 8th east of Central”, in the produce district, which is not this corridor. ✔ THE GUINN PAPER THAT THIS ENTRY ASKED FOR WAS OBTAINED by Kenny on 2026-09-17 and is now documents/guinn-1912. ⚠ NO SIGHTING: THIS ENTITY IS DELIBERATELY ROWLESS (2026-09-16). Its only sheet was Tract No. 1101 (M.B. 20-196), whose single row bound “Market St” to the modern TEMPLE STREET corridor with a null-null extent — and Kenny parked that document as `documents/_tr0020-196b` because it will not align: the only two streets on it are Market and San Pedro, both heavily renamed, so there is nothing stable to fit it against and the placement had already been moved several times. The prose above is therefore NOT waiting on a row; every claim in it comes from outside the corpus (Los Angeles Revisited for the July 1904 petition and the Libertad → Requena → Market sequence, Garrigues for Market and Requeña listed separately as “under the City Hall”), and none of it depended on the alignment. Do NOT re-mint this from a candidate list: `market-st` still appears in the tool-generated TASK.md and -streets.json of documents/mr002-526-p2 and documents/mr006-391, sourced from the parked sheet — those lists want regenerating. ★ WHAT WOULD UNPARK IT: any sheet lettering Market Street with a third street on it to fit against, or the 1903 Violé map. Until then the entity keeps the research and stays off the generated map, which is the honest place for it.",
    possiblySameAs: null, aliases: []
  },


  // ---- Prudent Beaudry's Park Tract ---------------------------------------
  // Kines settles this one outright, on the Centennial Street page rather than
  // under any street of its own: the Park tract is Prudent Beaudry's, and its
  // names are a deliberate patriotic-American set laid down by a French
  // Canadian — "along with Centennial Street, the Park tract also introduced
  // Custer, Boston, and Philadelphia streets… and extended Beaudry's earlier
  // Bunker Hill Avenue". That one sentence carries five entities.
  //
  // ⚠ DATE CONFLICT, unresolved: Kines dates these names to 1876; the recorded
  // sheet in this corpus (M.R. 7-26) is January 1885, and a dealer catalogue of
  // the printed map dates it c. 1884 with E. T. Wright as surveyor. The
  // likeliest reading is that 1885 is a re-recording of an 1876 layout, but
  // nothing checked says so. Where the two disagree the entities below say
  // "named in 1876 on Prudent Beaudry's Park tract" after Kines and let the
  // document dates speak for themselves.

  "boston-street": {
    spellings: [{ forms: ["Boston Street"] }],
    namedAfter: "{{Boston}} — one of a patriotic-American set Prudent Beaudry laid down on his Park tract, with Centennial, Custer and Philadelphia",
    namedAfterLink: "https://en.wikipedia.org/wiki/Boston",
    namedAfterApproved: "{{Boston}} — one of a patriotic-American set Prudent Beaudry laid down on his Park tract, with Centennial, Custer and Philadelphia",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["place"],
    sources: [
      { title: "L.A. Street Names: Centennial Street — “the proud French Canadian… often gave his streets names that would appeal to the patriotic American: along with Centennial Street, the Park tract also introduced Custer, Boston, and Philadelphia streets”",
        url: "https://lastreetnames.com/street/centennial-street/" },
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “Ionia St., bet. Edgeware Road & Boylston, is Boston St. (Echo Park dist., 26)”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "attested",
    sharesWarrantWith: ["centennial-ave","custer-ave","philadelphia-st"],
    disputed: false,
    note: "One of the patriotic-American names on Prudent Beaudry's Park tract (documents/mr007-026-p1). The modern Boston Street also absorbed Ionia Street, the Angeleno Heights name that ran between Edgeware Road and Boylston.",
    internalNote: "Moved from names-new.js 2026-09-17. The warrant is one Kines sentence on the CENTENNIAL page — he has no Boston Street page of his own — which names four Park tract streets at once; hence sharesWarrantWith across all four, so a count of what we know does not add the same sentence four times. Survives. See the section comment for the 1876-vs-1885 date conflict.",
    possiblySameAs: null,
    aliases: []
  },

  "centennial-ave": {
    spellings: [{ forms: ["Centennial Avenue"] }],
    namedAfter: "{{The United States Centennial}} of 1876 — the year Prudent Beaudry laid out his Park tract",
    namedAfterLink: "https://en.wikipedia.org/wiki/Centennial_Exposition",
    namedAfterApproved: "{{The United States Centennial}} of 1876 — the year Prudent Beaudry laid out his Park tract",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["event"],
    sources: [
      { title: "L.A. Street Names: Centennial Street — “Named in 1876, presumably to mark the United States Centennial, by Prudent Beaudry (c. 1819-1893) on his so-called Park tract.”",
        url: "https://lastreetnames.com/street/centennial-street/" }
    ],
    basis: "attested",
    sharesWarrantWith: ["boston-street","custer-ave","philadelphia-st"],
    disputed: false,
    note: "Named in 1876 on Prudent Beaudry's Park tract, to mark the centennial of the Declaration of Independence. Beaudry had just finished a two-year term as mayor of Los Angeles.",
    internalNote: "Moved from names-new.js 2026-09-17. Kines hedges with “presumably”, which is preserved as the reason this is `attested` rather than anything stronger — he asserts the naming and the year, and infers the occasion. This is the page the whole Park tract group rests on. `event` had no member before this; Olympic Boulevard carries it in the legacy data, so the node existed and now has a second occupant — worth telling Kenny, since site-config.js flags it as a category that may come to seem wrong." +
      " ⚠ 2026-09-21, DATE CONFLICT, UNRESOLVED (from the 2026-09-17 pass): Kines dates the Park tract names to 1876, but the Park tract sheet in this corpus, M.R. 7-26 (documents/mr007-026-p1, -p2), is January 1885, and a dealer’s catalogue of the printed sheet dates it c. 1884 with E. T. Wright as surveyor. The likeliest reading is that the 1885 filing re-records an 1876 layout, but nothing checked says so. Until something does, the 1876 in namedAfter and note is Kines’s date, not the corpus’s. The same caveat applies to the rest of the Park tract set (see sharesWarrantWith).",
    possiblySameAs: null,
    aliases: []
  },

  "custer-ave": {
    spellings: [{ forms: ["Custer Avenue"] }],
    namedAfter: "Probably {{George Armstrong Custer}} (1839–1876), killed at the Little Bighorn in the year the Park tract was laid out — one of a patriotic-American set, though no source says which Custer",
    namedAfterLink: "https://en.wikipedia.org/wiki/George_Armstrong_Custer",
    categories: ["person"],
    sources: [
      { title: "L.A. Street Names: Centennial Street — the Park tract “introduced Custer, Boston, and Philadelphia streets” among names “that would appeal to the patriotic American”",
        url: "https://lastreetnames.com/street/centennial-street/" }
    ],
    basis: "inferred",
    sharesWarrantWith: ["boston-street", "centennial-ave", "philadelphia-st"],
    disputed: false,
    note: "One of the patriotic-American names on Prudent Beaudry's Park tract (documents/mr007-026-p1).",
    internalNote: "Moved from names-new.js 2026-09-17. ⚠ KINES CONFIRMS THE STREET IS BEAUDRY'S AND PART OF THE SET, BUT NEVER SAYS WHO CUSTER WAS — he has no Custer page. Graded `inferred` rather than `guess` because the anchor is sourced and not just plausible: Kines dates the tract's names to 1876, which is the year of the Little Bighorn, and he frames the whole set as patriotic Americana. That is a date and a documented association, which is what §3.1 asks of `inferred`. It is still not an attestation. NOT COVERED BY KINES for the man; absent from Garrigues.",
    possiblySameAs: null, aliases: []
  },

  "philadelphia-st": {
    spellings: [{ forms: ["Philadelphia Street"] }],
    namedAfter: "{{Philadelphia}} — one of a patriotic-American set Prudent Beaudry laid down on his Park tract, with Boston, Bunker Hill, Centennial and Custer",
    namedAfterLink: "https://en.wikipedia.org/wiki/Philadelphia",
    namedAfterApproved: "{{Philadelphia}} — one of a patriotic-American set Prudent Beaudry laid down on his Park tract, with Boston, Bunker Hill, Centennial and Custer",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["place"],
    sources: [
      { title: "L.A. Street Names: Centennial Street — the Park tract “introduced Custer, Boston, and Philadelphia streets (the latter since erased by the 101 and/or 110 freeways)”",
        url: "https://lastreetnames.com/street/centennial-street/" }
    ],
    basis: "attested",
    sharesWarrantWith: ["boston-street","centennial-ave","custer-ave"],
    disputed: false,
    note: "One of the patriotic-American names on Prudent Beaudry's Park tract (documents/mr007-026-p1 and -p2). Kines has it erased by the 101 and 110 freeways.",
    internalNote: "Moved from names-new.js 2026-09-17. ⚠ TRAP: Garrigues's only Philadelphia line is a DIFFERENT street in Highland Park — “Philadelphia St., north of New York Ave. is part of Aldama St.” — do not attach it. Philadelphia and Boston together with Centennial make the 1876 occasion legible: the two cities of the Revolution and the centennial of it.",
    possiblySameAs: null,
    aliases: []
  },

  "bunker-hill-ave": {
    spellings: [{ forms: ["Bunker Hill Avenue"] }],
    namedAfter: "{{Bunker Hill}} in Boston, site of the 1775 battle — Prudent Beaudry named the avenue in 1873 on a tract atop the hill he had probably just named too",
    namedAfterLink: "https://en.wikipedia.org/wiki/Battle_of_Bunker_Hill",
    namedAfterApproved: "{{Bunker Hill}} in Boston, site of the 1775 battle — Prudent Beaudry named the avenue in 1873 on a tract atop the hill he had probably just named too",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["place"],
    sources: [
      { title: "L.A. Street Names: Bunker Hill Avenue — “In 1873, L.A. city councilman Prudent Beaudry, who would be mayor in a year, named Bunker Hill Avenue on a tract of his that was indeed located atop DTLA's Bunker Hill… L.A.'s Bunker Hill was indeed named after Boston's, the site of a famous 1775 Revolutionary War battle.”",
        url: "https://lastreetnames.com/street/bunker-hill-avenue/" }
    ],
    basis: "attested",
    disputed: false,
    note: "Named by Prudent Beaudry in 1873, first mentioned that December in a news article about his tract, and extended onto the Park tract a few years later. ⚠ The modern Bunker Hill Avenue is not on Bunker Hill at all: Beaudry's original stretch, from 2nd to 4th between Hope and Charity, went with the clearance of old Bunker Hill in the 1960s, and the surviving street in Chinatown was born as Montreal Street.",
    internalNote: "Moved from names-new.js 2026-09-17. ★ THIS ENTITY AND `montreal-st` ARE TWO ENDS OF ONE STORY and the corpus should eventually say so: Kines has the surviving Bunker Hill Avenue being the former Montreal Street, so the name TRANSFERRED from a destroyed roadway onto a neighbouring one — §3's fourth kind of propagation, and the same shape as Figueroa 1897. Neither the transfer nor its date is documented here yet, and no row in this corpus covers the vanished original. Kines also thinks Beaudry named the HILL as well, and says so with “I'd bet on it, although there's no incontrovertible evidence” — not asserted here.",
    possiblySameAs: null,
    aliases: []
  },

  "montreal-st": {
    spellings: [{ forms: ["Montreal Street"] }],
    namedAfter: "{{Montreal}}, the Beaudry brothers' home city — Prudent and Victor Beaudry were French Canadians, and a third brother, Jean-Louis, was mayor of Montreal",
    namedAfterLink: "https://en.wikipedia.org/wiki/Montreal",
    namedAfterApproved: "{{Montreal}}, the Beaudry brothers' home city — Prudent and Victor Beaudry were French Canadians, and a third brother, Jean-Louis, was mayor of Montreal",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["place"],
    sources: [
      { title: "L.A. Street Names: Bunker Hill Avenue — “The existing Bunker Hill Ave. was born as Montreal Street – named either by Beaudry or his brother Victor, French Canadians both.”",
        url: "https://lastreetnames.com/street/bunker-hill-avenue/" },
      { title: "Wikipedia: Prudent Beaudry — “Coincidentally during this time, his brother Jean-Louis Beaudry was mayor of Montreal.”",
        url: "https://en.wikipedia.org/wiki/Prudent_Beaudry" }
    ],
    basis: "attested",
    sharesWarrantWith: ["bunker-hill-ave"],
    disputed: false,
    note: "Lettered on the Park tract and on documents/mr007-062-p2. It is the street that carries Bunker Hill Avenue's name today: when the original Bunker Hill Avenue was destroyed in the 1960s clearance, the name moved onto Montreal Street.",
    internalNote: "Moved from names-new.js 2026-09-17. The warrant is a single clause on Kines's Bunker Hill Avenue page, shared with `bunker-hill-ave`. ⚠ TRAP: Kines DOES have a /street/montreal-street/ page and it is a different street in Playa del Rey, laid out as Montgomery Avenue in 1902 and renamed in 1938 — do not cite it here. ⚠ A third account exists and is not reconciled: Frenchtown Confidential says “Hill Street was once called Montreal Street in honor of the brothers' hometown - it isn't clear when it was renamed”, which would put a Montreal on a third roadway again.",
    possiblySameAs: null,
    aliases: []
  },

  "victor-ave": {
    spellings: [{ forms: ["Victor Avenue"] }],
    namedAfter: "{{Victor Beaudry}} (1829–1888), younger brother of the tract's owner Prudent Beaudry and probably its co-owner — the Cerro Gordo silver magnate who partnered with him on developments across the Southland",
    namedAfterLink: "https://en.wikipedia.org/wiki/Prudent_Beaudry",
    namedAfterApproved: "{{Victor Beaudry}} (1829–1888), younger brother of the tract's owner Prudent Beaudry and probably its co-owner — the Cerro Gordo silver magnate who partnered with him on developments across the Southland",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person","family","foreign"],
    sources: [
      { title: "L.A. Street Names: Victor Street — “Victor Street was named in 1876 on Prudent Beaudry's Park tract, which may have been co-owned by Victor… named for French Canadian entrepreneur Victor Beaudry (1829-1888), little brother of Los Angeles mayor Prudent Beaudry”",
        url: "https://lastreetnames.com/street/victor-street/" }
    ],
    basis: "attested",
    disputed: false,
    note: "Named in 1876 on Prudent Beaudry's Park tract for his younger brother Victor, who made his fortune in the Cerro Gordo silver mines in Inyo County and frequently partnered with him in real estate. Most of the street went when the Hollywood Freeway bisected it in the 1950s. The Victor Heights neighbourhood borrowed his name in 1886.",
    internalNote: "Moved from names-new.js 2026-09-17. `family` rather than `landowner` because Kines only says the tract “may have been co-owned by Victor” — if that firms up, `landowner` belongs here too. `foreign` for a French Canadian, as with the other Beaudrys. ★ Victor is also the hinge for `angelina-st`: he died in 1888 “leaving behind his widow Angelina”.",
    possiblySameAs: null,
    aliases: []
  },

  "angelina-st": {
    spellings: [{ forms: ["Angelina Street"] }],
    namedAfter: "Probably {{Angelina Beaudry}}, wife of Victor Beaudry, the tract owner's brother and probable co-owner — the name matches and the street is on their own ground, but no source makes the connection",
    namedAfterLink: "https://www.findagrave.com/memorial/206819461/marie-angelina-beaudry",
    categories: ["person","family"],
    sources: [
      { title: "L.A. Street Names: Victor Street — Victor Beaudry “died in Montreal, leaving behind his widow Angelina and several children”",
        url: "https://lastreetnames.com/street/victor-street/" },
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “Omaha St. bet. Edgeware & Douglas, is part of Angelina St. (26)”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "inferred",
    sharesWarrantWith: ["victor-ave"],
    disputed: false,
    note: "A woman's given name on Prudent Beaudry's Park tract, beside Victor Avenue, which is named for his brother. Angelina was Victor Beaudry's wife. The modern street also absorbed Omaha Street, between Edgeware and Douglas.",
    internalNote: "Moved from names-new.js 2026-09-17. ⚠ THE CONNECTION IS THIS PROJECT'S, NOT KINES'S — he has no Angelina Street page and nowhere links her to the street; all he supplies is that Victor's widow was named Angelina. Graded `inferred` because the anchor is a sourced person in a documented relationship to the ground, which is more than the bare given names (`ida-street`, `marion-ave`, `consuelo`) that stay at `none` — a co-developer's wife, name-matched, on his own tract. Kenny may still think that too generous. Survives.",
    possiblySameAs: null,
    aliases: []
  },

  "canal-and-reservoir-st": {
    spellings: [{ forms: ["Canal and Reservoir Street"] }],
    namedAfter: "The {{Canal and Reservoir Company}}, the water utility Prudent Beaudry founded and led — its ditches had run across this ground since 1868, and the tract was his",
    namedAfterLink: "https://en.wikipedia.org/wiki/Bunker_Hill,_Los_Angeles",
    categories: ["company"],
    sources: [
      { title: "Los Angeles Magazine, CityDig — “Monsieur Beaudry managed to wrangle two other L.A. big shots to form the Canal and Reservoir Company, of which Prudent was, prudently, president.”",
        url: "https://lamag.com/lahistory/citydig-1869-map-antique-blueprint-bunker-hill/" },
      { title: "LMU Digital Collections: Map of the lands of Los Angeles Canal and Reservoir Company, December 1870, surveyed by William Moore — “Moore started working for the Los Angeles Canal and Reservoir Company to establish a system of canals to bring water from the Los Angeles River into Bunker Hill.”",
        url: "https://digitalcollections.lmu.edu/Documents/Detail/map-of-the-lands-of-los-angeles-canal-and-reservoir-company-december-1870/11230" },
      { title: "Water and Power Associates: L.A.'s Early Water Works System — “Part of this flow was leased to the Canal and Reservoir Company for irrigation from 1868 to 1877”",
        url: "https://waterandpower.org/museum/LA's_Early_Water_Works_System.html" }
    ],
    basis: "inferred",
    sharesWarrantWith: ["canal-street-beaudry"],
    disputed: false,
    note: "An unusual compound name on Prudent Beaudry's Park tract, lettered along what are now Bellevue Avenue, Sunset Boulevard and Cesar E. Chavez Avenue. Beaudry founded and presided over the Canal and Reservoir Company, whose canal carried water from the Los Angeles River to Bunker Hill from 1868.",
    internalNote: "Moved from names-new.js 2026-09-17. ⚠ NO SOURCE NAMES THE STREET. Every link in the chain is sourced — the company, Beaudry's presidency of it, its ditches on this exact ground, the dates — except the last one, which is this project's. That is precisely §3.1's `inferred`: a specific reading anchored by something real and independently sourced beyond the name itself. ⚠ ONE ALTERNATIVE NOT EXCLUDED: the name may point at the physical canal and reservoir rather than the corporation, which for the category tree is a different answer (`water` rather than `company`). Kines has no Canal Street page; his Reservoir Street page is about the Echo Park one and never mentions the company.",
    possiblySameAs: null, aliases: []
  },

  "crescent-park-tract": {
    spellings: [{ forms: ["Crescent Avenue"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "Los Angeles Herald, Oct. 11, 1888 — the special committee’s street-name list: “Crescent Ave., changed to Beaudry St.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18881011.1.3" }
    ],
    basis: "none",
    searched: "extensive",
    disputed: false,
    note: "Lettered on Prudent Beaudry’s Park tract (documents/mr007-026-p1), where it begins where the same sheet’s Beaudry Street ends and carries that line on to the north-east. In October 1888 the city council’s street-name committee proposed folding it into Beaudry Street. Nothing found says who or what Crescent itself was named for; on a hillside tract the shape of the road is the likeliest reading.",
    internalNote: "Moved from names-new.js 2026-09-17; renamed from `crescent-ave` to `crescent-park-tract` the same day, before the collision below could bite. NOT COVERED BY KINES — /street/crescent-street/ 404s and his only Crescent is Crescent Heights Boulevard, a different street; absent from Garrigues and from his Echo Park and Elysian Park indexes. ⚠ A DIFFERENT Crescent, in Angeleno Heights, IS documented and must not be merged with this one: the Angelino Heights Preservation Plan says Hall and Stilson named “Edgeware and Crescent” for the topography, “two crescent heights or hills”, and that their Crescent was later renamed Kensington Road. That is a mile away and a different tract. ★★ A SUCCESSOR, 2026-09-17, AND IT CORROBORATES THE BEAUDRY SPLIT. documents/lah-1888-10-11 carries “Crescent Ave., changed to Beaudry St.”, and the geometry on this entity’s own sheet says which Beaudry that is: on mr007-026-p1 the `beaudry-st` row ends at 34.06091,−118.24905 and this entity’s trace BEGINS at 34.06091,−118.24904 — 1.4 m apart, end to end on one line — while the `beaudry-avenue` row on the same sheet is 371 m away at its nearest point. So Crescent Avenue is the north-eastward continuation of BEAUDRY STREET, the Fremont Avenue lineage, and the 1888 proposal is the council extending a name over its own continuation rather than moving it between roadways. ★ THAT IS AN INDEPENDENT CHECK ON THE INK RULE recorded under `beaudry-st`: the rule was derived from the ink across twelve rows, and a document from 1888 lands on the same side of it. ⚠ Whether the change was carried out is not established — the 1888 list is a committee proposal — so a change row waits on Ordinance No. 48. ⚠ THE SUCCESSOR IS NOT THE ONLY THING THE 1888 LIST SAYS ABOUT THIS TRACT: it also carries “Boston St., in Park tract, changed to Dalton St.” and “Reservoir St., Centennial Ave., Centennial St., Ocean View Ave., Ocean View St., in Park Tract, changed to Centennial St.”, so Beaudry’s Park Tract was being combed through street by street in Oct. 1888 and three more of its names are waiting in that document.",
    possiblySameAs: null, aliases: []
  },

  "sand-st": {
    spellings: [{ forms: ["Sand Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on Prudent Beaudry's Park tract (documents/mr007-026-p1). Nothing found says who or what it was named for.",
    internalNote: "Moved from names-new.js 2026-09-17. ⚠ THE OPEN LEAD, neither confirmed nor refuted: research-leads.md records a Los Angeles Sand Street becoming CALIFORNIA STREET in 1896 (documents/lah-1896-05-05). Searches for that renaming returned nothing on point, and nothing places it on this corridor, so the two are NOT joined here. If it is this street, the entity gains a dated end and a successor; if it is another Sand Street, that is a second entity. Reading documents/lah-1896-05-05's extent against this row would settle it and is the cheapest next step. NOT COVERED BY KINES; “Sand” does not appear anywhere in Garrigues.",
    possiblySameAs: null, aliases: []
  },

  "fireman-st": {
    spellings: [{ forms: ["Fireman Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “Fireman St., south of Temple, is Firman St. (26)”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on Prudent Beaudry's Park tract in 1885 (documents/mr007-026-p2) and on documents/mr006-391. It is modern Firman Street, south of Temple — the change looks like a clipping of the older spelling rather than a new honouree. No fire station or volunteer company on the ground has been documented.",
    internalNote: "Moved from names-new.js 2026-09-17. Kines has a Firmin Street page that ties the name to Fireman Street, 1885 and Prudent Beaudry, but it does not say what the fireman was — no engine house, no company. The concrete noun is suggestive and that is all. Garrigues spells the successor “Firman”; Kines's page is “Firmin”. ⚠ The two spellings of the successor are not reconciled and one of them is wrong; check before an entity is minted for it.",
    possiblySameAs: null, aliases: []
  },

  "metcalf-st": {
    spellings: [{ forms: ["Metcalf Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “Metcalf St. bet. Court St. & W. Temple is part of N. Bixel St. (26)”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on Prudent Beaudry's Park tract in 1885 (documents/mr007-026-p2), between Court Street and West Temple. It was absorbed into North Bixel Street. Nothing found says who Metcalf was.",
    internalNote: "Moved from names-new.js 2026-09-17. NOT COVERED BY KINES (404). A surname on a Beaudry tract, so an associate or a neighbouring owner is the shape to look for; nothing turned one up. Note that `ohio-street` was absorbed into North Bixel from the other side, so Bixel's northern run is made of at least two older names.",
    possiblySameAs: null, aliases: []
  },

  "mignonette-st": {
    spellings: [{ forms: ["Mignonette Street"] }],
    namedAfter: "{{The mignonette}}, the fragrant garden flower — a fashionable name in the 1880s, though nothing says why it was chosen here",
    namedAfterLink: "https://en.wikipedia.org/wiki/Reseda_odorata",
    categories: ["plant"],
    sources: [],
    basis: "lexical",
    disputed: false,
    note: "Lettered on Prudent Beaudry's Park tract in 1885 (documents/mr007-026-p2) and on documents/tr0017-143b, where the sheet spells it “Mignoette”. It survives.",
    internalNote: "Moved from names-new.js 2026-09-17. Graded `lexical` on the `olive` precedent — the word names one plant, Reseda odorata, determinately enough to link, and nothing says why. Kines does not cover the street, but his Reseda Boulevard page supplies the period context: mignonette was a fashionable Gilded Age colour name as well as a flower. That is background, not evidence about this street. ⚠ THE SHEET SPELLING “Mignoette” on tr0017-143b is one letter short and is almost certainly a draftsman's slip or a misread; the normalised form here follows the Park tract sheet, which spells it in full. Absent from Garrigues, so unchanged since the 1903 map; absent from his Chinatown index, which is a checked absence rather than a guess.",
    possiblySameAs: null, aliases: []
  },

  "north-court": {
    spellings: [{ forms: ["North Court"] }],
    namedAfter: "Its position on the northern arm of the Park tract's circular Court Street — a position name, not a namesake",
    namedAfterLink: null,
    categories: ["descriptive"],
    sources: [],
    basis: "inferred",
    sharesWarrantWith: ["south-court"],
    disputed: false,
    note: "One of a pair with South Court on Prudent Beaudry's Park tract (documents/mr007-026-p2), on the arms of the curving Court Street that is one of the tract's design features.",
    internalNote: "Moved from names-new.js 2026-09-17. The anchor is a dealer catalogue of the printed Park tract map, which describes “the circular Court St. and the rounded configuration of Bunker Hill Ave.” as features of the plan — so Court Street's curve is sourced even though the naming of its arms is not. That is thin for `inferred` and Kenny may prefer `none`; it is graded up because a north/south pair flanking a named street is about as legible as a position name gets. ⚠ TRAP: Kines's /street/court-street/ is MONROVIA's, with an unrelated 1906/1966 story. Neither North nor South Court is in Garrigues.",
    possiblySameAs: null, aliases: []
  },

  "south-court": {
    spellings: [{ forms: ["South Court"] }],
    namedAfter: "Its position on the southern arm of the Park tract's circular Court Street — a position name, not a namesake",
    namedAfterLink: null,
    categories: ["descriptive"],
    sources: [],
    basis: "inferred",
    sharesWarrantWith: ["north-court"],
    disputed: false,
    note: "One of a pair with North Court on Prudent Beaudry's Park tract (documents/mr007-026-p2), on the arms of the curving Court Street that is one of the tract's design features.",
    internalNote: "Moved from names-new.js 2026-09-17. See `north-court` for the reasoning, which covers both.",
    possiblySameAs: null, aliases: []
  },

  "pink-st": {
    spellings: [{ forms: ["Pink Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on Prudent Beaudry's Park tract in 1885 (documents/mr007-026-p2). Nothing found says who or what it was named for.",
    internalNote: "Moved from names-new.js 2026-09-17. NOT COVERED BY KINES (404); not in Garrigues; not in any neighbourhood index walked. ⚠ Worth knowing that “pink” is also a flower — Dianthus, the garden pink — which would put it with `mignonette-st` on the same sheet as a second plant name. That is a reading with nothing under it and is NOT written into namedAfter; two plant names is not a set, and the word has the colour reading too.",
    possiblySameAs: null, aliases: []
  },

  "new-depot-st": {
    spellings: [{ forms: ["New Depot Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on documents/mr007-062-p2. The name implies an older Depot Street, and the Southern Pacific's River Station stood a short way east, but nothing found connects the street to either.",
    internalNote: "Moved from names-new.js 2026-09-17. NOT COVERED BY KINES (404); “Depot” does not appear in Garrigues. The Wikipedia River Station article mentions no Depot Street of any kind, though the chronology fits — a wooden station in 1875, passengers from June 1877, a second station in 1883. The older Depot Street that the “New” implies has not been located and is the obvious next thread.",
    possiblySameAs: null, aliases: []
  },

  "rosas-street": {
    spellings: [{ forms: ["Rosas Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "extensive",
    disputed: false,
    note: "Lettered on documents/mr003-240 and documents/mr007-062-p2. The name is gone from Los Angeles entirely, and nothing found says who or what it was named for.",
    internalNote: "Moved from names-new.js 2026-09-17 after a second pass came back as empty as the first — hence `extensive`. Checked and empty: Kines (explicit no-match page), Garrigues (absent), the city's own street registry (nine Rosa/Rosas records, none of them a Rosas Street), Wikipedia's L.A. County etymology list. ★ THE ROUTE IN IS NOT MORE NAME-SEARCHING, which is now exhausted: Rosas shares documents/mr003-240 with `teed-street`, which DOES survive, so identifying the Teed family — or simply reading that sheet's title block — would probably crack both at once.",
    possiblySameAs: null, aliases: []
  },

  "cleveland-st": {
    spellings: [{ forms: ["Cleveland Street"] }],
    namedAfter: "Most likely {{Grover Cleveland}} (1837–1908), elected president in Nov. 1884 and inaugurated the following March, weeks before the street was named",
    namedAfterLink: "https://en.wikipedia.org/wiki/Grover_Cleveland",
    namedAfterApproved: "Most likely {{Grover Cleveland}} (1837–1908), elected president in Nov. 1884 and inaugurated the following March, weeks before the street was named",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person","politician","president"],
    sources: [
      { title: "L.A. Street Names: Cleveland Street — “Cleveland Street was named in January 1886 on a tract owned by former Los Angeles mayor Prudent Beaudry and his brother Victor. The Montreal-raised Beaudrys had no ties to Cleveland, Ohio, and since they weren't averse to adding a dash of Americana… I think they chose to honor the sitting POTUS with this one.”",
        url: "https://lastreetnames.com/street/cleveland-street/" }
    ],
    basis: "attested",
    disputed: false,
    note: "Named in January 1886 on a tract of Prudent and Victor Beaudry's, in the same patriotic-American habit that produced Centennial, Custer, Boston and Philadelphia on their Park tract. Grover Cleveland was the sitting president; like him, Prudent Beaudry was a Democrat.",
    internalNote: "Moved from names-new.js 2026-09-17. Kines's own wording is “Most likely”, kept here — he rules out Cleveland, Ohio on the Beaudrys' background and reasons from their naming habit rather than from a naming record, so this is an attested reading and not a documented fact. ⚠ TWO MISMATCHES WITH OUR SHEETS, unresolved: Kines dates it January 1886 and places it in Chinatown, while our earliest sighting is documents/mr007-062-p2 and the corridor sits further west. Same promoters and same habit, so it is very likely the same naming — but if the ground does not match, this is a second Cleveland Street and the entity needs splitting. Worth checking before the popup goes live.",
    possiblySameAs: null,
    aliases: []
  },

  // ---- the 1884 gemstone sheet (M.R. 6-115) -------------------------------
  // "35 Acre Lot 1, Block 38" of the Hancock Survey letters Diamond, Emerald,
  // Jewel, Ruby, Sapphire and South Diamond together. Six gem names on one
  // sheet is the clearest set in this file after the Goodwin Tract's trees,
  // and like that one it is the whole of the argument: no source describes the
  // scheme and the subdivider is untraced. Two passes have failed to name him.
  // The Los Angeles Improvement Company (Jesse Yarnell, H. C. Witmer, Edward
  // A. Hall) subdivided this ground, but their documented Crown Hill tract is
  // Colina Park of 1885, a year AFTER this sheet — so they are context, not an
  // answer, and must not be printed as the namers.

  "emerald": {
    spellings: [{ forms: ["Emerald Street"] }],
    namedAfter: "{{The emerald}}, one of six gem names lettered together on the 1884 Crown Hill sheet — Diamond, Emerald, Jewel, Ruby, Sapphire and South Diamond",
    namedAfterLink: "https://en.wikipedia.org/wiki/Emerald",
    namedAfterApproved: "{{The emerald}}, one of six gem names lettered together on the 1884 Crown Hill sheet — Diamond, Emerald, Jewel, Ruby, Sapphire and South Diamond",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["object"],
    sources: [],
    basis: "pattern",
    sharesWarrantWith: ["jewel-st","ruby-street-hancock","sapphire","south-diamond"],
    disputed: false,
    note: "Lettered on the 1884 Crown Hill sheet (documents/mr006-115) and on three later maps down to 1963. It is still Emerald Street, on its 1884 alignment. One of a run of gem names on the one sheet, none of them documented beyond the plat, and the theme is the whole of the argument.",
    internalNote: "Moved from names-new.js 2026-09-17. The set is the same shape as the Goodwin Tract's Palm/Spruce/Tulip/Willow (see `palm-st-arts-district`): six names on one sheet and nothing saying why. ⚠ DO NOT CONFLATE WITH EMERALD DRIVE, which is a later extension of the name onto the former Farmer Street next door — Garrigues: “Farmer St., east of Lucas Ave., is Emerald Drive (26)”. `object` is the nearest node the category tree offers for a gemstone; `material` is the alternative and Kenny should pick. NOT COVERED BY KINES (404).",
    possiblySameAs: null,
    aliases: []
  },

  "jewel-st": {
    spellings: [{ forms: ["Jewel Street"] }],
    namedAfter: "{{The jewel}}, one of six gem names lettered together on the 1884 Crown Hill sheet — Diamond, Emerald, Jewel, Ruby, Sapphire and South Diamond",
    namedAfterLink: "https://en.wikipedia.org/wiki/Gemstone",
    namedAfterApproved: "{{The jewel}}, one of six gem names lettered together on the 1884 Crown Hill sheet — Diamond, Emerald, Jewel, Ruby, Sapphire and South Diamond",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["object"],
    sources: [
      { title: "Los Angeles Herald, Dec. 7, 1897 — the city engineer’s omnibus report: “Jewel street, Sapphire street to north termination, changed to Bixel street”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18971207.1.11" }
    ],
    basis: "pattern",
    sharesWarrantWith: ["emerald","ruby-street-hancock","sapphire","south-diamond"],
    disputed: false,
    note: "Lettered on the 1884 Crown Hill sheet (documents/mr006-115). In December 1897 the city engineer proposed that Jewel Street, from Sapphire Street to its north end, become Bixel Street; the name was gone from Crown Hill before the city map of 1903.",
    internalNote: "Moved from names-new.js 2026-09-17. ⚠ A JEWEL STREET SURVIVES, AND IT IS ALMOST CERTAINLY NOT THIS ONE: the city's street registry has exactly one, in Thomas Bros. grid 594C7, and 3002 Jewel St geocodes to 34.0819,−118.2748 — about 2.7 km north-west, in the Silver Lake hills. Same trap as Ruby, and flagged here because nobody warned about it. NOT COVERED BY KINES: /search/jewel/ returns ten pages, all incidental uses of the word. ★★ WHERE IT WENT, 2026-09-17: documents/lah-1897-12-07 has “Jewel street, Sapphire street to north termination, changed to Bixel street.” That converts “gone before 1903” from an absence into an event, and gives the corridor its successor. ⚠ It is an engineer’s recommendation referred to the board of public works, not an adopted ordinance, so the date is a terminus a quo for the proposal rather than for the change. ★ NOTE THE SHAPE OF THE CROWN HILL GEM-SET’S END: Sapphire goes to Huntley in 1919 (documents/lah-1919-11-27), Jewel to Bixel in 1897, and the set this entity shares its warrant with comes apart one street at a time over twenty-two years rather than in a single sweep.",
    possiblySameAs: null,
    aliases: []
  },

  "ruby-street-hancock": {
    spellings: [{ forms: ["Ruby Street"] }],
    namedAfter: "{{The ruby}}, one of six gem names lettered together on the 1884 Crown Hill sheet — Diamond, Emerald, Jewel, Ruby, Sapphire and South Diamond",
    namedAfterLink: "https://en.wikipedia.org/wiki/Ruby",
    namedAfterApproved: "{{The ruby}}, one of six gem names lettered together on the 1884 Crown Hill sheet — Diamond, Emerald, Jewel, Ruby, Sapphire and South Diamond",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["object"],
    sources: [],
    basis: "pattern",
    sharesWarrantWith: ["emerald","jewel-st","sapphire","south-diamond"],
    disputed: false,
    note: "A vanished street on the 1884 Crown Hill sheet (documents/mr006-115), running between what are now Emerald Street and Huntley Drive. It was gone before the city map of 1903.",
    internalNote: "Moved from names-new.js 2026-09-17. ⚠ NOT `ruby-st`, the 1878 Nichols Addition street 1.4 km south on modern 8th Place — different ground, no propagation, separate entities by §3's default. NOT COVERED BY KINES.",
    possiblySameAs: null,
    aliases: []
  },

  "sapphire": {
    spellings: [{ forms: ["Sapphire Street"] }],
    namedAfter: "{{The sapphire}}, one of six gem names lettered together on the 1884 Crown Hill sheet — Diamond, Emerald, Jewel, Ruby, Sapphire and South Diamond",
    namedAfterLink: "https://en.wikipedia.org/wiki/Sapphire",
    namedAfterApproved: "{{The sapphire}}, one of six gem names lettered together on the 1884 Crown Hill sheet — Diamond, Emerald, Jewel, Ruby, Sapphire and South Diamond",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["object"],
    sources: [
      { title: "Los Angeles Herald, Nov. 27, 1919 — “the council ordered … the name of that part of Boyleston avenue and Sapphire street, from north of Third, changed to Huntley drive”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH19191127.1.42" },
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “Sapphire St., bet. Boylston & Bixel, is Huntley Drive.”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "pattern",
    sharesWarrantWith: ["emerald","jewel-st","ruby-street-hancock","south-diamond"],
    disputed: false,
    note: "Lettered on the 1884 Crown Hill sheet (documents/mr006-115) and again on a 1903 tract. On November 26, 1919 the city council ordered Sapphire Street and the northern part of Boylston Avenue to become one street, Huntley Drive, which they remain.",
    internalNote: "Moved from names-new.js 2026-09-17. The cleanest “what it became” in the batch, confirmed three ways: Garrigues names the successor, the city registry has exactly one Huntley Drive and it is in Thomas Bros. grid 634E3 — the tract's own square, shared with Emerald Street — and 1201 Huntley Dr geocodes to within about 80 m of vanished Ruby Street. ⚠ The famous Huntley Drive is in West Hollywood, a different city, and is not in the L.A. registry, so there is no ambiguity. NOT COVERED BY KINES: /search/sapphire/ is an explicit no-match. ★★ NOW ATTESTED RATHER THAN CORROBORATED, 2026-09-17. The three confirmations above were all circumstantial — Garrigues’s table, a registry entry, a geocode — and documents/lah-1919-11-27 is the council doing it: “the name of that part of Boyleston avenue and Sapphire street, from north of Third, changed to Huntley drive.” The date moves from “sometime after 1903” to November 1919, and Garrigues’s phrase “between Boylston and Bixel” is explained — Huntley was made out of two streets, Boylston’s northern end and Sapphire. ⚠ The Herald spells it BOYLESTON with an e; `boylston` is right, since the 1897 council amendments that coined the name spell it so.",
    possiblySameAs: null,
    aliases: []
  },

  "south-diamond": {
    spellings: [{ forms: ["South Diamond Street"] }],
    namedAfter: "{{The diamond}}, one of six gem names lettered together on the 1884 Crown Hill sheet — the southern of the sheet's two Diamonds",
    namedAfterLink: "https://en.wikipedia.org/wiki/Diamond",
    namedAfterApproved: "{{The diamond}}, one of six gem names lettered together on the 1884 Crown Hill sheet — the southern of the sheet's two Diamonds",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["object"],
    sources: [],
    basis: "pattern",
    sharesWarrantWith: ["emerald","jewel-st","ruby-street-hancock","sapphire"],
    disputed: false,
    note: "A vanished street on the 1884 Crown Hill sheet (documents/mr006-115), running parallel to and between the two stretches the same sheet letters Diamond Street. It was gone before the city map of 1903, while Diamond Street itself survives.",
    internalNote: "Moved from names-new.js 2026-09-17. ★ THIS IS WHAT MAKES THE GEM SET SIX RATHER THAN FOUR: the sheet distinguishes Diamond from South Diamond itself, so the distinction is the document's own and not ours, and Diamond is a gem like the rest. `diamond-street` is an existing entity spanning much more ground than this sheet and is deliberately NOT folded in — it is a separate naming that this sheet happens also to letter. Whether Diamond should carry the set argument too is Kenny's call. NOT COVERED BY KINES; no South Diamond anywhere in the city registry.",
    possiblySameAs: null,
    aliases: []
  },

  "brook-st": {
    spellings: [{ forms: ["Brook Street"] }],
    namedAfter: "{{A brook}} — the word names one thing, though no watercourse here is documented and nothing says why it was chosen",
    namedAfterLink: "https://en.wikipedia.org/wiki/Stream",
    categories: ["water"],
    sources: [
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “Brook, south of W. 2nd St. is part of S. Toluca St. (26)”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "lexical",
    disputed: false,
    note: "Lettered on the 1884 Crown Hill sheet (documents/mr006-115) and on documents/mr010-081. South of West 2nd Street it was absorbed into South Toluca Street.",
    internalNote: "Moved from names-new.js 2026-09-17. Graded `lexical` on the `olive` precedent rather than folded into the gem set — a brook is not a gem, and three of the sheet's names (Brook, Seminary, Mariposa) sit outside the theme, which is worth noting as a limit on it. ⚠ Kines's Toluca Street page dates Toluca to the October 1888 duplicate purge and says nothing about Brook, so Brook was absorbed later, in a separate act; no source dates it. NOT COVERED BY KINES.",
    possiblySameAs: null, aliases: []
  },

  "seminary": {
    spellings: [{ forms: ["Seminary Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "extensive",
    disputed: false,
    note: "Lettered on the 1884 Crown Hill sheet (documents/mr006-115). It was gone before the city map of 1903, and no seminary on or near the ground has been identified.",
    internalNote: "Moved from names-new.js 2026-09-17. Graded `extensive` because a real institution was hunted and ruled out rather than merely not found. ⚠ ELLIS COLLEGE IS NOT THE ANSWER, recorded so nobody spends the same hours: it opened in Los Angeles in the autumn of 1884, exactly the right date, and its founder Rev. D. W. Hanna had run young ladies' seminaries in Michigan and Napa — but the 1889 Illustrated History of Los Angeles County places the school “near the corner of Fifth and Olive streets”, which is Bunker Hill, about 1.5 km away. The one thread left is St. Margaret's Hall, which that book calls “An excellent private seminary for young ladies” without giving a neighbourhood. NOT COVERED BY KINES; no Seminary Street, Avenue or Way anywhere in the city registry.",
    possiblySameAs: null, aliases: []
  },

  "mariposa-street-hancock": {
    spellings: [{ forms: ["Mariposa Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on the 1884 Crown Hill sheet (documents/mr006-115). It was gone before the city map of 1903. “Mariposa” is Spanish for butterfly, and is also a California county and a lily, and nothing chooses between them.",
    internalNote: "Moved from names-new.js 2026-09-17. Graded `none` rather than `lexical` on the `florida-st` and `virgin` precedent: the word has three live readings and nothing on this ground settles which, so there is no determinate referent to link. ⚠ NOT the modern Mariposa Avenue in Koreatown, which is a different street 3 km south and which Garrigues covers under Hobson and Bonita. NOT COVERED BY KINES — /search/mariposa/ is an explicit no-match, so he covers neither this street nor the Koreatown one.",
    possiblySameAs: null, aliases: []
  },

  "lake-shore-ave": {
    spellings: [{ forms: ["Lake Shore Avenue"] }],
    namedAfter: "The shore of {{Echo Park Lake}}, which the street runs along",
    namedAfterLink: "https://en.wikipedia.org/wiki/Echo_Park_Lake",
    categories: ["descriptive"],
    sources: [],
    basis: "intrinsic",
    disputed: false,
    note: "Lettered on documents/mr010-081, along the east side of Echo Park Lake, and still Lake Shore Avenue today. The lake was built as Reservoir No. 4 in 1868 and was not called Echo Park until 1892.",
    internalNote: "Moved from names-new.js 2026-09-17. Graded `intrinsic` — the occasion is checkable by standing on the street, which is §3.1's test — though no source states the etymology. What IS sourced is that the name was in use in the cable-railway era: the Second Street Cable Railway's promoters built a beer garden “at the northeast corner of First and Lakeshore” to feed the line. ⚠ CORRECT GARRIGUES HERE, do not cite him as saying the street is gone: he has “Lake Shore Ave. is part of Glendale Blvd., in Echo Park dist.”, which can only mean a southern portion was absorbed — he uses Lake Shore Ave elsewhere as a live reference street, and it is in the registry at grid 594E5. A separate Lake Shore Terrace exists down near the 1884 tract and is a different name." +
      "★★ THE 1888 COMMITTEE WAS FOLDING UP THE WHOLE CABLE ROUTE, which is only visible once the franchise text and the committee list are read together. documents/lah-1888-10-11 has “Diamond St., Lake Shore Ave. and Stevenson Ave., changed to SECOND ST.”; the Second Street Cable Railroad's franchise runs “along said Second Street… to Lake Shore Avenue; thence westerly along said Lake Shore Avenue… to Diamond Street; thence westerly along said Diamond Street… to the west boundary of said city.” Three street names on one continuous line of rail, and the council proposing to give the line one name. That is the clearest instance in the corpus of the committee's stated second purpose — “each street shall have a continuous name throughout” — being applied to a transit route rather than a tract. ⚠ Whether Second Street ever took over this stretch is not established; this street kept its name and Diamond kept part of its.",
    possiblySameAs: null, aliases: []
  },

  // ---- Angeleno Heights, laid out by Hall and Stilson in 1886 --------------
  // The Angelino Heights Preservation Plan states the scheme outright: "In
  // naming the new streets - Carroll, Marion, Allison, Helen, Wallace, and
  // Everett—they were honoring family members", while Edgeware and Crescent
  // came from "the topography" and Cummings was RENAMED to Ionia for the Hall
  // family's Michigan hometown. So on this tract a given name is a family name
  // by policy — but §3.1 still wants the individual, and for Marion nobody has
  // one, so it stays `none` exactly as `ida-street` does.

  "bellevue-ave": {
    spellings: [{ forms: ["Bellevue Avenue"] }],
    namedAfter: "French for “beautiful view” — descriptive of the outlook from the hill, though no source states it",
    namedAfterLink: null,
    categories: ["descriptive"],
    sources: [],
    basis: "lexical",
    disputed: false,
    note: "Lettered on documents/mr012-025 and documents/tr0063-098-p1. It predates the 1886 Angeleno Heights tract, which uses it as a boundary. Most of it east of the 110 is now Sunset Boulevard and Cesar E. Chavez Avenue; a western remnant keeps the name.",
    internalNote: "Moved from names-new.js 2026-09-17. ⚠ IT IS NOT A HALL-AND-STILSON NAME: Kines's Allison Avenue page has Allison Hall residing “on nearby Bellevue Avenue” on arriving in January 1886, and the March 1886 Wright map already uses Bellevue as a tract boundary — so it was on the ground first. NOT COVERED BY KINES (his only Bellevue is a Pasadena drive). ★ THE CORRIDOR HISTORY IS THE VALUABLE PART and is sourced: Garrigues has Bellevue between Centennial and Beaudry becoming Sunset Blvd, and between Centennial and Alameda becoming Cesar E. Chavez Ave — which is how Sunset reached downtown. See `sunset-boulevard`.",
    possiblySameAs: null, aliases: []
  },

  "cummings-ave": {
    spellings: [{ forms: ["Cummings Avenue"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "Los Angeles Herald, Oct. 11, 1888 — the special committee’s street-name list: “Cummings Ave., in Angeleño Heights, changed to Modoc St.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18881011.1.3" },
      { title: "Angelino Heights Preservation Plan (2004) — “in renaming streets already in place such as Cummings to Ionia, they were holding on to their Mid-western ties, as Ionia was the hometown of the Hall family”",
        url: "https://planning.lacity.gov/odocument/db73a2ea-a3b9-4111-a9f5-f548d4e16553/Angelino%20Heights%20PP.pdf" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on documents/mr012-025. Hall and Stilson renamed it Ionia in 1886, for the Hall family's hometown in Michigan; it is Boston Street today. Nothing found says who Cummings was.",
    internalNote: "Moved from names-new.js 2026-09-17. ★ THE PRESERVATION PLAN'S PHRASE “streets already in place” IS LOAD-BEARING: it means Cummings PREDATES Hall and Stilson, so it is not one of their family names and the namesake belongs to whoever laid the street out before 1886. ⚠ The Cummings Street Kines covers is the BOYLE HEIGHTS one (Clarence Casper Cummings, the Cummings Hotel) — a different street and family; do not attach it. ⚠ UNRESOLVED: Kines says Hall's Ionia Street was “now demolished by the 101 freeway”, Garrigues says Ionia became Boston Street. Both may be true of different segments. ⚠⚠ A SECOND, CONFLICTING SUCCESSOR, found 2026-09-17: documents/lah-1888-10-11 carries “Cummings Ave., in Angeleño Heights, changed to Modoc St.” The Preservation Plan has Hall and Stilson renaming Cummings to IONIA; the council’s committee wanted MODOC. Both cannot describe one event. The likeliest reading is that they are two: a private renaming on the subdividers’ own tract in 1886, and a city proposal two years later which — since no Modoc Street exists in Angeleno Heights, and Garrigues has Ionia becoming Boston Street — did not hold. But the Preservation Plan gives no date for the Ionia change, so the order is not proven and the alternative is live: that Ionia came AFTER 1888 and the plan is compressing two renamings into one sentence. ★ EITHER WAY THE COMMITTEE CORROBORATES THE PLAN’S LOAD-BEARING PHRASE: in Oct. 1888 the council still knows the street as Cummings Avenue, which is only possible if Cummings was a name in public use and not an internal label on a subdivider’s plat.",
    possiblySameAs: null, aliases: []
  },

  "holliday-st": {
    spellings: [{ forms: ["Holliday Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “Holliday St., north of Ionia (present Boston St.) is part of Kensington Road (Echo Park dist.)”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on documents/mr012-025 and absorbed into Kensington Road. Nothing found says who Holliday was.",
    internalNote: "Moved from names-new.js 2026-09-17. Gone from the city registry. NOT COVERED BY KINES — searched both Holliday and Halliday. Consistent with the Preservation Plan's note that Hall and Stilson's Crescent was also renamed Kensington: Kensington Road is made of at least two older names.",
    possiblySameAs: null, aliases: []
  },

  "marion-ave": {
    spellings: [{ forms: ["Marion Avenue"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "Angelino Heights Preservation Plan (2004) — “In naming the new streets - Carroll, Marion, Allison, Helen, Wallace, and Everett—they were honoring family members.”",
        url: "https://planning.lacity.gov/odocument/db73a2ea-a3b9-4111-a9f5-f548d4e16553/Angelino%20Heights%20PP.pdf" },
      { title: "L.A. Street Names: Marion Avenue — “Marion Avenue was actually named in August 1886 – a month before Hall married his first wife Helen.”",
        url: "https://lastreetnames.com/street/marion-avenue/" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Named in August 1886 on Everett E. Hall and William W. Stilson's Angeleno Heights tract (documents/mr012-025), where the developers' practice was to honour family members. Which member is not documented, and no Marion has been traced in either family. It was the eastern terminus of Sunset Boulevard before Sunset was pushed further east.",
    internalNote: "Moved from names-new.js 2026-09-17. The shape is `ida-street`'s and the rule is §3.1's: the family is on the document, the individual is not found, so the value is `none` with no categories rather than tagging `person` on a policy. Kines actively debunks the obvious guesses — there is no record of a Marion Hall, the August 1886 date is a month before Hall married Helen, and the Halls' dead infant was Herbert, in 1887. Survives, grid 634F1.",
    possiblySameAs: null, aliases: []
  },

  "new-cincinnati-st": {
    spellings: [{ forms: ["New Cincinnati Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on documents/mr012-025, which the recorded map describes as bounded by Bellevue Avenue, Figueroa Street, Temple Street and New Cincinnati Street. It is the southern arm of Edgeware Road today.",
    internalNote: "Moved from names-new.js 2026-09-17. ★ THE SUCCESSOR IS CONFIRMED FROM OUTSIDE THE CORPUS: LMU's catalogue record for this very sheet gives the four boundary streets, and the block is bounded today by Bellevue/Sunset, Boylston (the old Figueroa), Temple and Edgeware Road. ⚠ WHY “NEW”, as inference not finding: a Cincinnati Street already existed across the river in Lincoln Heights, and still does (registry grid 635B4, ZIP 90033) — so “New Cincinnati” reads as a duplicate-avoiding coinage rather than evidence of an older Cincinnati on this hill, and no trace of one here was found. ⚠ NOT `cincinnati`, the entity minted from the 1896 ordinance, which the ordinance places in the Wingerter tract in the Arts District, 2 km east. NOT COVERED BY KINES.",
    possiblySameAs: null, aliases: []
  },

  "park-angeleno-hgts": {
    spellings: [{ forms: ["Park Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "A vanished street lettered simply “Park” on documents/mr012-025, between Temple and Bellevue east of Boylston. Nothing found says what it was named for.",
    internalNote: "Moved from names-new.js 2026-09-17. A well-documented nothing: absent from the city registry, from Garrigues (no Park St. entry at all) and from Kines. ⚠ NOT `park-lane`, the 1875 Hancock's Survey street 2 km south — different ground, separate entities. ⚠ The minted spelling was the bare ink “Park”; normalised to “Park Street” here, which is a guess at the suffix — the sheet may not give one, and §3.1's warning about Park as a name applies: it is also a surname, which is one reason this stays `none`.",
    possiblySameAs: null, aliases: []
  },

  "edgeware": {
    spellings: [{ forms: ["Edgeware Road"] }],
    namedAfter: "The topography of the Angeleno Heights hill — Everett E. Hall and William W. Stilson laid the road as a loop around one of the tract's two crescent heights",
    namedAfterLink: null,
    namedAfterApproved: "The topography of the Angeleno Heights hill — Everett E. Hall and William W. Stilson laid the road as a loop around one of the tract's two crescent heights",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["descriptive"],
    sources: [
      { title: "Angelino Heights Preservation Plan (2004) — “In naming others, Edgeware and Crescent, they had considered the topography as factors”; “Basic to the layout of the tract was the topography of two crescent heights or hills, initially the Edgeware loop road”",
        url: "https://planning.lacity.gov/odocument/db73a2ea-a3b9-4111-a9f5-f548d4e16553/Angelino%20Heights%20PP.pdf" }
    ],
    basis: "attested",
    disputed: false,
    note: "One of the two loop roads around the crescent hills of Angeleno Heights, laid out by Hall and Stilson in 1886. It later absorbed Kern Street on its northern arm and New Cincinnati Street on its southern one.",
    internalNote: "Moved from names-new.js 2026-09-17. ⚠ THE PLAN'S “topography” GLOSS MAY BE DOING DOUBLE DUTY: Edgware Road is a London street, and Kensington Road is one block away, which suggests a London pairing rather than, or as well as, the terrain. No source says so and the Plan is the only statement we have, so `attested` follows the Plan and the London reading is recorded here only. NOT COVERED BY KINES (explicit no-match). Survives, in three registry records — Edgeware Road, West Edgeware Road and East Edgeware Road.",
    possiblySameAs: null,
    aliases: []
  },

  "elysian-park-ave": {
    spellings: [{ forms: ["Elysian Park Avenue"] }],
    namedAfter: "{{Elysian Park}}, which the avenue runs to",
    namedAfterLink: "https://en.wikipedia.org/wiki/Elysian_Park,_Los_Angeles",
    categories: ["destination"],
    sources: [
      { title: "L.A. Street Names: Vin Scully Avenue — “The former Elysian Park Avenue was officially renamed Vin Scully Avenue in April 2016; Scully retired six months later.”",
        url: "https://lastreetnames.com/street/vin-scully-avenue/" }
    ],
    basis: "intrinsic",
    disputed: false,
    note: "Named for the park it leads to. Part of it was renamed Vin Scully Avenue in April 2016, and Dodger Stadium's address is now 1000 Vin Scully Avenue; both names remain on the city's street list, so only a portion changed.",
    internalNote: "Moved from names-new.js 2026-09-17. Graded `intrinsic` on the `san-pedro` precedent — a street named for where it goes, checkable by going there. ⚠ NO SIGHTING IN THE CORPUS: the tool minted this with an empty `sightings` list, so no document here letters it and the entity rests entirely on the modern name and the Kines page. A sheet lettering it would upgrade this from a modern fact to a dated one. The Vin Scully renaming should eventually be its own entity and a change row.",
    possiblySameAs: null, aliases: []
  },

  "everett-place": {
    spellings: [{ forms: ["Everett Place"] }],
    namedAfter: "{{Everett E. Hall}} (1854–1936), who laid out Angeleno Heights in 1886 with William W. Stilson and named the adjoining Everett Street after himself",
    namedAfterLink: "https://lastreetnames.com/street/everett-street/",
    namedAfterApproved: "{{Everett E. Hall}} (1854–1936), who laid out Angeleno Heights in 1886 with William W. Stilson and named the adjoining Everett Street after himself",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person","landowner"],
    sources: [],
    basis: "attested",
    disputed: false,
    note: "A short spur beside Everett Street on the Angeleno Heights edge, carrying the name of the tract's developer. Hall came from Ionia, Michigan, was a banker in Rapid City and Pomona, and in early 1886 bought 200 acres from Victor Beaudry with William W. Stilson and the Minneapolis investor William McCrory to open the tract.",
    internalNote: "Moved from names-new.js 2026-09-17. ⚠ KINES'S PAGE IS ABOUT EVERETT STREET, NOT EVERETT PLACE — the Place is a separate registry record adjoining it (both grid 634F1; 1000 Everett Pl geocodes to 34.0703,−118.2483), and that the Place carries the same namesake is this project's inference from adjacency, not a source's claim. Kept as one entity rather than two because a spur off a named street is the `4th Place` shape, but Kenny may want them split. ⚠ NO SIGHTING: minted with an empty `sightings` list, so nothing in the corpus letters it yet. ⚠ Note that the Everett of Everett Street is NOT the Edward A. Hall of the Los Angeles Improvement Company, who turns up in the Crown Hill research — different Halls.",
    possiblySameAs: null,
    aliases: []
  },

  "sumner-place": {
    spellings: [{ forms: ["Sumner Place"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “Sumner Place, north of Sisters Hospital (present Holy Hill Community Church), White Knoll Drive.”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Absorbed into White Knoll Drive, north of the old Sisters' Hospital on Bunker Hill. Nothing found says who Sumner was.",
    internalNote: "Moved from names-new.js 2026-09-17. ⚠ NO SIGHTING: minted with an empty `sightings` list. Gone from the city registry. The neighbouring Beaudry Avenue and Minton Street were absorbed into the same White Knoll name, per Garrigues. Charles Sumner the senator is the obvious guess and NOTHING supports it — Kines's only Sumner is an Avalon street for a different man, C. A. Sumner of London. Recorded as considered and not adopted.",
    possiblySameAs: null, aliases: []
  },

  // ---- the 1883 state-name sheet (M.R. 5-69) ------------------------------
  // "Lot 8, Block 35" of the Hancock Survey letters Alabama, Ohio, Virginia
  // and State together, in Temple-Beaudry between W. 1st, Court, Colton and
  // Temple. Three states plus the word itself is a set the document
  // establishes, and it is the whole of the argument for each: the subdivider
  // is untraced and no source describes the scheme. `state-colton` is the
  // fourth member and was already in this file.

  "alabama-street": {
    spellings: [{ forms: ["Alabama Street"] }],
    namedAfter: "{{Alabama}}, one of three state names lettered together with State Street on the 1883 Hancock Survey sheet — Alabama, Ohio and Virginia",
    namedAfterLink: "https://en.wikipedia.org/wiki/Alabama",
    categories: ["state"],
    sources: [],
    basis: "pattern",
    sharesWarrantWith: ["ohio-street", "virginia-st-angeleno-hgts", "state-colton"],
    disputed: false,
    note: "Lettered on documents/mr005-069 in Temple-Beaudry. It was gone before the city map of 1903, and what it became has not been established.",
    internalNote: "Moved from names-new.js 2026-09-17. `pattern` rather than the bare-state-name `guess` used for `nevada-1886`, because here the set is on the document: three states and State Street on one 1883 sheet clears §3.1's three-member bar, which a lone state name does not. ⚠ The only Alabama in the city registry is an avenue in Canoga Park, unrelated. Absent from Garrigues, so it had gone before the 1903 map — consistent with the October 1888 duplicate purge, though nothing says so. NOT COVERED BY KINES.",
    possiblySameAs: null, aliases: []
  },

  "ohio-street": {
    spellings: [{ forms: ["Ohio Street"] }],
    namedAfter: "{{Ohio}}, one of three state names lettered together with State Street on the 1883 Hancock Survey sheet — Alabama, Ohio and Virginia",
    namedAfterLink: "https://en.wikipedia.org/wiki/Ohio",
    namedAfterApproved: "{{Ohio}}, one of three state names lettered together with State Street on the 1883 Hancock Survey sheet — Alabama, Ohio and Virginia",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["state"],
    sources: [
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “Ohio St. bet. W. 1st St. & Court St. is part of N. Bixel (26)”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "pattern",
    sharesWarrantWith: ["alabama-street","virginia-st-angeleno-hgts","state-colton"],
    disputed: false,
    note: "Lettered on documents/mr005-069 and again on a 1908 tract. Between West 1st Street and Court Street it was absorbed into North Bixel Street, which took its name in 1889 from Anton Bixel.",
    internalNote: "Moved from names-new.js 2026-09-17. See `alabama-street` for the set argument. North Bixel is made of at least two older names — Ohio from this side and `metcalf-st` from the other. Ohio Street itself is gone from the registry; the surviving Ohio Avenue is in West Los Angeles and unrelated. NOT COVERED BY KINES.",
    possiblySameAs: null,
    aliases: []
  },

  "virginia-st-angeleno-hgts": {
    spellings: [{ forms: ["Virginia Street"] }],
    namedAfter: "{{Virginia}}, one of three state names lettered together with State Street on the 1883 Hancock Survey sheet — Alabama, Ohio and Virginia",
    namedAfterLink: "https://en.wikipedia.org/wiki/Virginia",
    namedAfterApproved: "{{Virginia}}, one of three state names lettered together with State Street on the 1883 Hancock Survey sheet — Alabama, Ohio and Virginia",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["state"],
    sources: [
      { title: "Los Angeles Herald, Oct. 11, 1888 — the special committee’s street-name list: “Virginia St., in W. part of city, changed to Toluca St.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18881011.1.3" },
      { title: "L.A. Street Names: Toluca Street — “this byway, one of several called ‘Virginia’, was given a unique new moniker: Toluca Street”, in the October 1888 cull of duplicate names",
        url: "https://lastreetnames.com/street/toluca-street/" }
    ],
    basis: "pattern",
    sharesWarrantWith: ["alabama-street","ohio-street","state-colton"],
    disputed: false,
    note: "Lettered on documents/mr005-069, along what is now Toluca Street. In October 1888 the City Council formed a committee to cull Los Angeles's many duplicate street names, and this Virginia — one of several — became Toluca Street, a name the city's engineers are thought to have taken from press coverage of the Mexican city.",
    internalNote: "Moved from names-new.js 2026-09-17. ★ THE KINES TOLUCA PAGE IS THE BEST SINGLE SOURCE IN THIS BATCH for how the 1888 purge worked, and it is quoted in research-leads.md in full: duplicates culled by a Council committee, replacements “likely picked by civil engineers out of an ‘idea file’ they kept of potential street names culled from newspapers, books, etc.” That mechanism explains a good deal of this corpus. ⚠ NOT `virginia-conv-center`, the Wright's Subdivision street 2.4 km south on modern Delong — checked by coordinates, and Kines's “one of several called Virginia” is the reason there are two. See `alabama-street` for the set. ✅ AND THE COMMITTEE’S OWN LINE IS NOW IN THE CORPUS, 2026-09-17, where before there was only Kines’s account of it: documents/lah-1888-10-11 carries “Virginia St., in W. part of city, changed to Toluca St.” It also shows the whole cull in one place — four Virginias, of which Boyle Heights keeps the name while the others go to Lion, Rouland and Toluca — which is as good a demonstration of how the 1888 purge worked as the Kines page, and primary.",
    possiblySameAs: null,
    aliases: []
  },

  // ---- the Aliso vineyard and the Frenchtown merchants --------------------
  // East of Alameda on the old El Aliso vineyard ground, the 1869 Alanis
  // Vineyard Tract and its neighbours letter the surnames of the French and
  // French-Jewish merchant-vintner circle that owned and financed this
  // quarter. The Solano-Reeve survey of it was made "at the request of I.W.
  // Hellmann and Chas. Ducommun", and Matthew Keller was "one of the promoters
  // of the Aliso Tract (surveyed in 1869)" — so the circle is documented even
  // where an individual street is not.

  "sainsevain-street": {
    spellings: [{ forms: ["Sainsevain Street"] }],
    namedAfter: "The {{Sainsevain brothers}}, Pierre (1818–1904) and Jean Louis (1817–1889), nephews of Jean-Louis Vignes, who bought his El Aliso vineyard in 1859 and made the best-known wine in early Los Angeles",
    namedAfterLink: "https://en.wikipedia.org/wiki/Pedro_Sainsevain",
    namedAfterApproved: "The {{Sainsevain brothers}}, Pierre (1818–1904) and Jean Louis (1817–1889), nephews of Jean-Louis Vignes, who bought his El Aliso vineyard in 1859 and made the best-known wine in early Los Angeles",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person","landowner","foreign"],
    sources: [
      { title: "Los Angeles Herald, Oct. 11, 1888 — the special committee’s street-name list: “Sainsevain St., changed to Commercial St.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18881011.1.3" },
      { title: "Frenchtown Confidential: The Incredible Sainsevain Brothers — “An 1868 map shows Sainsevain Street ran between Aliso and Commercial Streets, with Alameda and Vignes as cross streets… it appears that Sainsevain Street was realigned and incorporated into Commercial Street.”",
        url: "https://frenchtownconfidential.blogspot.com/2016/06/the-incredible-sainsevain-brothers.html" }
    ],
    basis: "attested",
    disputed: false,
    note: "Named for the brothers who ran the El Aliso vineyard, on their own ground (documents/mr002-526-p1 and documents/mr004-012-p2). Their mother, Marie Vignes Sainsevain, was the sister of Jean-Louis Vignes, from whom they bought the vineyard for $42,000. The street ran between Aliso and Commercial Streets, with Alameda and Vignes as its cross streets, and was later realigned into Commercial Street. The renaming is dated: in October 1888 the city council’s street-name committee listed “Sainsevain St., changed to Commercial St.”",
    internalNote: "Moved from names-new.js 2026-09-17. ⚠ NOT COVERED BY KINES, and his Vignes Street page is a trap rather than a help: it names two OTHER nephews, Jean-Marie (1826–1906) and Vital (1827–1902), as rival namesakes for Vignes Street, and omits the Sainsevains and this street entirely. The independent map attestation is the Huntington's Solano-Reeve sheet of the Alanis Vineyard Tract, catalogued on Calisphere as running “Alameda to Vignes St., Sainsevain St. to Labory Lane” — which also georeferences this whole cluster. Gone from the city registry. ★★ THE REALIGNMENT INTO COMMERCIAL STREET IS NOW DATED AND SOURCED, 2026-09-17. documents/lah-1888-10-11 carries “Sainsevain St., changed to Commercial St.” — a flat renaming with no qualifying extent, sitting in the consolidation half of the list rather than the duplicate cull, which is where the committee put streets it was joining end to end. ★ IT IS ALSO CONTEXT FOR `labory-lane`: the Huntington’s Solano-Reeve record for the Alanis Vineyard Tract runs “Sainsevain St. to Labory Lane”, so these two are the east and west bounds of the same ground, and both go in the same decade — one to a generic in 1888, the other to abandonment. The Frenchtown Confidential description of Labory Lane as corresponding to “Aliso Street’s transition into Commercial Street” is the same observation from the other side.",
    possiblySameAs: null,
    aliases: []
  },

  "lazard-street": {
    spellings: [{ forms: ["Lazard Street"] }],
    namedAfter: "Probably {{Solomon Lazard}} (c. 1826–1916), the Lorraine-born merchant who co-founded the Los Angeles City Water Company — a street “in the heart of Frenchtown”, on ground his circle owned",
    namedAfterLink: "https://en.wikipedia.org/wiki/Solomon_Lazard",
    namedAfterApproved: "Probably {{Solomon Lazard}} (c. 1826–1916), the Lorraine-born merchant who co-founded the Los Angeles City Water Company — a street “in the heart of Frenchtown”, on ground his circle owned",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person","foreign"],
    sources: [
      { title: "Frenchtown Confidential: The Most Trusted Citizen in 1850s L.A. — “A street in the heart of Frenchtown was named Lazard Street.”",
        url: "https://frenchtownconfidential.blogspot.com/2018/04/the-most-trusted-citizen-in-1850s-la.html" }
    ],
    basis: "attested",
    disputed: false,
    note: "Lettered on documents/mr002-526-p1 and documents/mr004-012-p2, in the French quarter east of Alameda. Lazard came from Lorraine, was among the most prominent merchants of 1850s Los Angeles, and with Prudent Beaudry and Dr. John S. Griffin founded the Los Angeles City Water Company in 1868.",
    internalNote: "Moved from names-new.js 2026-09-17. HEDGED ON PURPOSE: the sentence naming the street appears in a post about Solomon Lazard, which is what licenses the attribution, but no source says outright that the street honours him rather than the family or the firm — hence “Probably”, the same footing as `agatha`. ⚠ BIRTH YEAR IN DISPUTE: Wikipedia gives 1827, other genealogy 1826; unresolved, so the entity hedges with “c.”. ⚠ A Lazard Street survives in the city registry but in Thomas Bros. grid 482, the north San Fernando Valley — a different street; the downtown one is gone. NOT COVERED BY KINES. The Jewish Museum of the American West page on Lazard, which is likely the best single source, returned “Your Host has been locked out” and is worth one retry.",
    possiblySameAs: null,
    aliases: []
  },

  "weill": {
    spellings: [{ forms: ["Weill Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "Los Angeles Herald, Oct. 11, 1888 — the special committee’s street-name list: “Jackson St. and Weill St., changed to Sepulveda St.” and, separately, “Cedar St., in A. Weill tract, changed to Hemlock St.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18881011.1.3" }
    ],
    basis: "none",
    searched: "extensive",
    disputed: false,
    note: "Lettered on documents/mr002-526-p2 and documents/mr004-012-p2, in the French quarter east of Alameda. In October 1888 the city council’s street-name committee proposed folding Weill Street, together with a Jackson Street, into Sepulveda Street, and the name is gone from Los Angeles today. The same list records an “A. Weill tract” elsewhere in the city, so the family had a recorded subdivision of its own by 1888; no Weill of this quarter has been identified by name.",
    internalNote: "Moved from names-new.js 2026-09-17. Graded `extensive` because the obvious circle was searched directly and came back empty: the Jewish Museum of the American West's own index of French-Jewish Californians has only Alphonse Weill of Bakersfield and Michel David Weill of San Francisco — no Los Angeles Weill. Also checked and empty: Kines (explicit no-match), Garrigues, the city registry. ★ THE ONE UNTESTED LEAD is the spelling: a “Weil Block” (one L) is recorded in downtown Los Angeles, and whether Weill Street is that Weil misrendered has not been tried. ✅ NEWMARK HAS NOW BEEN SEARCHED, 2026-09-17, and the answer is a clean ZERO — no Weill, no Weil. Kenny fetched the Gutenberg text after archive.org’s full-text endpoint proved to be serving stale cached results (see CLAUDE.md). That is a meaningful negative rather than a gap: Newmark names 33 Sainsevains and knew the Alameda-Street merchant world street by street, so a Weill of any standing there would be in him. It also weakens the spelling lead rather than strengthening it — a “Weil Block” prominent enough to be recorded downtown would be in Newmark too, and is not. ★★ TWO NEW HANDLES from documents/lah-1888-10-11, transcribed in full 2026-09-17. (1) THE STREET’S FATE: “Jackson St. and Weill St., changed to Sepulveda St.” — the name did not merely fade, it was culled in the Oct. 1888 duplicate sweep, folded in with a Jackson Street. (2) AN INITIAL AND A TRACT: “Cedar St., in A. WEILL TRACT, changed to Hemlock St.” The family had a recorded subdivision in Los Angeles by 1888, which means a filing in the County map books with the subdivider’s full name in its title block — the first hard, findable handle on the man, and a better next step than any further open-web search. ⚠ That tract is NOT the ground this entity sits on: Cedar and Hemlock are elsewhere in the city, so the A. Weill tract is a sibling filing, not this street’s own sheet." +
      " ★ 2026-09-21, THE HOLDING LOCATED (from the 2026-09-18 full-resolution reading of documents/stevenson-1884-hi-res; findings in inbox/stevenson-1884 — what is actually on it.md): Stevenson’s 1884 city map letters “A. WEILL, 56.64 acres” south-east of downtown, between the holdings of O. J. Mairs, J. Philbin, Goetz and H. Niemaier. Still no first name, and nothing yet ties this holding to the 1888 list’s “A. Weill tract” or to this street’s ground. But a placed holding turns the County map-book hunt from a name search into a location search.",
    possiblySameAs: null, aliases: []
  },

  "amelia": {
    spellings: [{ forms: ["Amelia Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “Amelia St. is N. Garey St., south of Commercial St.”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" },
      { title: "L.A. Street Names: Garey Street — Garey Street “later absorbed the former Amelia and Messer streets”",
        url: "https://lastreetnames.com/street/garey-street/" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "A woman's given name on the vineyard tracts east of Alameda (documents/mr002-526-p1 and -p2). It was absorbed into North Garey Street, south of Commercial.",
    internalNote: "Moved from names-new.js 2026-09-17. The `ida-street` shape again: a given name on a family quarter with no individual behind it. The obvious candidates were checked and are not Amelia — Ducommun's wives were Berthe and Leonide. ★ NOTE THE COMPANY IT KEEPS: `garey` absorbed both Amelia and `messer-street`, so three entities meet on that corridor and the Garey page is the hinge for all of them.",
    possiblySameAs: null, aliases: []
  },

  "labory-lane": {
    spellings: [{ forms: ["Labory Lane"] }],
    namedAfter: "{{Antonio Labory}} (b. c. 1819 in Bordeaux), a French vintner and sheep rancher of the El Aliso circle, in Los Angeles from the late 1840s, whose ground this lane served",
    namedAfterLink: "https://cdnc.ucr.edu/?a=d&d=LAH18870520.1.1",
    namedAfterApproved: "{{Antonio Labory}} (b. c. 1819 in Bordeaux), a French vintner and sheep rancher of the El Aliso circle, in Los Angeles from the late 1840s, whose ground this lane served",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person","landowner","foreign"],
    sources: [
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “Labory Lane ran east of the Southern Pacific tracks to Lafayette, downtown (now abandoned).”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" },
      { title: "Frenchtown Confidential — “Aliso Street's transition into Commercial Street corresponds closely to (now-gone) Labory Lane, which was originally the access path from Alameda Street to the Alanis property.”",
        url: "https://frenchtownconfidential.blogspot.com/2018/01/breaking-news-el-aliso-vineyard-was-not.html" },
      { title: "Los Angeles Herald, Aug. 3, 1887 — a Vignes biography: “Here Mr. Vignes engaged in the vintage business in company with such men as Pedro Sansevine and H. Labory”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18870803.1.11" },
      { title: "Los Angeles Herald, Mar. 4, 1874: “Simon Levy has bought 4,000 sheep of Antonio Labory, and has also rented his ranch for a year.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18740304.1.4" }
    ],
    basis: "inferred",
    disputed: false,
    note: "Originally the access path from Alameda Street to the Alanis property, running east of the Southern Pacific tracks to Lafayette Street, and now abandoned. There was one Labory family in Los Angeles and it belonged to exactly this quarter: Antonio Labory, born in Bordeaux about 1819, was a schoolmate of Jean-Louis Vignes's brother Vital, landed in San Francisco in 1844 and came to Los Angeles a few years later, where he was still living in 1887; an H. Labory was in the vintage business at the El Aliso alongside Pedro Sainsevain. In 1874 Antonio Labory sold 4,000 sheep and rented out his ranch for a year. No document says the lane carries his name, and no other Labory is known here.",
    internalNote: "Moved from names-new.js 2026-09-17. ✔ THE SPELLING IS SETTLED: Kenny confirmed Labory on 2026-09-17, and the entity id, the spelling and the row's `asWritten` on documents/mr002-526-p1 were all corrected from “Labury” together. The tool had minted it from a misread of the ink; two independent sources spell it Labory — Garrigues, and the Huntington's Solano-Reeve catalogue record for the Alanis Vineyard Tract (“Sainsevain St. to Labory Lane”). ★★ THE MAN IS FOUND, 2026-09-17, from three CDNC clippings Kenny supplied — and the guess in the sentence this replaces (“a French surname of a landholder fronting the lane”) turns out to be right. ANTONIO LABORY: born Bordeaux c. 1819 (“sixty-eight summers” in May 1887), schoolmate of Vital F. Vignes, San Francisco 1844, Los Angeles by the late 1840s, sheep rancher — he sells 4,000 head to Simon Levy in Mar. 1874 and rents out the ranch — and a guest at the Vignes house-warming in 1887. A separate Herald biography of the younger Vignes names an H. LABORY in the vintage business at the Aliso “in company with such men as Pedro Sansevine”: same surname, same vineyard, probably the same household. ★ WHY `inferred` AND NOT `attested`: no source connects the man to the lane. The anchor is independently sourced three times, and the inference rests on four things at once — the lane is in the French quarter, it ran to the Alanis property with Sainsevain Street at its other end, its neighbours are the Aliso vineyard circle by name, and Antonio Labory is the only Labory in Los Angeles in any source found. ✅ THE NEGATIVE THAT STRENGTHENS IT: Harris Newmark's Sixty Years in Southern California, searched in full 2026-09-17, has ZERO hits for Labory or Labury — against 33 for Sainsevain. Newmark knew that circle intimately, so his silence fits a rancher on its edge rather than contradicting the identification. NEXT STEP if anyone wants `attested`: the 1870 or 1880 census for the Labory household, or a Calvary Cemetery record, to fix the relationship between Antonio and H. NOT COVERED BY KINES.",
    possiblySameAs: null,
    aliases: []
  },

  "keller": {
    spellings: [{ forms: ["Keller Street"] }],
    namedAfter: "{{Matthew Keller}} (c. 1811–1881), the Irish-born vintner known as “Don Mateo”, one of the promoters of the Aliso Tract on which this street was laid out",
    namedAfterLink: "https://en.wikipedia.org/wiki/Matthew_Keller",
    namedAfterApproved: "{{Matthew Keller}} (c. 1811–1881), the Irish-born vintner known as “Don Mateo”, one of the promoters of the Aliso Tract on which this street was laid out",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person","landowner"],
    sources: [
      { title: "Los Angeles Revisited: Downtown's Mateo Street & Keller Street — “Keller was one of the promoters of the Aliso Tract (surveyed in 1869)… Keller Street was a part of the Aliso Tract.” and “Originally, Keller Street was the northern most section of the Aliso Tract.”",
        url: "https://losangelesrevisited.blogspot.com/2011/02/downtowns-mateo-street-keller-street.html" }
    ],
    basis: "attested",
    sharesWarrantWith: ["mateo"],
    disputed: false,
    note: "The same man as Mateo Street, on the tract he helped promote. Keller's adopted name “Don Mateo” reflected his naturalised Mexican citizenship; by the 1860s he had a vineyard and wine works near Alameda and Seventh, and in 1862 he bought Rancho Topanga Malibu Sequit.",
    internalNote: "Moved from names-new.js 2026-09-17. ⚠ KINES HAS NO KELLER STREET PAGE (404) — his Keller material is all on the Mateo Street page, the filed-under-another-street pattern again, which is why `sharesWarrantWith` points at `mateo`. The Los Angeles Revisited post is the better source for THIS street because it is the one that places Keller in the Aliso Tract and says Keller Street was part of it. ⚠ That post dates the Malibu purchase to 1862 and never uses the phrase “Rising Sun”, where Kines has 1857 and the Rising Sun Vineyard — the two disagree and `mateo`'s note follows Kines. Survives, grid 634H3.",
    possiblySameAs: null,
    aliases: []
  },

  "ducommun": {
    spellings: [{ forms: ["Ducommun Street"] }],
    namedAfter: "{{Charles Louis Ducommun}} (1820–1896), the watchmaker turned general merchant who had a mansion on this street — French-born, Swiss-raised, and in business in Los Angeles from 1849",
    namedAfterLink: "https://en.wikipedia.org/wiki/Ducommun",
    namedAfterApproved: "{{Charles Louis Ducommun}} (1820–1896), the watchmaker turned general merchant who had a mansion on this street — French-born, Swiss-raised, and in business in Los Angeles from 1849",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person","landowner","foreign"],
    sources: [
      { title: "L.A. Street Names: Ducommun Street — “This street, named by 1875, honors Charles Louis Ducommun (1820-1896), who had a mansion here… in 1849, Ducommun set up a watchmaking and jewelry shop here and soon expanded it into a general store”",
        url: "https://lastreetnames.com/street/ducommun-street/" },
      { title: "Water and Power Associates: Early Ducommun Yard — “Mr. Chas. Ducommun, for whom this street was named, was one of the original stockholders and a director of the Los Angeles City Water Works”",
        url: "https://waterandpower.org/museum/Early_Ducommun_Yard.html" }
    ],
    basis: "attested",
    disputed: false,
    note: "Named by 1875 for the merchant who lived on it. Ducommun's store sold hardware, guns, eyeglasses, stationery and much else; his sons carried the firm on into metal supply, and Ducommun Inc. is often called California's oldest company. He was also an original stockholder and director of the Los Angeles City Water Works.",
    internalNote: "Moved from names-new.js 2026-09-17. Kines is careful that the early biography is contested — “Reports on Ducommun's first three decades vary”, and he was “most likely born in France and raised in Switzerland”, so the common “Swiss-born” shorthand is wrong and is avoided here. Ducommun is also one of the two men who commissioned the Solano-Reeve survey of this quarter, with I. W. Hellman, which is why his name recurs across the cluster. Survives, grid 634G4; 800 Ducommun St geocodes to 34.05169,−118.23140.",
    possiblySameAs: null,
    aliases: []
  },

  "center-street": {
    spellings: [{ forms: ["Center Street"] }],
    namedAfter: "Its position at the centre of the tract — a position name, not a namesake",
    namedAfterLink: null,
    categories: ["descriptive"],
    sources: [],
    basis: "intrinsic",
    disputed: false,
    note: "Lettered on documents/mr004-012-p2 and documents/tr0201-001-p2, east of Alameda. It survives.",
    internalNote: "Moved from names-new.js 2026-09-17. Graded `intrinsic` on the `short-street-chavez` precedent — the occasion is the street's own position and there is nothing external left to find. The Huntington's Solano-Reeve collection has an Aliso Tract sheet titled “Macy Street from Center to Keller Street and bridge”, which independently attests the name on this ground. NOT COVERED BY KINES. Survives in grid 634H4, the same square as Jackson and next to Keller.",
    possiblySameAs: null, aliases: []
  },

  "front-st": {
    spellings: [{ forms: ["Front Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on documents/mr004-012-p2. Nothing found says what it fronted.",
    internalNote: "Moved from names-new.js 2026-09-17. A Front Street usually fronts something — a river, a railroad, a wharf — and here either the Los Angeles River or the Southern Pacific line would do, but nothing establishes which, so this stays `none` rather than being graded `intrinsic` alongside `center-street`. The one Front Street in the city registry is in grid 595, well north, and is probably a different street. NOT COVERED BY KINES; absent from Garrigues.",
    possiblySameAs: null, aliases: []
  },

  "nina-st": {
    spellings: [{ forms: ["Nina Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on documents/tr0014-111b, Tract No. 320 of 1908. Nothing found says who Nina was.",
    internalNote: "Moved from names-new.js 2026-09-17. ⚠ TWO DECOYS, both checked: Kines's Nina Street is PASADENA's, for Nina Rose Wachtel, daughter of L. J. Rose — a different street entirely. And Garrigues's “Nina St., south of Lancaster Ave., is DeNeve Lane (31)” is ZIP 90031, Lincoln Heights, nowhere near Tract No. 320 — so the DeNeve renaming must NOT be attached to this street. A woman's given name on a 1908 tract is most likely a developer's relative, and Tract No. 320's subdivider is the thing to chase.",
    possiblySameAs: null, aliases: []
  },

  "jackson-st": {
    spellings: [{ forms: ["Jackson Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on four sheets from 1908 to 1936 east of Alameda, running due east beside Ducommun Street. The eastern end survives. Nothing found says who Jackson was.",
    internalNote: "Moved from names-new.js 2026-09-17. NOT COVERED BY KINES for this street — his twenty Jackson results are all elsewhere. Andrew Jackson is the obvious guess and nothing supports it here; the nearest analogue is Kines's Roxford Street, “born in 1885 as Jackson Avenue, in honor of President Andrew Jackson”, which shows the convention was live in 1880s Los Angeles but is evidence about a different street. ⚠ SEE `jackson-st-little-tokyo`: the two are kept apart and the case is set out there. One datum bearing on it — the city registry has exactly ONE Jackson Street, which is consistent with the diagonal one being gone rather than with the two being one street.",
    possiblySameAs: "jackson-st-little-tokyo", aliases: []
  },

  "jackson-st-little-tokyo": {
    spellings: [{ forms: ["Jackson Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "A vanished street lettered on the Alvarado Tract of July 1888 (documents/mr006-308), running south-east about 125 m west of the Jackson Street that survives. Nothing found says who Jackson was.",
    internalNote: "Moved from names-new.js 2026-09-17. ⚠ SEPARATE FROM `jackson-st` BY §3'S DEFAULT, AND THE QUESTION IS OPEN — recorded in `possiblySameAs` on both. The geometry: this row runs 34.05245,−118.24164 → 34.05132,−118.24019, a 45° diagonal, while every `jackson-st` row is essentially due east at lat 34.051; the gap between them is about 125 m and falls near Alameda. One street bending at Alameda and one street lost in the middle are both consistent with that, and so are two different streets. Kept apart because merging fabricates a transfer that may never have happened, while a spurious duplicate is only clutter. ✔ THE ID IS CORRECT — an earlier note here called it Alvarado/Chinatown ground and that was wrong (corrected 2026-09-17). The row runs 34.05245,−118.24164 → 34.05132,−118.24019, which brackets the modern Judge John Aiso Street corridor (34.05039–34.05246, −118.24089–−118.23971) with Onizuka Street immediately south. That is Little Tokyo, and “Alvarado Tract” is the sheet's title, not its neighbourhood.",
    possiblySameAs: "jackson-st", aliases: []
  },

  "lafayette-french": {
    spellings: [{ forms: ["Lafayette Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “Lafayette St. ran bet. Commercial & Turner, downtown (now abandoned).”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "A vanished street east of Alameda, between Commercial and Turner, lettered on the Alanis Vineyard Tract of 1869 (documents/mr002-526-p2) and still on a 1908 tract. Labory Lane ran east to meet it. The Marquis de Lafayette is the obvious reading and no source confirms it.",
    internalNote: "Moved from names-new.js 2026-09-17; renamed from `lafayette-street` and split the same day, on Kenny's word. ✔ IT NOW HOLDS ONLY THE EASTERN STREET — the two rows in the French quarter near Alameda. The two 1875 rows on modern BIXEL STREET, 2.3 km west, went to `lafayette-bixel`, where they belong: the old split was drawn on the ink (“Av.” against “St.”) and the ink varies on one street, so only the ground separates them. The id says “french” rather than “aliso” at Kenny's direction, because the ground is the French quarter and not only the Aliso vineyard. ⚠ NOT COVERED BY KINES: his four Lafayette results are Lafayette Park Place, La Fayette Road, and two unrelated streets, none of them this one, and his Bixel Street page never mentions a Lafayette predecessor.",
    possiblySameAs: "lafayette-bixel", aliases: []
  },

  "lafayette-bixel": {
    // Ordered: the 1875 sheets letter "LAFAYETTE ST.", the 1884 sheet
    // "Lafayette Av." — one street, respelt, on the Bixel Street corridor.
    spellings: [{ forms: ["Lafayette Street"] }, { forms: ["Lafayette Avenue"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "Los Angeles Herald, Oct. 11, 1888 — the special committee’s street-name list: “La Fayett Ave. in W part of city, changed to Contra Costa St.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18881011.1.3" }
    ],
    basis: "none",
    searched: "partial",
    possiblySameAs: null,
    disputed: false,
    note: "Lettered “LAFAYETTE ST.” on P. Beaudry Subdivision B of May 1875 (documents/mr003-046-p1 and -p2) and “Lafayette Av.” on the Crown Hill sheet of November 1884 (documents/mr006-115), along what is now Bixel Street. Bixel took the corridor in 1889. The Marquis de Lafayette is the obvious reading and no source confirms it. In October 1888 the city council’s street-name committee proposed renaming it Contra Costa Street; no Contra Costa Street was ever laid out here, and the corridor took Bixel instead the following year.",
    internalNote: "Moved from names-new.js 2026-09-17; renamed from `lafayette-ave` and given its two missing rows the same day, on Kenny's word. ★ THIS IS THE WEST-SIDE LAFAYETTE, and the split from `lafayette-french` is by GROUND, not by ink: the old `lafayette-ave`/`lafayette-street` pair was divided on “Av.” against “St.”, which is the wrong axis because the ink varies on this one street. Its 1884 row sits at 34.05777,−118.25967, essentially touching where documents/mr003-046-p1 starts (34.05811,−118.25945); the two 1875 sheets came here from `lafayette-french`, which keeps only the vanished eastern pair 2.3 km away. Bixel took the corridor in 1889, per Kines's Anton Bixel page, though he does not name a predecessor. NOT COVERED BY KINES for Lafayette itself. ★ A PROPOSAL THAT LOST, found 2026-09-17: documents/lah-1888-10-11 has “La Fayett Ave. in W part of city, changed to Contra Costa St.” (the spelling is the paper’s). There is no Contra Costa Street in Los Angeles, and Bixel took this corridor in 1889 — so this is a clean, dated instance of the committee choosing a name that simply did not stick, which is exactly why a committee’s proposal must not be written as a change row until the instrument that enacted it is in hand. ★ IT ALSO SETTLES A SMALL THING: the committee locates it as “in W part of city”, and its Lafayette is a single street with one entry — no second Lafayette anywhere in the 199-item list. For 1888 at least, the split from `lafayette-french` is invisible to the council, which fits `lafayette-french` having already vanished by then.",
    possiblySameAs: "lafayette-french", aliases: []
  },

  "potts-st": {
    spellings: [{ forms: ["Potts Street"] }],
    namedAfter: "{{J. Wesley Potts}}, Prudent Beaudry’s partner in opening Temple Street, arrived in 1852, later known about town as a weather prophet",
    namedAfterLink: null,
    namedAfterApproved: "{{J. Wesley Potts}}, Prudent Beaudry’s partner in opening Temple Street, arrived in 1852, later known about town as a weather prophet",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person","landowner"],
    sources: [
      { title: "Harris Newmark, Sixty Years in Southern California, 1853–1913 (1916), p. 61 — “Temple Street had not then been opened by Beaudry and Potts, although there was a little cul-de-sac extending west from Spring Street”; and p. 126, the biography of J. Wesley Potts. Newmark’s own index runs the two together: “Potts, J. Wesley, 61, 126”.",
        url: "https://www.gutenberg.org/ebooks/44571" }
    ],
    basis: "inferred",
    disputed: false,
    note: "Lettered on P. Beaudry Subdivision B of May 1875 (documents/mr003-046-p1 and -p2). Harris Newmark names Beaudry’s partner: Temple Street, he writes, “had not then been opened by Beaudry and Potts”. The Potts of that pairing is J. Wesley Potts, who reached Los Angeles from Texas in September, 1852 with nothing — he hauled dirt in a hand-cart to patch the streets, peddled fruit from a basket, went to the mines and came back, raised vegetables and put the first locally grown sweet potatoes on the market, and was later “widely known as a ‘weather prophet’ — with predictions quite as likely to be worthless as to come true.”",
    noteApproved: "Lettered on P. Beaudry Subdivision B of May 1875 (documents/mr003-046-p1 and -p2). Harris Newmark names Beaudry’s partner: Temple Street, he writes, “had not then been opened by Beaudry and Potts”. The Potts of that pairing is J. Wesley Potts, who reached Los Angeles from Texas in September, 1852 with nothing — he hauled dirt in a hand-cart to patch the streets, peddled fruit from a basket, went to the mines and came back, raised vegetables and put the first locally grown sweet potatoes on the market, and was later “widely known as a ‘weather prophet’ — with predictions quite as likely to be worthless as to come true.”",
    noteApprovedOn: "2026-09-17",
    internalNote: "Moved from names-new.js 2026-09-17. ★★ THE REJECTION RECORDED BELOW IS REVERSED, 2026-09-17, and it is left in place verbatim so the reversal can be checked. Harris Newmark’s Sixty Years in Southern California — searchable in full since Kenny fetched it — supplies in one clause the exact link the rejection said was missing: “Temple Street had not then been opened by BEAUDRY AND POTTS.” Potts was Prudent Beaudry’s partner in street-opening, and this street is on Beaudry’s own subdivision. Newmark’s index (“Potts, J. Wesley, 61, 126”) identifies that Potts with the J. Wesley Potts of his p. 126 biography, so it is the same man the rejection had already found under the initials James W. ★ AND THE CHRONOLOGICAL OBJECTION FALLS WITH IT. The rejection turned on his entering the Common Council in Dec. 1877, two years after the 1875 sheet — but the Council was never the relevant date. The partnership with Beaudry predates it: Newmark is describing the townscape of the early 1850s when he says Temple Street had not YET been opened by them, so by 1875 the two had been in business together for two decades. ★ `inferred`, not `attested`: Newmark names the partnership, not the street. What would settle it is the title block or dedication of documents/mr003-046, or a deed between Beaudry and Potts. THE ORIGINAL REJECTION, KEPT VERBATIM: ⚠ CONSIDERED AND NOT ADOPTED, recorded so nobody chases it twice: James W. Potts (1830–1896), Los Angeles merchant, landowner and Common Council member, nicknamed “The Prophet” for his weather columns, is the only Los Angeles Potts of the era. Two things stop it — nothing whatever links him to Beaudry or to any subdivision, and the chronology runs the wrong way, since the sheet is 1875 and he entered the Council in December 1877. NOT COVERED BY KINES (his only Potts is a man from Pottsville); absent from the full P block of Garrigues; gone from the city registry.",
    possiblySameAs: null,
    aliases: []
  },

  // ---- Wright's Subdivision and the Harvey Tract --------------------------

  "wright-street": {
    spellings: [{ forms: ["Wright Street"] }],
    namedAfter: "{{F. H. Wright}}, at whose request the plat that letters this street was recorded, and for whose subdivision it is titled — the man himself is untraced",
    namedAfterLink: null,
    categories: ["landowner"],
    sources: [],
    basis: "eponymous",
    disputed: false,
    note: "Lettered on Wright's Subdivision of January 1884 (documents/mr005-431), south-west of downtown, which the sheet records as made at the request of F. H. Wright. The subdivision's own title is where the name comes from. It survives.",
    internalNote: "Moved from names-new.js 2026-09-17. The `parker-drive` and `wilde-st` shape: the plat title is self-documenting and the man is not identified, so `eponymous` with `landowner` and a namedAfter that names him without placing him. ★ THE CARTOUCHE WAS READ 2026-09-17 AND IT KILLS THE SURVEYOR THEORY: the sheet says it is recorded **at the request of F. H. Wright**, so the Wright of Wright's Subdivision is F. H. Wright — a client, with different initials from **E. T. Wright** (1851–1917), the County Surveyor from 1884 who drew the Angeleno Heights sheets. Two different Wrights, and the one who matters here is F. H. Kines has no F. H. Wright; the initials are now the thing to search on, and a city directory or a deed for this ground is the route. 1400 Wright St geocodes to 34.0394,−118.2726, matching the sheet. NOT COVERED BY KINES.",
    possiblySameAs: null, aliases: []
  },

  "cherry-street": {
    spellings: [{ forms: ["Cherry Street"] }],
    namedAfter: "{{The cherry}} — nothing documents why the name was chosen",
    namedAfterLink: "https://en.wikipedia.org/wiki/Cherry",
    categories: ["tree"],
    sources: [],
    basis: "lexical",
    disputed: false,
    note: "Lettered on Wright's Subdivision of January 1884 (documents/mr005-431) and still Cherry Street today.",
    internalNote: "Moved from names-new.js 2026-09-17. Graded `lexical` on the `olive` precedent. ⚠ THE PINE-BECAME-CHERRY LEAD IS NOT CONFIRMED AND THE DATE ARGUES AGAINST IT: research-leads.md records an 1890s ordinance renaming a Pine Street to Cherry, but this Cherry is already on a sheet of January 1884, years earlier — so either the ordinance renamed a DIFFERENT Pine somewhere else, or the lead is about another Cherry. Garrigues's only Pine is the Mount Washington one that became Lynn Street. Nothing here should be joined to that ordinance without its extent. NOT COVERED BY KINES. Survives in grid 634C5, the same square as Wright Street.",
    possiblySameAs: null, aliases: []
  },

  "rouland-street": {
    spellings: [{ forms: ["Rouland Street", "Rowland Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "Los Angeles Herald, Oct. 11, 1888 — the special committee’s street-name list: “Virginia St., in SW. part of city, changed to Rouland St.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18881011.1.3" },
      { title: "Los Angeles Herald, Nov. 13, 1889 — the same ordinance “was read and adopted” at the Council meeting of Nov. 12",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18891113.1.2" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered “ROULAND STREET” on Wright's Subdivision of January 1884 (documents/mr005-431) and “Rowland St” on the Harvey Tract of 1886 (documents/mr010-077). The numbering ordinance read to the Council on Nov. 5, 1889 and adopted a week later folded “Pine and Rowland” into Sixteenth Street. Nothing found says who he was. In October 1888 the city council’s street-name committee proposed extending the name over a neighbouring Virginia Street in the south-west of the city.",
    internalNote: "Moved from names-new.js 2026-09-17. ⚠ THE SPELLING IS NOT SETTLED and both forms are carried as one spelling period, because the two sheets disagree and the ordinance uses the commoner form. My reading, unproven: “Rouland” on M.R. 5-431 is likelier to be original — it is the sheet that coins the name and sets it in capitals as a street label — and “Rowland” is a draftsman's normalisation toward the far commoner surname. ⚠ GARRIGUES'S ROWLAND IS A DIFFERENT STREET: “Rowland St., west of Vermont, is 17th Place (06)” is 2 km west and became 17th PLACE, not Sixteenth Street, so it does not corroborate the ordinance and is probably a third name. ⚠ The La Puente Rowlands (John Rowland, Sheriff William R. Rowland) are the names that surface and there is no evidence they are meant. Gone from the city registry. ★ THE NAME WAS SPREADING, 2026-09-17: documents/lah-1888-10-11 carries “Virginia St., in SW. part of city, changed to Rouland St.” ⚠ AND THAT IS ODD, because Rouland and Virginia are lettered as two DIFFERENT streets on the same two sheets this entity cites — mr005-431 and mr010-077. So in 1888 the committee is not coining a name but taking one already on the block and putting it on the street beside it, which would leave the two Roulands adjacent and parallel. Before any row is drawn, the geometry needs checking: if the Virginia on those sheets is `virginia-conv-center`, the two entities end up sharing a name and the question of whether they are one lineage reopens. ⚠ NOTE ALSO that this makes the spelling question sharper, not softer — a name being spread by a council committee in 1888 is exactly when a draftsman’s normalisation toward “Rowland” would take hold, which fits the 1889 ordinance using that form.",
    possiblySameAs: null, aliases: []
  },

  "adele-st": {
    spellings: [{ forms: ["Adele Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "Los Angeles Herald, Nov. 13, 1889 — the same ordinance “was read and adopted” at the Council meeting of Nov. 12",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18891113.1.2" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "A woman's given name on the Harvey Tract of 1886 (documents/mr010-077). The numbering ordinance read to the Council on Nov. 5, 1889 and adopted a week later folded “Laurel and Adele” into Fifteenth Street. Nothing found says who she was.",
    internalNote: "Moved from names-new.js 2026-09-17. ★ THE PAIR TO `laurel-dtla`: the same ordinance clause takes both into Fifteenth Street, and Garrigues independently has “Laurel St., bet. Pacific & Magnolia, is part of W. 15th St. (06)”. So Adele's end is dated even though its namesake is not. The `ida-street` shape otherwise — a given name with the family untraced. Searched and empty: Kines (no Adele Street; no Harvey Tract or 1886 Harvey subdivider anywhere on the site), the city registry (the only Adeles are in Sunland), Garrigues (absent, consistent with its having gone before the 1903 map). Identifying the Harvey Tract's owner is the way in.",
    possiblySameAs: null, aliases: []
  },

  "virginia-conv-center": {
    spellings: [{ forms: ["Virginia Street"] }],
    namedAfter: "{{Virginia}} — no source says so; the state is simply what the word names",
    namedAfterLink: "https://en.wikipedia.org/wiki/Virginia",
    categories: ["state"],
    sources: [
      { title: "Los Angeles Herald, Oct. 11, 1888 — the special committee’s street-name list, which disposes of all four of the city’s Virginias at once: Boyle Heights keeps the name, the SE one becomes Lion Street, “Virginia St., in SW. part of city, changed to Rouland St.”, and the W one becomes Toluca Street",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18881011.1.3" },
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “De Long St. bet. 16th (present Venice Blvd.) & Pico, is under the L.A. Convention Center (14)”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "guess",
    sharesWarrantWith: ["nevada-1886"],
    disputed: false,
    note: "Lettered on Wright's Subdivision of January 1884 (documents/mr005-431) and on the Harvey Tract of 1886 (documents/mr010-077), along what became Delong Street — itself now largely under the Los Angeles Convention Center. The October 1888 duplicate cull dealt with four Virginias at once: the Boyle Heights one kept the name, one became Lion Street, one Toluca Street, and the one in the south-west of the city was to become Rouland Street.",
    internalNote: "Moved from names-new.js 2026-09-17; renamed from `virginia-st` to `virginia-conv-center` the same day, for the ground it sits on. ⚠ NOT `virginia-st-angeleno-hgts`, which is 2.4 km north on modern Toluca Street. ★ TESTED FOR COLLINEARITY 2026-09-17 AND THE ANSWER IS NO, despite the two bearing only 4.7° apart (Delong 29.2°, Toluca 24.5°): that parallelism belongs to the street grid, not to these two — Union Avenue bears 24.3°, Lucas 25.8°, Bixel 30.5° — and Delong's axis extended north passes within 12 m of Bellevue, Temple, 3rd, Wilshire, Court, Boston, Bixel and Emerald while passing 126 m from Toluca. Over 2.6 km of rectilinear grid the test has no power, and Toluca does not even pass it well. Kines's Toluca page is what explains why there are two: this was “one of several called ‘Virginia’” before the October 1888 duplicate cull. ⚠ WHEN THIS ONE BECAME DELONG IS NOT SOURCED; the same 1888 cull is the obvious occasion and nobody says so. `guess` with the `nevada-1886` wording rather than `pattern`, because unlike the Angeleno Heights Virginia this sheet has no state-name set around it — its neighbours are Cherry, Wright and Rouland. ★★ THE CULL ITSELF IS NOW IN THE CORPUS, 2026-09-17, and it names this one’s intended successor: documents/lah-1888-10-11 has “Virginia St., in SW. part of city, changed to Rouland St.” This street is in the south-west of the city, and ROULAND STREET IS LETTERED ON BOTH OF THIS ENTITY’S OWN SHEETS (mr005-431 and mr010-077) as a separate street — so the committee was extending the neighbouring name over this one. ⚠ THAT COMPLICATES THE DELONG STORY. This entity’s note says it became Delong Street and that “when this one became Delong is not sourced; the same 1888 cull is the obvious occasion”. The cull is now readable and it says ROULAND, not Delong — so either the Rouland proposal failed and Delong came later from somewhere else, or this Virginia is not the SW one the committee meant. The geometry of Rouland against Virginia on mr005-431 is what decides it, and it has not been run. See `rouland-street`.",
    possiblySameAs: null, aliases: []
  },

  // ---- Beaudry Avenue, and the rest --------------------------------------

  "beaudry-avenue": {
    spellings: [{ forms: ["Beaudry Avenue"] }],
    namedAfter: "{{Prudent Beaudry}} (c. 1819–1893), mayor of Los Angeles 1874–76 and the promoter who bought up and subdivided the hills west of downtown",
    namedAfterLink: "https://en.wikipedia.org/wiki/Prudent_Beaudry",
    namedAfterApproved: "{{Prudent Beaudry}} (c. 1819–1893), mayor of Los Angeles 1874–76 and the promoter who bought up and subdivided the hills west of downtown",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person","politician","mayor","landowner","foreign"],
    sources: [
      { title: "L.A. Street Names: Beaudry Avenue — “(Beaudry Avenue itself was born Beaudry Street, at the corner of 6th, on 1868's bluntly-titled Beaudry tract.)” and “Beaudry's specialty was buying up the seemingly uninhabitable hills on what were then the outskirts of town and subdividing them – most notably Bunker Hill, which he likely named.”",
        url: "https://lastreetnames.com/street/beaudry-avenue/" }
    ],
    basis: "attested",
    disputed: false,
    note: "Named for the Montreal-born promoter who moved to Los Angeles in 1852, ran a store at Los Angeles and Aliso Streets until 1867, then went into real estate and made the western hills habitable. He was elected to the City Council in 1871 and to the mayoralty in 1874, presided over the creation of City Park (now Pershing Square), and built a streetcar line along Temple, where he lived. A lifelong bachelor, he died in Los Angeles and is buried in Montreal.",
    internalNote: "Moved from names-new.js 2026-09-17. ⚠⚠ KINES'S ONE CLAUSE ON THE AVENUE COMPLICATES THE SPLIT WITH `beaudry-st` AND KENNY SHOULD SEE IT BEFORE ANY ROWS MOVE. He says the Avenue “was born Beaudry Street, at the corner of 6th, on 1868's bluntly-titled Beaudry tract” — i.e. that Beaudry Street and Beaudry Avenue are ONE lineage on this roadway. The corpus's geometry says something different: the 1868 Beaudry Tract row lettered “Beaudry St” (documents/mr001-462) sits on the line of modern southern FREMONT Avenue, not on modern Beaudry Avenue, and the Park Tract sheets of Jan. 1885 letter “Beaudry avenue” and “Beaudry St” on two PARALLEL roadways about 300 m apart. Both cannot be simply true. ✔ RESOLVED 2026-09-17 in favour of the geometry, on Kenny's word: the five rows were moved here, and the ink rule now holds for all twelve Beaudry rows in the corpus — “Beaudry St” is `beaudry-st` (the Fremont lineage), everything else is this entity. ⚠ Kines has no Fremont Avenue page at all and never mentions the street that became Fremont, so he is silent rather than contradicted. Survives, grid 634F2.",
    possiblySameAs: "beaudry-st",
    aliases: []
  },

  "canal-street-beaudry": {
    spellings: [{ forms: ["Canal Street"] }],
    namedAfter: "The {{Canal and Reservoir Company}}, Prudent Beaudry's own water utility, whose ditches had crossed this hillside since 1868",
    namedAfterLink: "https://en.wikipedia.org/wiki/Bunker_Hill,_Los_Angeles",
    categories: ["company"],
    sources: [
      { title: "Los Angeles Herald, Oct. 11, 1888 — the special committee’s street-name list: “Beaudry Ave., from Third St. north, changed to Canal St.” and “Branch of Beaudry Ave., passing west of Sisters’ Hospital, changed to West Canal St.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18881011.1.3" },
      { title: "Los Angeles Magazine, CityDig — “Monsieur Beaudry managed to wrangle two other L.A. big shots to form the Canal and Reservoir Company, of which Prudent was, prudently, president.”",
        url: "https://lamag.com/lahistory/citydig-1869-map-antique-blueprint-bunker-hill/" }
    ],
    basis: "inferred",
    sharesWarrantWith: ["canal-and-reservoir-st"],
    disputed: false,
    note: "Lettered on the Chadwick Subdivision of December 1886 (documents/mr016-059), along a stretch of what is now Beaudry Avenue. The same block is lettered Beaudry Avenue on a 1917 tract, so Canal gave way to Beaudry in between. In October 1888 the city council’s street-name committee proposed the same change in so many words — “Beaudry Ave., from Third St. north, changed to Canal St.” — and a second one for the branch west of the Sisters’ Hospital, which was to become West Canal Street.",
    internalNote: "Moved from names-new.js 2026-09-17. ⚠ NO SOURCE NAMES THIS STREET; the reading is the same one set out under `canal-and-reservoir-st`, whose warrant it shares. ★ THE OVERLAP IS EXACT and worth keeping: this row runs 34.05694,−118.25625 → 34.05556,−118.25760, and `beaudry-avenue`'s 1917 row runs 34.05666,−118.25653 → 34.05570,−118.25748 — the same stretch of pavement under two names thirty-one years apart, which is a clean Canal → Beaudry renaming waiting for a change row. Garrigues has no Canal entry at all. ★★ A SOURCE AT LAST, 2026-09-17, and it names the pair outright. The sentence above — “NO SOURCE NAMES THIS STREET” — was true of the namesake and is still true of it; what is no longer true is that nothing connects Canal to Beaudry. documents/lah-1888-10-11 has “Beaudry Ave., from Third St. north, changed to Canal St.” ⚠ BUT THE DIRECTION AND THE DATE BOTH NEED CARE. The Chadwick Subdivision of Dec. 1886 (documents/mr016-059) already letters Canal Street on this ground, two years BEFORE the proposal, and the 1917 tract letters Beaudry Avenue on the same block — so the corpus’s own sequence is Canal → Beaudry while the committee wanted Beaudry → Canal. Three readings fit: the committee was regularising a change the subdividers had already made; or Canal was on part of the line and Beaudry on the rest, with the committee tidying the join; or the 1888 proposal failed and Beaudry simply reasserted itself, which is what the 1917 sheet would then be showing. Ordinance No. 48 decides between them. ★ THE BRANCH IS TRACEABLE TOO: “Branch of Beaudry Ave., passing west of Sisters’ Hospital, changed to West Canal St.” is still called West Beaudry Avenue in Dec. 1897, when the city engineer proposes making it SUNSET BOULEVARD and notes that “this change has hitherto been overlooked” (documents/lah-1897-12-07). Sisters’ Hospital fixes the same ground in both. So West Canal was proposed, never took, and the branch went to Sunset instead.",
    possiblySameAs: null, aliases: []
  },

  "colton-st": {
    spellings: [{ forms: ["Colton Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on three tracts between 1908 and 1912 and still Colton Street today. It replaced State Street on the same ground: Edward Doheny's first oil well of 1892 is described as being at the corner of Patton and State, and at the corner of Colton and Patton. Nothing found says who or what Colton was.",
    internalNote: "Moved from names-new.js 2026-09-17. ⚠ DAVID DOUTY COLTON (1831–1878), the Southern Pacific vice-president, is the candidate everyone reaches for and NOTHING supports it — no source ties him to this street or even to Los Angeles. Deliberately not written into namedAfter. ⚠ The 1897 commission that renamed over 300 Los Angeles streets is the likeliest occasion for State → Colton, since a duplicate State Street survives in Boyle Heights, but the ordinance's schedule was not obtained and this is inference. Note also that the 1897 commission demonstrably coined names with nobody behind them — Kines on Estrada Street: “It's doubtful that anyone named Estrada was being honored” — so a Colton with no honouree is a live possibility. ★ THE STATE → COLTON SUCCESSION is now corroborated from outside the corpus by the two descriptions of the Doheny well site. NOT COVERED BY KINES (404).",
    possiblySameAs: null, aliases: []
  },

  "corto-street": {
    spellings: [{ forms: ["Corto Street"] }],
    namedAfter: "Spanish for “short” — it was a short connector between Beaudry and Boylston",
    namedAfterLink: null,
    categories: ["descriptive"],
    sources: [
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “Corto St., bet. Beaudry & Boylston. Abandoned.”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "intrinsic",
    disputed: false,
    note: "A short street between Beaudry Avenue and Boylston Street, now abandoned.",
    internalNote: "Moved from names-new.js 2026-09-17. Graded `intrinsic` on §3.1's own example — “Short Street (it is short)” — with Garrigues confirming that it was in fact a short connector, which is what turns the translation into an occasion. Kines has no entry, but he treats this class the same way elsewhere: his Plata Street is the 1897 commission picking a Spanish word for its meaning rather than a person. Gone from the city registry entirely.",
    possiblySameAs: null, aliases: []
  },

  "delong-street": {
    spellings: [{ forms: ["Delong Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “De Long St. bet. 16th (present Venice Blvd.) & Pico, is under the L.A. Convention Center (14)”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "It replaced Virginia Street on this ground, between 16th Street — now Venice Boulevard — and Pico. Most of it is under the Los Angeles Convention Center. Nothing found says who De Long was.",
    internalNote: "Moved from names-new.js 2026-09-17. ⚠ THE JEANNETTE READING IS UNSUPPORTED and is deliberately not written in: Lt. Cdr. George W. De Long, who died in the Arctic in 1881 and whose remains were repatriated in February 1884, weeks before this tract was recorded, is a tempting fit and NOT ONE SOURCE connects him to any Los Angeles street. Kines has no Delong entry, and searches under “Jeannette” and “Arctic” found nothing filed elsewhere. An ordinary local surname is just as likely. ⚠ The street is absent from the city's own registry, so “survives” would be too strong — a fragment may remain west of the Convention Center. See `virginia-conv-center` for the predecessor. GRADED `guess` 2026-09-18 (Kenny). ORIGIN, corrected: the name is NOT from a tract map — it was assigned by Ordinance No. 48 (N.S.), adopted Apr. 22, 1889 (documents/lah-1889-05-10, text in hand: Virginia street 'extending southwest from Pico street to Rouland street, be changed to De Long street'; the change row there is unconfirmed). The Oct. 1888 committee had proposed Rouland for this Virginia (lah-1888-10-11). So there is no earlier map to find: the first sheet lettering Delong is the 1915 Whiffen Tract (tr0030-086), and the source that could give the reason is the 1888-89 street-naming committee's proceedings, which named streets for people freely (Custer, Cleveland). That also weakens the timing: 1889 is five years after De Long's remains came home, not weeks. DEMOTED to basis none 2026-09-18 (Kenny): with the name assigned in 1889, five years after De Long's death and repatriation, the timing is no anchor at all; the explorer reading stays here as a lead and not on the site.",
    possiblySameAs: null, aliases: []
  },

  "hill-place": {
    spellings: [{ forms: ["Hill Place"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on documents/tr0771-036-p2. It survives as its own street, distinct from Hill Street.",
    internalNote: "Moved from names-new.js 2026-09-17. ⚠ NOT `hill-street-downtown`: the city's own registry keeps Hill Street, Hill Place and Hill Drive as three separate records, so the distinction is the city's and not ours. Presumably named from Hill Street, as `4th Place` is from 4th Street — it shares its sheet with `ord-street`, which is Chinatown ground at Hill Street's northern end — but no source says so and it is not written in. NOT COVERED BY KINES: absent from both his DTLA and Chinatown indexes, which is a checked absence. Absent from Garrigues.",
    possiblySameAs: null, aliases: []
  },

  "ida-street-fourth": {
    spellings: [{ forms: ["Ida Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "A vanished street on the Chadwick Subdivision of December 1886 (documents/mr016-059), west of downtown. Nothing found says who Ida was.",
    internalNote: "Moved from names-new.js 2026-09-17. ✔ THE “-fourth” IN THE ID IS JUSTIFIED and an earlier note here loosely called this ground “Temple-Beaudry”, which was wrong (corrected 2026-09-17): the row runs lat 34.05630 → 34.05581 at lon ≈ −118.258, and modern 4th Street crosses that longitude at 34.05646 — so the segment sits immediately south of 4th, which is what the sheet looked like it did. The alignment is not in question. ⚠ NOT `ida-street`, the 1888 Widow Botiller Tract street 1.9 km south that became Cecelia — checked by coordinates. ⚠ AND THERE MAY BE A THIRD: Garrigues has “Ida St. bet. Old Temple Road & Marathon is part of N. Coronado St. (26)”, which is 1.5–1.8 km west-north-west of this one and resolves into North Coronado, not into anything on this hillside. That line is NOT attached here; somebody with the 1903 map should adjudicate before it is attached to anything. NOT COVERED BY KINES. No Ida Street survives in the city registry.",
    possiblySameAs: null, aliases: []
  },

  "maryland-street": {
    spellings: [{ forms: ["Maryland Street"] }],
    namedAfter: "{{Maryland}} — no source says so; the state is simply what the word names",
    namedAfterLink: "https://en.wikipedia.org/wiki/Maryland",
    categories: ["state"],
    sources: [],
    basis: "guess",
    sharesWarrantWith: ["nevada-1886"],
    disputed: false,
    note: "Lettered on a tract of 1955 (documents/tr0588-055), west of downtown. It survives.",
    internalNote: "Moved from names-new.js 2026-09-17. `guess` with the `nevada-1886` wording: a bare state name with no set around it. ⚠ NOT part of the 1883 state-name sheet's run (Alabama, Ohio, Virginia, State) — that is seventy years earlier and a different tract, though the registry puts Maryland in grid 634D3, adjacent to Colton's 634D2, so they are near neighbours on the ground. Kines has two Maryland streets and both are elsewhere and explicitly non-eponymous — Glendale's is a letter of its 1887 A–O alphabet grid. NOT COVERED for this one; absent from Garrigues.",
    possiblySameAs: null, aliases: []
  },

  "ord-street": {
    spellings: [{ forms: ["Ord Street"] }],
    namedAfter: "{{Edward Otho Cresap Ord}} (1818–1883), the US Army engineer who surveyed and mapped Los Angeles in the summer of 1849 — honoured here more than forty years later",
    namedAfterLink: "https://en.wikipedia.org/wiki/Edward_Ord",
    namedAfterApproved: "{{Edward Otho Cresap Ord}} (1818–1883), the US Army engineer who surveyed and mapped Los Angeles in the summer of 1849 — honoured here more than forty years later",
    namedAfterApprovedOn: "2026-09-17",
    categories: ["person","official"],
    sources: [
      { title: "L.A. Street Names: Ord Street — “Named for the man behind the first American map of Los Angeles: U.S. Army engineer Edward Otho Cresap Ord (1818-1883)… As for Ord Street, no, the lieutenant wasn't vain enough to name it after himself. His map had it as Calle Alta: High Street. In 1886, it was renamed Walters Street, after resident George Walters. From 1890 onward, it's been Ord.”",
        url: "https://lastreetnames.com/street/ord-street/" },
      { title: "Los Angeles Public Library: The Long and Winding Story of the Streets of Los Angeles — “In 1849, the City Council hired Edward O.C. Ord to create the first official map of Los Angeles… Fifty years later, Ord was honored with his own thoroughfare, Ord Street, located in Chinatown.”",
        url: "https://lapl.org/collections-resources/blogs/lapl/long-and-winding-story-streets-los-angeles" }
    ],
    basis: "attested",
    disputed: false,
    note: "Ord came to Los Angeles for two months in 1849 at the request of city leaders and, with the civil engineer William Rich Hutton, surveyed and mapped the town. Most of the streets on their map did not yet exist: the sheet was a plan for expansion as much as a record. He did not name this street for himself — his map has it as Calle Alta, High Street; it was Walters Street from 1886, and Ord from 1890.",
    internalNote: "Moved from names-new.js 2026-09-17. ★ THE THREE-STAGE SEQUENCE IS THE FINDING AND IT BEARS ON TWO EXISTING ENTITIES: Calle Alta → Walters Street (1886) → Ord (from 1890). `high-street-chinatown` is the first stage and is already in this file. The middle stage is the question — names.js has `waters-street`, and Kines here says “Walters Street, after resident George Walters”; whether our Waters and his Walters are one street misspelt, or two, has NOT been checked and should be. If our sighting on documents/tr0771-036-p2 letters Ord, that sheet is 1890 or later. Ord also has a `refuted`-adjacent charm worth keeping out of the data: he roomed with Sherman at West Point and took Lee's surrender.",
    possiblySameAs: null,
    aliases: []
  },

  "seventeenth-street": {
    spellings: [{ forms: ["17th Street"] }],
    namedAfter: "Its ordinal position in the downtown grid",
    namedAfterLink: null,
    categories: ["number"],
    sources: [
      { title: "Los Angeles Herald, Nov. 13, 1889 — the same ordinance “was read and adopted” at the Council meeting of Nov. 12",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18891113.1.2" }
    ],
    basis: "intrinsic",
    disputed: false,
    note: "The numbering ordinance read to the Council on Nov. 5, 1889 and adopted a week later turned Morris and Montgomery Streets into Seventeenth Street — so this stretch of the numbered grid arrived by renaming rather than by extension, as most of the grid south of Pico did.",
    internalNote: "Moved from names-new.js 2026-09-17. Follows the house convention for numbered streets (NAME-RESEARCH.md): one entity per number, `intrinsic`, the ordinal meaning originating on the Ord-grid stretch and every other stretch joining by extension or renaming. ⚠ MORRIS IS NOT IN THE CORPUS and nothing was found on it or on Montgomery in Kines, Garrigues or any index searched. MONTGOMERY IS, since review of documents/mr009-052 (Collins Subdivision, Jan. 1886), which letters “Montgomery Street.” along what is now 17th Street: the entity is `montgomery-street` in names-new.js, and documents/lah-1889-11-06 carries its change row to this name as an unconfirmed proposal (2026-12-02). ★ Kines has no general essay on the numbered grid — his 10th Street page does not explain the system or cite any ordinance — so documents/lah-1889-11-06 and -11-13 are the best thing this project has on how the south-of-Pico numbering happened; -11-06 carries seven proposal rows, none yet confirmed.",
    possiblySameAs: null, aliases: []
  },

  "st-paul-avenue": {
    spellings: [{ forms: ["St. Paul Avenue"] }],
    namedAfter: "{{St. Paul’s School}}, the Episcopal school whose lands this street was cut across — its own 1900 replat is the first document to letter the name",
    namedAfterLink: null,
    categories: ["company"],
    sources: [
      { title: "Recorded map: “Plat of Subdivision of a portion of Lot 1 Block 37 Hancocks Surv. L.A. City, made at request of the Vestry of St. Paul’s P. E. Church”, recorded May 9, 1889 (M.R. 5-566) — the sheet’s own title block",
        url: "https://pw.lacounty.gov/sur/nas/landrecords/misc/MR005/MR005-566.pdf",
        context: true },
      { title: "Recorded map: “Map of the Subdivision of the Lands of St. Paul’s School, Situated in Lot 1, Block 37, Hancock Survey, Lying to the North of Orange Street”, Jan. 1893 (M.R. 52-85)",
        url: "https://pw.lacounty.gov/sur/nas/landrecords/misc/MR052/MR052-085.pdf",
        context: true }
    ],
    basis: "inferred",
    disputed: false,
    note: "Lettered on the 1900 replat of the lands of St. Paul’s School (documents/mr078-055), west of downtown, and it survives. One owner holds the ground through three sheets: the Vestry of St. Paul’s Protestant Episcopal Church had Lot 1 of Block 37, Hancock’s Survey subdivided in May 1889 (documents/mr005-566); the lands of St. Paul’s School in the same lot were subdivided in January 1893 (documents/mr052-085); and the street is first lettered on the school’s own replat of 1900. The sheets before that draw no street there at all.",
    internalNote: "★★★ REGRADED 2026-09-18 FROM `none` TO `inferred`, on Kenny’s reading and on three sheets this corpus already held. The entry until now said “three live readings and nothing choosing between them” — the apostle, the Minnesota city, a local church. The third wins, and it is not a church in the abstract: it is a specific institution holding this specific ground. THE SEQUENCE, all on Lot 1 of Block 37, Hancock’s Survey: (1) documents/mr003-569, the Nichols Addition of 1878, covers the ground and draws NO street where Saint Paul Avenue now runs (`absent`); (2) documents/mr005-566, May 1889, “Plat of Subdivision of a Portion of Lot 1, Block 37 … MADE AT THE REQUEST OF THE VESTRY OF ST. PAUL’S P.E. CHURCH” — and Saint Paul Avenue and Saint Paul Place are STILL `absent` on it; (3) documents/mr052-085, Jan. 1893, “Map of the Subdivision of the LANDS OF ST. PAUL’S SCHOOL, Situated in Lot 1, Block 37 … Lying to the North of Orange Street”; (4) documents/mr078-055, Feb. 1900, “Map of a Replat of a Portion of the Subdivision of the Lands of St. Paul’s School” — and THIS is the sheet that letters ST. PAUL AVENUE. A street cut across an institution’s land and first named on that institution’s own replat, twenty-two years after the first sheet over the same ground showed nothing there. ★ WHY `inferred` AND NOT `eponymous`, which is the grade this shape usually earns: §3.1’s `eponymous` is PERSON-SHAPED — it requires `landowner` or `family`, both of which sit under `person` in the category tree, and check-model.js errors without one. The landowner here is an institution, so the categories say `company` (“An institution”) and the grade drops to `inferred`, whose anchor — a documented landholding across four sheets and twenty-two years — is amply met. ⚠ IF THE SPEC EVER GROWS AN INSTITUTIONAL `eponymous`, THIS ENTITY IS THE CASE TO TEST IT ON. ⚠ CHURCH OR SCHOOL IS NOT SETTLED. `namedAfter` leads with the school because the school’s sheet coins the name; that the school was the church’s is an inference from the shared name and the shared lot, and no source here states the relationship. ⭐ KENNY REPORTS MORE SHEETS IN THE COUNTY BOOKS than this corpus holds — a TWO-PAGE “St. Paul’s P.E. Church Subdivision”, and a “St. Paul’s School Replat” distinct from M.R. 78-55. Only one page of the church sheet is here, and a second page may letter the street earlier than 1900, which would move the naming back from the school to the church. ⚠ A ST. PAUL PLACE also exists in the city registry, in the adjacent grid square, and is `absent` on documents/mr005-566 — it is not in this corpus and now plainly wants an entity of its own, on the same warrant as this one. NOT COVERED BY KINES (404, and absent from his DTLA index); absent from Garrigues under both “St. Paul” and “Saint Paul”.",
    possiblySameAs: null,
    aliases: []
  },

  "teed-street": {
    spellings: [{ forms: ["Teed Street"] }],
    namedAfter: "{{Matthew Teed}} (1828–1904), an English-born carpenter and builder with a shop on First Street between Main and Spring, who sat on the Common Council through the years the ground north of it was being subdivided",
    namedAfterLink: null,
    categories: ["person","politician","official"],
    sources: [
      { title: "Chronological Record of Los Angeles City Officials, 1850–1938 (Los Angeles, 1938), and the Los Angeles Times obituary of Apr. 1, 1904, as digested in the Wikipedia article “Matthew Teed” — Matthew Teed, b. Budleigh, Devonshire, Apr. 17, 1828, d. Los Angeles, Mar. 31, 1904; carpenter; Common Council Dec. 1870–Dec. 1873, Dec. 1874–Dec. 1876 and Dec. 1880–Dec. 1888; the city’s first Park Commission from 1895; charter member of the Los Angeles Pioneers Association",
        url: "https://en.wikipedia.org/wiki/Matthew_Teed" },
      { title: "Los Angeles Herald, Oct. 3, 1873 — advertisement: “M. TEED, CONTRACTOR AND BUILDER, Shop on First Street, Between Main and Spring, Los Angeles. Jobbing done neatly and with Dispatch.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18731003.1.1" },
      { title: "Los Angeles Herald, Oct. 10, 1873 — City Council: “The following members were present: F. Sabichi, Mullaly, Beaudery, Teed, Workman, De Celis, and Dockweiler.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18731010.1.3" },
      { title: "Harris Newmark, Sixty Years in Southern California (1916), p. 614 — among the nine who met on Aug. 2, 1897 to organise an Old Settlers’ Society: “Dr. Henry S. Orme, H. W. O’Melveny, J. M. Griffith, J. W. Gillette, A. L. Bath, J. M. Guinn, M. Teed, J. M. Elliott and W. A. Spalding”.",
        url: "https://www.gutenberg.org/ebooks/44571" }
    ],
    basis: "inferred",
    disputed: false,
    note: "Lettered on the map of Block 35½, an extension of Ord’s Survey recorded July 20, 1876 (documents/mr003-240), a few blocks north of the old plaza. There was one Teed in Los Angeles then: Matthew Teed, born in Devonshire in 1828, a carpenter who learned his trade in San Francisco and kept a shop on First Street between Main and Spring. He sat on the Common Council for three terms between 1870 and 1888 — including the one that was running when this sheet was recorded — served alongside Prudent Beaudry, joined the city’s first Park Commission in 1895, and was still reckoned an old settler in 1897, when he was one of nine men who met to found an Old Settlers’ Society. He died in 1904. No document says the street carries his name.",
    internalNote: "★★★ M. TEED IS MATTHEW TEED, 2026-09-18 — and it took one web search, after this had been written down in handbook/IN-PERSON.md as an errand for the Common Council rolls and the Old Settlers’ Society membership list. Matthew Teed (Budleigh, Devonshire, Apr. 17, 1828 – Los Angeles, Mar. 31, 1904): carpenter, trained in San Francisco, burnt out of a Stockton shop in 1857; Common Council Dec. 1870–Dec. 1873, Dec. 1874–Dec. 1876 and Dec. 1880–Dec. 1888; a house on Fort Hill at 513 California Street; the city’s first Park Commission from 1895; charter member of the Los Angeles Pioneers Association. ⭐ THE 1874–76 TERM IS THE POINT: documents/mr003-240 was recorded July 20, 1876, so he was sitting on the Council at the moment the ground was platted — which is the coincidence the `inferred` anchor was leaning on without being able to state it. ★★ A SECOND TEED IN CITY GOVERNMENT, AND HE IS ALREADY ALL OVER THIS CORPUS — which is the real reason this entry needs care. FREEMAN G. TEED (Wilkes-Barre, Pa., 1851 – Los Angeles, 1916) was CITY CLERK, and four documents here carry his signature block verbatim: documents/lah-1889-05-10, documents/lah-1889-07-27, documents/lah-1889-09-19 and documents/lah-1889-12-14 each end “FREEMAN G. TEED, City Clerk”. He was also city auditor 1886–88 and then councilman for the 5th Ward 1892–96 and council president — which is the “Mr. Teed” of documents/min-1893-04-10 and the “Pres. Teed” of documents/min-1896-08-31 and documents/min-1896-09-08. Being City Clerk is also why he is the compiler of the city’s 1887 and 1889 compiled-ordinance volumes (handbook/IN-PERSON.md §1b): that is the clerk’s job. ⭐ THE RULE FOR TELLING THEM APART, and it is clean because their service does not overlap on the Council: a TEED SITTING ON THE COUNCIL UP TO DEC. 1888 IS MATTHEW; a TEED AS CITY CLERK IN 1889, OR ON THE COUNCIL FROM 1892, IS FREEMAN. So the “Teed” voting in documents/ord-1887-08-22 is MATTHEW — and that identification also corroborates what that document flags as an uncertain reading, since Matthew Teed is independently documented on the Council in August 1887. Freeman was twenty-five and in Pennsylvania when mr003-240 was recorded, so he is not the namesake of the street under any reading. Whether the two men were related is unknown and nothing here bears on it. ⚠ STILL UNSHOWN: that Matthew Teed had any interest in this ground. The identification is of the man, not of the naming, so `inferred` stands and does not rise. ⭐ NEXT, and now cheap because he is a findable person: an 1876-ish city directory or the county deeds would say whether he owned anything on Block 35½. Moved from names-new.js 2026-09-17. NOT COVERED BY KINES (explicit no-match, and absent from his DTLA index); absent from Garrigues, so unchanged since the 1903 map. Almost certainly a surname, and the searches surface only two unrelated non-Californian Teeds. ★★ THE LEAD PAID OFF, 2026-09-17, from two CDNC clippings Kenny supplied plus Newmark. M. TEED, three independent sightings: (1) Herald, Oct. 3, 1873 — a display advertisement, “M. Teed, Contractor and Builder, Shop on First Street, Between Main and Spring”; (2) Herald, Oct. 10, 1873 — he is on the Common Council, present at the meeting of Oct. 9 with Sabichi, Mullaly, BEAUDRY, Workman, De Celis and Dockweiler; (3) Newmark p. 614 — one of nine men who met in the Herald office on Aug. 2, 1897 to organise an Old Settlers’ Society, in company with J. M. Guinn. ★ WHY THAT IS ENOUGH FOR `inferred`: the street is about a kilometre from his shop, the sheet is 1876, and a sitting councilman who was also the town’s jobbing builder is exactly the sort of name a subdivider puts on a street off Ord’s Survey. The anchor is independently sourced three times over; the connection to the street is not. ⚠ HIS GIVEN NAME IS STILL AN INITIAL — every source has “M. Teed”. The Common Council rolls, or the Old Settlers’ Society membership list, would expand it, and either would also settle whether he is the Teed of the street. ⚠ AND `rosas-street` DID NOT COME WITH IT: the two share the sheet and nothing else, so that half of the prediction failed. Survives in grid 634G3.",
    possiblySameAs: null, aliases: []
  },

  "weller-street": {
    spellings: [{ forms: ["Weller Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "L.A. Street Names: Astronaut Ellison S. Onizuka Street — “A year after the tragedy, the former Weller Street was renamed in Onizuka's honor, with a memorial plaque and a model of the Challenger standing as the street's centerpiece.”",
        url: "https://lastreetnames.com/street/astronaut-ellison-s-onizuka-street/" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "A Little Tokyo street, lettered on documents/tr0856-050-p2, renamed Astronaut Ellison S. Onizuka Street in 1987 for the astronaut killed aboard the Challenger. Nothing found says who Weller was.",
    internalNote: "Moved from names-new.js 2026-09-17. ⚠ JOHN B. WELLER, governor of California 1858–60, is the obvious candidate and NOTHING supports it here — the only source connecting that name to a street is a page about SEATTLE's Weller Street, which is not evidence about Los Angeles and which calls him senator rather than governor. Deliberately not written into namedAfter. Kines's Onizuka page does not say who Weller was, and he has no Weller Street page; the NPS Little Tokyo district page never mentions the street, and Densho has it only as an address. DATE CONFLICT RESOLVED 2026-09-18: documents/ord-162010, Ordinance No. 162010, passed Feb. 10, 1987 — Kines's 1987 was right and LAPL's 1988 wrong. The ordinance's own description is “that certain public street, 60 feet wide … lying between 1st Street and 2nd Street”. The residual Weller Street record in the city registry carries no Thomas Bros. grid, which is the tell that it is a retired name.",
    possiblySameAs: null, aliases: []
  },

  "macy-street": {
    spellings: [{ forms: ["Macy Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "none",
    disputed: false,
    note: "The street through the Plaza district that became part of Cesar E. Chavez Avenue on March 31, 1994.",
    internalNote: "Minted 2026-09-18 from documents/ord-169111 (Ordinance No. 169111, 1993), whose Sec. 2 renames \"Macy Street\" \"lying between Bridge Street and New High Street\" to Cesar E. Chavez Avenue. Nothing about the namesake has been searched. LEAD, not a claim: the legacy map said \"pioneer merchants Obed and Oscar Macy\" — worth checking in documents/newmark-1916/newmark-1916.txt before anything is written into namedAfter. documents/lah-1908-10-27 mentions Macy Street and has no rows.",
    possiblySameAs: null, aliases: []
  },

  "westlake-avenue": {
    spellings: [{ forms: ["Westlake Avenue"] }],
    namedAfter: "{{Westlake Park}}, now MacArthur Park — named in 1886 because it was in the west of town and had a lake",
    namedAfterLink: "https://en.wikipedia.org/wiki/MacArthur_Park",
    categories: ["place"],
    sources: [
      { title: "L.A. Street Names: Westlake Avenue — “In fact it was born Westlake Park back in 1886, as it was in the west part of town and had a lake.” and “The former Providence Street was renamed Westlake Avenue in 1894.”",
        url: "https://lastreetnames.com/street/westlake-avenue/" }
    ],
    basis: "attested",
    refuted: [
      { candidate: "Dr. Henricus Wallace Westlake, credited as the park's namesake in his 1905 obituary",
        killedBy: "he did not arrive in Los Angeles until 1888, two years after the park was named",
        kind: "namesake" }
    ],
    disputed: false,
    note: "The park came first, in 1886, and the street took its name in 1894 when Providence Street was renamed. The park became MacArthur Park in 1942 for General Douglas MacArthur, but the neighbourhood kept the older name.",
    internalNote: "Moved from names-new.js 2026-09-17. ★ A CLEAN REFUTATION worth recording rather than merely omitting: Dr. Henricus Wallace Westlake's 1905 obituary credited him with the park's name, and Kines kills it on the chronology — he did not reach Los Angeles until 1888. That is exactly what `refuted` is for. ⚠ FOUR PREDECESSOR ENTITIES ARE IMPLIED AND NONE IS IN THIS FILE: Kines says the avenue went on to absorb Park, Frances, Quebec and Goss Streets as it was extended. Garrigues has no Westlake Avenue line at all.",
    possiblySameAs: null, aliases: []
  },

  "sunset-boulevard": {
    spellings: [{ forms: ["Sunset Boulevard"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "L.A. Street Names: Sunset Boulevard — Harvey H. Wilcox's July 1887 advertisement, “Look out for Hollywood, at Cahuenga Pass, on Sunset Boulevard”, and the street “gradually crept eastward, swallowing up streets with names like Bread, Short, Elysian, and Marchessault until terminating in 1904 in what is now Chinatown”",
        url: "https://lastreetnames.com/street/sunset-boulevard/" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "The Echo Park stretch is not part of the boulevard's own naming: Sunset began as a few blocks near Cahuenga Pass, advertised under that name by Hollywood's founder in July 1887, and crept east, taking Bellevue Avenue's line through Echo Park and reaching the Plaza by 1904. Nothing found says what the boulevard itself was named for.",
    internalNote: "Moved from names-new.js 2026-09-17. ⚠ THE SIGHTING IS A 1922 TRACT (documents/tr0063-098-p1), which letters the name long after it arrived here — so this entity's rows attest an ABSORPTION, not an origin, and the scope of any change row should say so. The sunset itself is the obvious reading and Kines gives no etymology at all, so `none` rather than a guess dressed up. ★ WHAT IS SOURCED IS THE CORRIDOR: Garrigues has Bellevue between Centennial and Beaudry becoming Sunset Blvd, which is the step that matters here; see `bellevue-ave`. East of Figueroa it became Cesar Chavez Avenue in 1994.",
    possiblySameAs: null, aliases: []
  },

  "sunvue-place": {
    spellings: [{ forms: ["Sunvue Place"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on a tract of 1922 (documents/tr0063-098-p1) in Echo Park, and still Sunvue Place today.",
    internalNote: "Moved from names-new.js 2026-09-17. A 1920s coinage in the manner of its neighbour Sunset Boulevard — “sun view” respelt — but nothing says so and there is no thing it names, so `none` rather than `lexical`. NOT COVERED BY KINES (explicit no-match). Absent from Garrigues, which for a 1922 street simply means it post-dates his 1903/04 base map rather than that it changed. Survives, grid 634F2.",
    possiblySameAs: null, aliases: []
  },


  // ======================================================================
  // COLINA PARK and Crown Hill — the 1885 tract on the ridge west of town
  // ======================================================================
  //
  // ONE SHEET CARRIES MOST OF THIS SECTION: "Map of Colina Park, Los Angeles
  // City, California", recorded 1885-11-28 (documents/mr007-036-p2). SurveyLA
  // places it: "In 1885, the Colina Park tract was developed adjacent to the
  // western terminus of the proposed 2nd Street cable railway." Nobody names
  // the subdivider — see `colina-ave`.
  //
  // ★ THE TRACT HAS A NAMING SCHEME AND NO SOURCE STATES IT. Four of its
  // streets are ordinary Spanish nouns of ground — colina (a hill), loma (a
  // rise), collado (a col or low hill), gravilla (fine gravel, grit) — on a
  // tract called Colina Park sitting on an actual hill. That is a `pattern`
  // under §3.1 and it is graded as one: the set is the whole of the argument.

  "colina-ave": {
    spellings: [{ forms: ["Colina Avenue"] }],
    namedAfter: "{{Colina}}, Spanish for a hill — the tract's own name, on the Crown Hill ridge it was platted over",
    namedAfterLink: null,
    categories: ["nature", "landform"],
    sources: [
      { title: "SurveyLA, Westlake Community Plan Area Historic Resources Survey Report — “In 1885, the Colina Park tract was developed adjacent to the western terminus of the proposed 2nd Street cable railway.”",
        url: "https://planning.lacity.gov/odocument/db31e62f-7e53-4de9-b891-07a8515913bc/Westlake_Report_0.pdf" },
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “Colina Ave., east of Union & South of 1st, is abandoned (26).”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "pattern",
    sharesWarrantWith: ["loma-drive", "collado-st", "gravilla-st"],
    disputed: false,
    note: "Lettered on Tract No. 2473 of Dec. 1913 (documents/tr0024-055), a resubdivision of blocks of the 1885 Colina Park tract, along what is now Union Place. The street carries the tract's own name; the tract carries the hill's.",
    internalNote: "Researched and moved from names-new.js 2026-09-17; prose drafted by Claude the same day and unreviewed. `pattern` rather than `lexical` because the warrant is the SET — colina, loma, collado, gravilla on one tract — not this word alone; a single Spanish noun on a Los Angeles plat would be `lexical` at best. ⚠ NOBODY NAMES THE SUBDIVIDER. SurveyLA dates the tract and says nothing more; Kines has no Colina entry at all (/search/colina/ returns only Calada and Calzona, both Boyle Heights) and no Colina Park or Crown Hill page. The registry's four Colinas (Colina Way, Via Colina, Colina Alley, Las Colinas Avenue) are all elsewhere in the city. ⭐ THE UNEXHAUSTED LEAD is crownhillchronicles.blogspot.com, a dedicated Crown Hill blog, which refused an automated fetch with a redirect loop and would probably name the subdivider; it needs a browser. ⚠ Do not confuse the tract with the CROWN HILL tract, which SurveyLA may attribute to Oscar B. Smith — that attribution was read through a summarizer and is not verified." +
      "★★★ THE SUBDIVIDERS ARE NAMED AFTER ALL, AND THEY WERE ON DISK THE WHOLE TIME. The title block of documents/mr007-036-p2 was read on 2026-09-17 from the PDF already in that folder — which is a correction to this note's own “NOBODY NAMES THE SUBDIVIDER” above, and a reminder of CLAUDE.md's downloads-first rule. It reads: “MAP OF COLINA PARK, LOS ANGELES CITY, CAL. Survey completed in November 1884 by E. T. WRIGHT. Scale 100 feet to one inch”, and “recorded November 28th 1885 at 45 min past 3 P.M. at request of W. J. BRADSHAW, MRS M. A. HOADLEY, J. W. ELLIS, W. A. BORING, N. W. STOWELL and H. C. WITMER.” Frank A. Gibson County Surveyor, by W. B. Prichard Deputy. ★ SIX OWNERS, AND THREE OF THEM ARE ALREADY IN THIS CORPUS: J. W. ELLIS is the Ellis of the two 1886 “J. W. Ellis' Subdivision” sheets (documents/mr010-062 and mr010-088) that letter Collado, Silver, Western and Northern; H. C. WITMER is `witmer-street`, Henry Clayton Witmer, three months before Witmer Street was named in Jan. 1886; and W. J. BRADSHAW is presumably the Bradshaw of “Kurts & Bradshaw's sub” in documents/lah-1897-12-07. ⭐ W. A. BORING is worth one search by somebody: William A. Boring later became a nationally known architect (Boring & Tilton, the Ellis Island immigration station), and if it is the same man this is him at twenty-six. N. W. STOWELL and MRS M. A. HOADLEY are untried. ⚠ NONE OF THE SIX EXPLAINS THE SPANISH NAMES, so `pattern` stands unchanged — what the title block gives is people to chase, not an etymology. ⚠ E. T. WRIGHT surveyed this AND the Kennedy Tract (documents/mr006-193) — see `bryan-st`.",
    possiblySameAs: null, aliases: []
  },

  "loma-drive": {
    spellings: [{ forms: ["Loma Drive"] }],
    namedAfter: "{{Loma}}, Spanish for a rise or low hill — one of four Spanish ground-words platted together on Colina Park in 1885",
    namedAfterLink: null,
    categories: ["nature", "landform"],
    sources: [],
    basis: "pattern",
    sharesWarrantWith: ["colina-ave", "collado-st", "gravilla-st"],
    disputed: false,
    note: "Lettered on Colina Park in Nov. 1885 (documents/mr007-036-p2) and again on Tract No. 754 of 1910 (documents/tr0015-179a), and still Loma Drive today. The tract also carries Colina, Collado and Gravilla — four Spanish words for ground on one hill.",
    internalNote: "Researched and moved from names-new.js 2026-09-17; prose drafted by Claude the same day and unreviewed. NOT COVERED BY KINES: /street/loma-drive/ is a 404 and /search/loma/ returns thirteen results, none of them this street. Absent from Garrigues, which for his list means unchanged since the 1903 map — correct, it survives. ⚠ The word is common enough in California that a lone Loma proves nothing; the warrant here is entirely the set it sits in.",
    possiblySameAs: null, aliases: []
  },

  "collado-st": {
    spellings: [{ forms: ["Collado Street"] }],
    namedAfter: "{{Collado}}, Spanish for a col or low hill — one of four Spanish ground-words platted together on Colina Park in 1885",
    namedAfterLink: null,
    categories: ["nature", "landform"],
    sources: [],
    basis: "pattern",
    sharesWarrantWith: ["colina-ave", "loma-drive", "gravilla-st"],
    disputed: false,
    note: "Lettered on Colina Park in Nov. 1885 (documents/mr007-036-p2) and on J. W. Ellis's subdivision of Aug. 1886 (documents/mr010-062), along what is now Union Avenue.",
    internalNote: "Researched and moved from names-new.js 2026-09-17; prose drafted by Claude the same day and unreviewed. ✔ THE OBVIOUS ALTERNATIVE WAS TESTED AND FOUND EMPTY: there is no Collado family among Los Angeles landowners in any source searched, and the registry has no Collado street anywhere in the city. Kines /search/collado/ is an explicit no-match; absent from Garrigues. So the reading rests on the set, which is what `pattern` means.",
    possiblySameAs: null, aliases: []
  },

  "gravilla-st": {
    spellings: [{ forms: ["Gravilla Street"] }],
    namedAfter: "{{Gravilla}}, Spanish for fine gravel or grit — one of four Spanish ground-words platted together on Colina Park in 1885",
    namedAfterLink: null,
    categories: ["nature", "landform"],
    sources: [
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “Gravilla St. bet. Columbia & Union is part of W. 4th St. (17).”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "pattern",
    sharesWarrantWith: ["colina-ave", "loma-drive", "collado-st"],
    disputed: false,
    note: "Lettered on Colina Park in Nov. 1885 (documents/mr007-036-p2), running down the Crown Hill slope between Columbia and Union; it became part of West 4th Street and is gone. Gravilla is Spanish for fine gravel or grit, and it is one of four Spanish words for ground on the one tract.",
    internalNote: "✔ THE SPELLING IS SETTLED. Kenny read the ink on M.R. 7-36 on 2026-09-17 and it says GRAVILLA — the street's dashed centreline runs through the word, which is what made a doubled letter look plausible to whoever first transcribed it. The entity id, the single spelling form and the row's `asWritten` were all corrected together, `disputed` dropped, and Garrigues is corroborated rather than contradicted. THE ORIGINAL FLAG, kept because the reasoning is worth reusing: ⚠⚠ THE SPELLING NEEDED KENNY'S EYES ON THE SHEET, and it is the same shape of problem as Labury/Labory in Sept. 2026. The entity was minted from the ink read as “Gravitta St”; Garrigues has “Gravilla St. bet. Columbia & Union is part of W. 4th St.”, whose extent matches our row exactly (Columbia to Union is lon −118.267 to −118.265, and the row is 34.0604,−118.2674 → 34.0581,−118.2652). GRAVITTA IS ATTESTED NOWHERE — not as a surname, not as a place, not as a word, in Kines, Garrigues, the city registry or open search — while GRAVILLA is an ordinary Spanish noun AND the reading of a man who worked from the 1903 city map. A tt/ll confusion in a cursive plat hand is exactly the error that produced “Labury”. ★ AND THE SET SETTLES THE SENSE EITHER WAY: colina, loma, collado, gravilla are all Spanish words for ground, which is why this is graded `pattern` and why the namesake stands even though the string does not. ★ AND THE SET SETTLED THE SENSE EITHER WAY, which is why the entity could be graded before the string was fixed. ★★ THE GENERAL LESSON, third instance now after Labury/Labory and this one: WHEN A NAME IS ATTESTED NOWHERE AT ALL — not as a surname, not as a place, not as a word, in any source — SUSPECT THE TRANSCRIPTION BEFORE CONCLUDING THE NAME IS OBSCURE. A real but rare name leaves some trace; a misread letter leaves none. Both times the tell was the same: a confident search that came back completely empty. Researched and moved from names-new.js 2026-09-17; prose drafted by Claude, unreviewed." +
      "✔ The tract's title block, read 2026-09-17: surveyed November 1884 by E. T. Wright, recorded Nov. 28, 1885 at the request of six owners. See `colina-ave`. It says nothing about the street names, so the Spanish-ground-word reading remains the sheet's own internal evidence.",
    possiblySameAs: null, aliases: []
  },

  "acacia-st": {
    spellings: [{ forms: ["Acacia Street"] }],
    namedAfter: "{{The acacia}}",
    namedAfterLink: "https://en.wikipedia.org/wiki/Acacia",
    categories: ["nature", "tree"],
    sources: [
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “Acacia St. bet. Loma & South Union Avenue is either W. 4th St. or abandoned (17).”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "lexical",
    disputed: false,
    note: "Lettered on Colina Park in Nov. 1885 (documents/mr007-036-p2) and again on Tract No. 2473 of 1913 (documents/tr0024-055), along what is now 4th Street. Nothing says why the tree was chosen.",
    internalNote: "Researched and moved from names-new.js 2026-09-17; prose drafted by Claude the same day and unreviewed. `lexical`, not `pattern`: the word has one determinate referent, but it does NOT belong to the tract's Spanish ground-word set and there is no tree set on this sheet to put it in — Acacia and Arch are the only non-Spanish, non-directional names here. NOT COVERED BY KINES (/search/acacia/ returns Monrovia's Acacia Avenue, Studio City's Acama Street and Yolanda Avenue). Garrigues covers the route change only and gives no namesake; note his “(17)” is the 90017 ZIP, not a year.",
    possiblySameAs: null, aliases: []
  },

  "arch-st": {
    spellings: [{ forms: ["Arch Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on Colina Park in Nov. 1885 (documents/mr007-036-p2), along what is now Crown Hill Avenue. Nothing found says who or what it was named for.",
    internalNote: "Researched and moved from names-new.js 2026-09-17. ⚠ `none` WITH NO CATEGORIES, deliberately, per NAME-RESEARCH.md's rare exception: “arch” could be an architectural feature, a landform, a surname or a descriptive of the road's curve over the ridge, and tagging any referent would assert more than the file knows. Contrast `acacia-st` on the same sheet, where the word has one determinate referent. NOT COVERED BY KINES: /search/arch/ returns twenty substring matches (Marcheeta, Larchmont, Markland…) and no Arch Street, and he has no Crown Hill Avenue page either. Absent from Garrigues entirely. NEXT STEP is the Colina Park subdivider (see `colina-ave`), since a tract with a documented naming scheme would settle this in one line.",
    possiblySameAs: null, aliases: []
  },

  "silver-st": {
    spellings: [{ forms: ["Silver Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “Silver St. is part of W. 2nd St. just south of Belmont High.”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on Colina Park in Nov. 1885 (documents/mr007-036-p2), on the Los Angeles Improvement Co.'s subdivision of Jan. 1886 (documents/mr007-056) and on J. W. Ellis's of Sept. 1886 (documents/mr010-088); it became part of West 2nd Street. Nothing found says what the name meant here.",
    internalNote: "Researched and moved from names-new.js 2026-09-17. ⚠ NOT THE 1888 SILVER STREET. documents/lah-1888-10-11 has “Silver St., in block 27 H. S., changed to Oro St.” — a nice silver-to-gold swap, but block 27 of Hancock's Survey is not this ground, which sits in block 38. Two Silver Streets, and only one of them became Oro. Garrigues confirms OUR one went to 2nd Street, which is what the rows say. ⚠ `none` with no categories: the metal, a mine, a surname and a Comstock reference are all live and nothing chooses between them, and unlike `acacia-st` the word does not have one determinate referent in a street-name context." +
      "✔ The Colina Park title block, read 2026-09-17, names six owners — Bradshaw, Hoadley, Ellis, Boring, Stowell and Witmer — and J. W. Ellis is the subdivider of the two 1886 sheets that re-letter this street. See `colina-ave`. None of them explains the name.",
    possiblySameAs: null, aliases: []
  },

  "north-ave": {
    spellings: [{ forms: ["North Avenue"] }],
    namedAfter: "{{The north}} side of the Colina Park tract, which this street bounded",
    namedAfterLink: null,
    categories: ["abstract", "descriptive"],
    sources: [
      { title: "Los Angeles Herald, Oct. 11, 1888 — the special committee's street-name list: “Northern Ave. and North Ave., in Colina Park tract, changed to North St.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18881011.1.3" }
    ],
    basis: "lexical",
    sharesWarrantWith: ["northern-ave"],
    disputed: false,
    note: "Lettered on Colina Park in Nov. 1885 (documents/mr007-036-p2) along the tract's northern edge, on what is now 2nd Street. The same roadway is lettered Northern Avenue a year later, and in Oct. 1888 the city council's street-name committee proposed folding both into a single North Street.",
    internalNote: "Researched and moved from names-new.js 2026-09-17; prose drafted by Claude the same day and unreviewed. ★★ ONE STREET, TWO NAMES, AND A DOCUMENT THAT SAYS SO. The row here and `northern-ave`'s row on documents/mr010-062 are the SAME LINE to five decimal places (34.06368,−118.26616 → 34.06268,−118.26514 against 34.06368,−118.26616 → 34.06269,−118.26514), and documents/lah-1888-10-11 names both together, in this tract, being folded into one. They are kept as two entities because they are two different NAMES — a name entity is a naming lineage, not a piece of pavement (§3) — and linked by `possiblySameAs` in both directions. ⚠ Whether the committee's North Street ever took is not established; the ground is 2nd Street now.",
    possiblySameAs: "northern-ave", aliases: []
  },

  "northern-ave": {
    spellings: [{ forms: ["Northern Avenue"] }],
    namedAfter: "{{The north}} side of the Colina Park tract, which this street bounded",
    namedAfterLink: null,
    categories: ["abstract", "descriptive"],
    sources: [
      { title: "Los Angeles Herald, Oct. 11, 1888 — the special committee's street-name list: “Northern Ave. and North Ave., in Colina Park tract, changed to North St.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18881011.1.3" }
    ],
    basis: "lexical",
    sharesWarrantWith: ["north-ave"],
    disputed: false,
    note: "Lettered on J. W. Ellis's subdivision of Aug. 1886 (documents/mr010-062), on the northern edge of the Colina Park tract and on the same line the tract itself had lettered North Avenue the year before. In Oct. 1888 the city council's street-name committee proposed folding both into a single North Street.",
    internalNote: "Researched and moved from names-new.js 2026-09-17; prose drafted by Claude the same day and unreviewed. See `north-ave` for the geometry, which is identical to five decimals, and for why the two are kept separate. Neither name is in Kines or Garrigues.",
    possiblySameAs: "north-ave", aliases: []
  },

  "union-avenue": {
    spellings: [{ forms: ["Union Avenue"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "L.A. Street Names: Union Avenue — “There's also a good chance that Union Ave. was named earlier in 1875 on the adjoining Fairview tract, owned by merchant tailor Jacob Strelitz.”",
        url: "https://lastreetnames.com/street/union-avenue/" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on Colina Park in Nov. 1885 (documents/mr007-036-p2) and on Tract No. 2473 of 1913 (documents/tr0024-055), and still Union Avenue today. Kines suggests the name may have been given a decade earlier on the adjoining Fairview tract; nothing found says what union was meant.",
    internalNote: "Researched and moved from names-new.js 2026-09-17. ⚠ THREE UNION AVENUES WERE IN PLAY IN 1888, which is how crowded this name was: documents/lah-1888-10-11 has “Kinneloa Ave., Kinneloa St. and Hayward St. changed to Union Ave.”, “Union Ave., changed to Colorado St.” and “Burlingame Ave. and Union Ave., changed to Yarnell St.” — three separate items. None of them is demonstrably this street, and the modern Union Avenue survives, so this one was probably the survivor the others were being cleared away from. ⚠ Kines's Union Avenue page is about the corridor, not the naming: he gives the Fairmount tract's “Real Estate Associates of Los Angeles”, a group of 26 investors, and prior owners including mayors Prudent Beaudry and John G. Nichols, but no statement of what the name commemorates. The Civil War Union, a union of tracts and a labour union are all live. See `union-st` for the other name on this sheet.",
    possiblySameAs: null, aliases: []
  },

  "union-st": {
    spellings: [{ forms: ["Union Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on Colina Park in Nov. 1885 (documents/mr007-036-p2), south of the tract's Union Avenue, on what is now Union Avenue. Nothing found says what union was meant.",
    internalNote: "Researched and moved from names-new.js 2026-09-17. Kept separate from `union-avenue` because they are two names, and note that ONE SHEET LETTERS BOTH — Union Avenue at the north end of the tract and Union Street 900 m south — which is precisely the “no two streets of the same name, and each street one name throughout” disorder the Oct. 1888 committee was formed to clear up (documents/lah-1888-10-11). Absent from Kines and Garrigues.",
    possiblySameAs: "union-avenue", aliases: []
  },

  "western-ave-colina-park": {
    spellings: [{ forms: ["Western Avenue"] }],
    namedAfter: "{{The west}} side of the Colina Park tract, which this street bounded",
    namedAfterLink: null,
    categories: ["abstract", "descriptive"],
    sources: [],
    basis: "lexical",
    disputed: false,
    note: "Lettered on Colina Park in Nov. 1885 (documents/mr007-036-p2) and on two J. W. Ellis subdivisions of 1886 (documents/mr010-062 and mr010-088), along the tract's western edge; the line is now Union Place and Crown Hill Avenue.",
    internalNote: "Researched and moved from names-new.js 2026-09-17; prose drafted by Claude the same day and unreviewed. ⚠⚠ NOT MODERN WESTERN AVENUE, which is four miles west and is one of the city's main north-south arteries — the id says `-colina-park` for exactly that reason and must not be shortened. This is a tract-boundary descriptive, the western counterpart of `north-ave` on the same sheet, and the pairing is the argument for reading it as a direction rather than a borrowing. Absent from Kines and Garrigues for this ground.",
    possiblySameAs: null, aliases: []
  },

  "vernon-ave": {
    spellings: [{ forms: ["Vernon Avenue"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered “Vernon Av” on Colina Park in Nov. 1885 (documents/mr007-036-p2) and “Vernon Ave” on Orange Heights in June 1887 (documents/mr018-063), along what is now Valencia Street. Nothing found says who or what it was named for.",
    internalNote: "Researched and moved from names-new.js 2026-09-17. ⚠ NOT THE SOUTH LOS ANGELES VERNON. documents/lah-1888-10-11 has “Broadway St., Vernon Ave. and Auburn St. changed to Vernon St.”, which is the Vernon district four miles south-east; this one is on Crown Hill and became Valencia Street. Mount Vernon is the obvious reading for either and no source gives it for this one. Absent from Kines and Garrigues for this ground.",
    possiblySameAs: null, aliases: []
  },

  "texas-st": {
    spellings: [{ forms: ["Texas Street"] }],
    namedAfter: "{{Texas}} — no source says so; the state is simply what the word names",
    namedAfterLink: "https://en.wikipedia.org/wiki/Texas",
    categories: ["place", "state"],
    sources: [],
    basis: "guess",
    disputed: false,
    note: "Lettered on Colina Park in Nov. 1885 (documents/mr007-036-p2), on the short stretch that is now the north end of Belmont Avenue. In January 1887 it was renamed Belmont (documents/lah-1887-01-04).",
    internalNote: "Researched and moved from names-new.js 2026-09-17; prose drafted by Claude the same day and unreviewed. ★★ THE GEOMETRY MAKES A THREE-STEP STORY OUT OF WHAT LOOKED LIKE TWO UNRELATED FACTS. This row ends at 34.06341,−118.26308 and `belmont-ave`'s 1886 row BEGINS at 34.06341,−118.26308 — the same point to five decimals, end to end on one line. So in 1885-86 Texas Street and Belmont Avenue were consecutive stretches of one roadway; documents/lah-1887-01-04 then renames Texas to Belmont, i.e. the name spread north over its own neighbour; and the older Belmont stretch south of the junction later became LOMA DRIVE, leaving modern Belmont Avenue standing on what was Texas. ⚠ `guess` and not `pattern`: there is no state-name set on this sheet — its neighbours are Silver, Arch, Acacia and the Spanish ground-words — so the reading rests on the word alone, which is the `nevada-1886` shape. ⚠ THREE BELMONTS now: this corridor, `belmont-ave` beside it, and `belmont-kincaid` two kilometres south. ★★ INDEPENDENTLY CORROBORATED 2026-09-17 by a source that knows nothing of this corpus: the “Map of Los Angeles Railway and Railroad circa 1889” (clippings/1889-la-railway-map.jpg) letters the Second Street Cable Railroad's western terminus “TEXAS ST. (BELMONT AVE.)” — so a transit cartographer, glossing an 1889 route with modern names, makes exactly the identification the geometry makes here. It also shows the line running Spring → 2nd St → Lake Shore Ave → Diamond St → Texas St, which puts this street at the far end of the cable route and explains why a short stub had a name of its own at all.",
    possiblySameAs: null, aliases: []
  },

  "belmont-ave": {
    spellings: [{ forms: ["Belmont Avenue"], disambiguation: "Colina Park, later Loma Drive" }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on J. W. Ellis's subdivision of Sept. 1886 (documents/mr010-088), running south-west from the end of Texas Street along what is now Loma Drive. Nothing found says who or what Belmont was named for.",
    internalNote: "Researched and moved from names-new.js 2026-09-17. ★★ THIS IS THE ELDER OF THE TWO CROWN HILL BELMONTS and the key to both. Its row BEGINS at 34.06341,−118.26308, which is exactly where `texas-st`'s row ENDS — so Belmont Avenue already existed here in 1886 when documents/lah-1887-01-04 renamed the adjoining Texas Street to match it. The name then moved: modern Belmont Avenue stands on the old Texas ground, and this original stretch became Loma Drive. ⚠ Kines has modern Belmont Avenue coming from AZTEC Avenue (`aztec-avenue`, on documents/mr006-138 of Dec. 1884), which is a third account of the same corner and is not reconciled with either the Texas renaming or this sheet. All three cannot be simply true; the ground between 34.0634 and 34.0637 is where they disagree. ⚠ DISTINCT FROM `belmont-kincaid`, two kilometres south, which is the one documents/lah-1888-10-11 proposed changing to Trenton Street; an authored `disambiguation` is carried because both render as “Belmont Avenue”. TEXAS -> BELMONT CONFIRMED 2026-09-18 (Kenny), so the name's arrival on the ex-Texas ground dates Jan. 1887. ON THE AZTEC / TEXAS OVERLAP, Kenny's reading 2026-09-18: Colina Park (mr007-036-p2, 1885) carries no reference to Glassell, so the Aztec Avenue that mr006-138 (1884) letters on this southern ground may be Glassell's PAPER proposal, never laid out as such - Colina Park's Texas Street being what was actually built - with the Aztec that was built lying further north (the 'beyond Court' stretch, still Aztec in the 1888 committee list). Unverified; the check is mr006-138's lot lines against Colina Park's on the ground south of Beverly.",
    possiblySameAs: null, aliases: []
  },

  "strelitz-st": {
    spellings: [{ forms: ["Strelitz Street"] }],
    namedAfter: "{{Jacob Strelitz}}, a Los Angeles merchant tailor who owned the adjoining Fairview tract",
    namedAfterLink: "https://lastreetnames.com/street/union-avenue/",
    categories: ["person", "landowner"],
    sources: [],
    basis: "inferred",
    disputed: false,
    note: "Lettered on the Downey Tract of Aug. 1883 (documents/mr006-427), a subdivision of the Canal and Reservoir lands; it became Maryland Street. Kines names a Jacob Strelitz, a merchant tailor, as owner of the adjoining Fairview tract in the 1870s — the one Strelitz placed on this ground by any source.",
    internalNote: "Researched and moved from names-new.js 2026-09-17; prose drafted by Claude the same day and unreviewed. ★ FOUND SIDEWAYS: Kines has no Strelitz page, and /search/strelitz/ returns his UNION AVENUE page as its only hit, because the name appears in that page's text. That is the whole of the evidence — a man of the right name holding land immediately adjacent in the right decade — so `inferred`, not `attested`: nothing connects him to the Downey Tract or to this street. ✔ THE TWO DECOYS WERE CHECKED AND NEITHER IS SUPPORTED: Mecklenburg-Strelitz (a German duchy) and Strelitzia (the bird-of-paradise flower) are both volunteered by general search and by NO Los Angeles source. ⚠ Kines is the sole witness for the man — an independent search for “Jacob Strelitz” plus Los Angeles returns only modern namesakes — so a city directory or a deed would be worth having. Gone from the city registry, consistent with the change to Maryland Street.",
    possiblySameAs: null, aliases: []
  },

  "shatto-st": {
    spellings: [{ forms: ["Shatto Street"] }],
    namedAfter: "{{George Rufus Shatto}} (1850–1893) and his wife Clara Ruth (1853–1942), the Michigan couple whose Westlake mansion stood beside it and who bought the whole of Santa Catalina Island in 1887",
    namedAfterLink: "https://lastreetnames.com/street/shatto-street/",
    categories: ["person", "landowner", "family"],
    sources: [
      { title: "SurveyLA, Westlake Community Plan Area Historic Resources Survey Report — “George Rufus Shatto developed the residential avenue of Orange Street, what is now the easternmost portion of Wilshire Boulevard, as part of the Orange Heights Tract.”",
        url: "https://planning.lacity.gov/odocument/db31e62f-7e53-4de9-b891-07a8515913bc/Westlake_Report_0.pdf" }
    ],
    basis: "attested",
    disputed: false,
    note: "Named in 1891, after the Shattos' own proposal of “Vieudelou” was rejected, and running behind their mansion on Orange Street — now part of Wilshire Boulevard. Shatto Street still exists; the stretch lettered on Tract No. 321 in Nov. 1908 (documents/tr0014-087a) is a lost piece of it.",
    internalNote: "Researched and moved from names-new.js 2026-09-17; prose drafted by Claude the same day and unreviewed. ⚠ THE SHEET DID NOT COIN THE NAME: Kines dates it to 1891 and Tract No. 321 is 1908, so this row attests an existing name, and any change row should say so. ⚠ AND THE STREET IS NOT GONE, only this stretch: the registry has SHATTO STREET live at grid 634C3 and SHATTO PLACE at 634A3, the latter named in 1906 as a deliberate duplicate because “it was on Shatto land after all”. ★ SHATTO IS ALSO THE DEVELOPER OF ORANGE HEIGHTS (documents/mr018-063), which is where `logan-ave` and `ventura-ingraham` come from — so three entities in this batch trace to one man, and a Shatto-circle personal name is now a live reading for Logan.",
    possiblySameAs: null, aliases: []
  },

  // ======================================================================
  // THE CLEMENT TRACT and the ground east of the river
  // ======================================================================
  //
  // "Map of the Clement Tract, Situated on First Street", recorded 1887-05-23
  // (documents/mr017-041), letters six names: Anderson, Clementina, Grace,
  // Myers, Rio and Shenandoah. They split three ways — two women's given names,
  // two surnames, two geographic — which is the ordinary boom-tract mix, and
  // NOT ONE OF THE SIX IS IDENTIFIED. That is not for want of looking: Kines has
  // no page for any of them, Garrigues carries none of them, and no digitised
  // copy of the sheet is in any reachable catalogue. The answer is in 1880s
  // Los Angeles newspapers or in the sheet's own title block.

  "clementina-street": {
    spellings: [{ forms: ["Clementina Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "extensive",
    disputed: false,
    note: "Lettered on the Clement Tract of May 1887 (documents/mr017-041), along what is now 2nd Street east of the river. The tract and the street share a root, so the name is presumably a woman of the subdividing family — but nobody has identified the Clement of the Clement Tract.",
    internalNote: "Researched and moved from names-new.js 2026-09-17. ⚠ THE READING IS OBVIOUS AND UNSUPPORTED, which is why `basis` is `none` and not `eponymous`: `eponymous` requires the plat to attest the role, and this plat attests a tract called Clement, not a person called Clementina. Graded `extensive` because the search was thorough and empty — Kines has no Clementina and no relevant Clement (his Clement Street is Rev. Clement Molony, on Richard Molony's 1910 Boyle Heights tract, twenty-three years later and ruled out); Garrigues has neither; the registry has no Clementina at all and its two Clements are the Molony ground; LMU's collection, UCLA's tract-map index and the OAC finding aid have no Clement Tract; every 1880s newspaper full-text route is dead or robots-blocked. ⭐ NEXT STEP is the sheet itself — the title block names the subdivider — or CDNC for “Clement tract”, which is a human or browser job (WANTED.md §2b, search 15)." +
      "✔ THE TITLE BLOCK WAS READ 2026-09-17 — from the PDF already in documents/mr017-041/, so the “NEXT STEP is the sheet itself” above was answerable without leaving the folder — AND IT DOES NOT NAME A CLEMENT. It reads: “Map of the CLEMENT TRACT situated on First Street in the City and Co. of Los Angeles, Cal., as surveyed May 1st to 6th 1887 by JOHN GOLDSWORTHY Co. Sur. VAR 14°30' EAST. Scale 50 feet to an inch”, and “recorded May 25th 1887 at 11:35 A.M. at request of B. E. DAY” (the initials are cramped; R. E. or P. E. are possible), Frank A. Gibson County Recorder, by George Bugbee Deputy. ★ SO THE LEAD IS NOW A PERSON, NOT A SHEET: B. E. Day, and John Goldsworthy the county surveyor. ⚠ A requester is not necessarily an owner, and the tract is named Clement, not Day — so this neither identifies nor excludes anybody. ⭐ The sheet also settles the block lettering (A–I) and confirms the six street names exactly as this corpus has them, which is worth knowing given how much of the batch rests on them.",
    possiblySameAs: null, aliases: []
  },

  "myers": {
    spellings: [{ forms: ["Myers Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "extensive",
    disputed: false,
    note: "Lettered on the Clement Tract of May 1887 (documents/mr017-041) and still Myers Street today, in the industrial strip on the east bank of the river. Nothing found says who Myers was.",
    internalNote: "Researched and moved from names-new.js 2026-09-17. `extensive`: Kines has no Myers Street page (404) and his six Myers hits are unrelated; Garrigues has no Myers; the registry has exactly one Myers Street in the whole city, grid 634H4, whose grid-mates are Center, Temple, Jackson, Commercial, Garey and Santa Fe — our ground exactly. ✔ TWO CANDIDATES RUN DOWN AND KILLED, recorded so nobody repeats them: Cornelius Martin Myers (1833–1914), the Eagle Rock subdivider behind Saginaw and Hartwick Streets, only moved to Los Angeles about 1903; and John S. Myers, City Auditor, took office in 1909. Both are far too late for an 1887 sheet. ⚠ THE WESTLAKE “MEYERS' SUBDIVISION” TRAP IS UNRESOLVED, not resolved: documents/mr021-087 is “Potter's Subdivision of Block 3 of Nichols' Addition… Also Lots 26 and 27 of Meyers' Subdivision of Block 4”, two miles west and spelled with an e. No source of any kind mentions that sheet, and the registry has no Meyers anywhere, so the evidence cannot say whether the two are one family. Do not merge them and do not separate them on assertion." +
      "✔ The Clement Tract title block, read 2026-09-17: surveyed May 1–6, 1887 by John Goldsworthy, recorded May 25 at request of B. E. Day. No Clement, no Myers. See `clementina-street`.",
    possiblySameAs: null, aliases: []
  },

  "anderson": {
    spellings: [{ forms: ["Anderson Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "Los Angeles Herald, Oct. 11, 1888 — the special committee's street-name list: “Anderson St. and Anderson Ave. changed to Anderson St.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18881011.1.3" },
      { title: "L.A. City Planning, 500–600 South Anderson Street Industrial District (Adelante district DPR forms) — “the renaming of South Rio Street as South Anderson Street as it was extended to East 7th Street”, among works “completed by the Union Pacific” by the mid-1920s",
        url: "https://planning.lacity.gov/odocument/f94c695f-d13c-4889-825e-ea340112c233/Adelante_District_DPR_Forms_0.pdf" }
    ],
    basis: "none",
    searched: "extensive",
    disputed: false,
    note: "Lettered on the Clement Tract of May 1887 (documents/mr017-041), on Tract No. 207 of 1908 (documents/tr0013-168-p1) and on Tract No. 5301 of 1926 (documents/tr0122-053-p3), and still Anderson Street today. It grew by absorbing its neighbours: an Anderson Avenue was folded into it in Oct. 1888, and South Rio Street became South Anderson Street in the mid-1920s when the Union Pacific extended it to East 7th. Nothing found says who Anderson was.",
    internalNote: "Researched and moved from names-new.js 2026-09-17; prose drafted by Claude the same day and unreviewed. `extensive` and empty on the man, from three directions: Kines has no Anderson Street page (404) and his Anderson hits are Compton's Pfc. James Anderson Jr., Eddie “Rochester” Anderson and a Mar Vista street; Garrigues has no Anderson; SurveyLA's Boyle Heights survey report mentions neither the street nor a tract. ★ AN ANDERSON TRACT DID EXIST — documents/lah-1897-12-07 has “Castello street, in the Anderson tract” — so with the 1888 committee line and this sheet there are three independent sightings of an Anderson holding and still no first name. ⚠ The registry's surviving Anderson Avenue is grid 504C7, in the San Fernando Valley, and is NOT the avenue the 1888 committee folded in; that one is gone. ★ THE RIO SUCCESSION interlocks two entities in this batch: `rio-avenue` (1887) → `rio-st` (1908) → absorbed here in the 1920s." +
      "✔ The Clement Tract title block, read 2026-09-17, names a surveyor and a requester and no Anderson. See `clementina-street`.",
    possiblySameAs: null, aliases: []
  },

  "rio-avenue": {
    spellings: [{ forms: ["Rio Avenue"] }],
    namedAfter: "{{The river}} — the Los Angeles River, which this street ran beside",
    namedAfterLink: null,
    categories: ["nature", "water"],
    sources: [
      { title: "Los Angeles Herald, Oct. 11, 1888 — the special committee's street-name list: “Rio Ave., in E. part of city, changed to Rio St.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18881011.1.3" }
    ],
    basis: "lexical",
    sharesWarrantWith: ["rio-st"],
    disputed: false,
    note: "Lettered on the Clement Tract of May 1887 (documents/mr017-041), a few hundred metres east of the Los Angeles River, on what is now Anderson Street. In Oct. 1888 the city council's street-name committee proposed changing it to Rio Street, and a sheet of 1908 letters exactly that.",
    internalNote: "Researched and moved from names-new.js 2026-09-17; prose drafted by Claude the same day and unreviewed. ★★ A RENAMING PROPOSED AND CARRIED, with both ends in this corpus: documents/lah-1888-10-11 proposes Rio Ave → Rio St, and documents/tr0013-168-p1 letters “Rio St” on the same line twenty years later. `rio-st` is the successor. The whole line was then absorbed into Anderson Street in the mid-1920s — see `anderson`. ⚠ `lexical`, not `guess`: *rio* has one determinate referent here, the river a few blocks west, and no other river is in reach. Nothing states it. Absent from Kines and Garrigues.",
    possiblySameAs: null, aliases: []
  },

  "rio-st": {
    spellings: [{ forms: ["Rio Street"] }],
    namedAfter: "{{The river}} — the Los Angeles River, which this street ran beside",
    namedAfterLink: null,
    categories: ["nature", "water"],
    sources: [
      { title: "Los Angeles Herald, Oct. 11, 1888 — the special committee's street-name list: “Rio Ave., in E. part of city, changed to Rio St.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18881011.1.3" },
      { title: "L.A. City Planning, 500–600 South Anderson Street Industrial District (Adelante district DPR forms) — “the renaming of South Rio Street as South Anderson Street as it was extended to East 7th Street”",
        url: "https://planning.lacity.gov/odocument/f94c695f-d13c-4889-825e-ea340112c233/Adelante_District_DPR_Forms_0.pdf" }
    ],
    basis: "lexical",
    sharesWarrantWith: ["rio-avenue"],
    disputed: false,
    note: "Lettered on Tract No. 207 of Mar. 1908 (documents/tr0013-168-p1), on the line the Clement Tract had lettered Rio Avenue in 1887 and which the city council's street-name committee proposed renaming Rio Street in Oct. 1888. By the mid-1920s the Union Pacific had extended the street to East 7th and it became South Anderson Street.",
    internalNote: "Researched and moved from names-new.js 2026-09-17; prose drafted by Claude the same day and unreviewed. The successor of `rio-avenue` and the predecessor of `anderson`, with a document at each join — an unusually complete chain for this corpus. Absent from Kines and Garrigues.",
    possiblySameAs: null, aliases: []
  },

  "shenandoah-avenue": {
    spellings: [{ forms: ["Shenandoah Avenue"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "extensive",
    disputed: false,
    note: "Lettered on the Clement Tract of May 1887 (documents/mr017-041), on what is now Kearney Street east of the river. Nothing found says whether the Virginia valley, the Civil War campaign fought in it, or something else was meant.",
    internalNote: "Researched and moved from names-new.js 2026-09-17. `extensive` and genuinely empty: Kines /search/shenandoah/ is an explicit no-match and he has never written about any Shenandoah; Garrigues has none; the city's one surviving Shenandoah Street is grid 632J3 on the Westside and unrelated. ⚠ A VIRGINIA PLACE-NAME ON AN 1887 LOS ANGELES BOOM SHEET IS SUGGESTIVE AND THAT IS ALL IT IS. The valley, the 1864 campaign, the song and the Confederate raider CSS Shenandoah are all live and nothing chooses between them, so `none` with no categories rather than tagging `place` on a coin-flip. ⚠ Kines has no Kearney Street page either, so the successor is unexplained too.",
    possiblySameAs: null, aliases: []
  },

  "grace": {
    spellings: [{ forms: ["Grace Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "Los Angeles Herald, Oct. 11, 1888 — the special committee's street-name list: “Grace St., changed to Mono St.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18881011.1.3" },
      { title: "L.A. Street Names: Mono Street — Mono Street “was formerly called Grace Street before being renamed in 1889”, one of several Los Angeles streets renamed that year “in honor of California counties”",
        url: "https://lastreetnames.com/street/mono-street/" }
    ],
    basis: "none",
    searched: "extensive",
    disputed: false,
    note: "Lettered on the Clement Tract of May 1887 (documents/mr017-041) and gone. The city council's street-name committee proposed changing it to Mono Street in Oct. 1888, and Kines dates the renaming itself to 1889, in a round of names taken from California counties. Nothing found says who Grace was.",
    internalNote: "Researched and moved from names-new.js 2026-09-17; prose drafted by Claude the same day and unreviewed. ★ THE PROPOSAL AND THE ACT ARE A YEAR APART AND BOTH ARE NOW SOURCED — documents/lah-1888-10-11 for the committee, Kines for the 1889 renaming — which is a useful calibration on how long that committee's items took to land. ⚠ ON THE NAMESAKE, nothing: Kines explains where Grace went and not where it came from, Garrigues has no Grace, and the registry has none in this area. A woman's given name on a boom tract, like `clementina-street` on the same sheet, and equally untraced. ⚠ documents/lah-1888-10-11 also has a SECOND Grace Street, “in W. part of city, changed to Napa St.” — not this one.",
    possiblySameAs: null, aliases: []
  },

  "clarence-st": {
    spellings: [{ forms: ["Clarence Street"] }],
    namedAfter: "{{Clarence Casper Cummings}} (1881–1968), son of George and Sacramenta Cummings, who owned the land it was laid out on",
    namedAfterLink: "https://lastreetnames.com/street/clarence-street/",
    categories: ["person", "alive", "family"],
    sources: [],
    basis: "attested",
    disputed: false,
    note: "Laid out in 1894 and named for the thirteen-year-old son of the landowners George and Sacramenta Cummings. Clarence was one of six surviving Cummings children raised in Boyle Heights; the family later moved to Cummings Valley in Kern County, and he ran cattle and chickens with his brother Edward. South Clarence Street survives; the northern stretch lettered on Tract No. 207 in 1908 (documents/tr0013-168-p1) and again in 1926 (documents/tr0122-053-p3) is gone.",
    internalNote: "Researched and moved from names-new.js 2026-09-17; prose drafted by Claude the same day and unreviewed. ⚠ THE SHEETS DID NOT COIN IT: Kines dates the street to 1894, so both rows attest an existing name. ⚠ AND IT DID NOT VANISH, only this stretch did — the registry has CLARENCE STREET live at grid 634J5, and L.A. City Planning's Adelante DPR forms place contributing properties “west of South Clarence Street” with an address at 601 South Clarence Street. The rows are correct as `vanished` for the northern segment; the entity must not say the name is gone. ⚠ GARRIGUES DISAGREES and hedges himself: “Clarence St. is prob. part of Paseo El Coronel (33).” Given a live registry entry and a 2010s district record, read him as describing the lost northern segment, or as wrong. ⚠ THE CUMMINGS FAMILY HERE IS NOT `cummings-ave`'s: that entity is the Angeleno Heights Cummings, explicitly a different street and family, and its internalNote already warns against attaching the Boyle Heights Cummingses. This is the street where they belong.",
    possiblySameAs: null, aliases: []
  },

  "utah-st": {
    spellings: [{ forms: ["Utah Street"] }],
    namedAfter: "{{Utah}}, proposed by Thomas W. Collins, who had been living in Salt Lake City, on land owned by the Salt Lake City native Henry J. Woollacott",
    namedAfterLink: "https://lastreetnames.com/street/utah-street/",
    categories: ["place", "state"],
    sources: [],
    basis: "attested",
    disputed: false,
    note: "Originally Pleasant Street, and renamed in 1896 because it was being confused with the nearby Pleasant Avenue. Thomas W. Collins petitioned for the change and proposed Utah: he had been living in Salt Lake City when his son was born in 1886, and the land was owned by Henry J. Woollacott, a Salt Lake City native whose brother married Collins's daughter that year. Collins, a bartender who came to Los Angeles about 1888, went blind in 1898 and worked as a guide at City Hall, known about town as “Blind Tom”.",
    internalNote: "Researched and moved from names-new.js 2026-09-17; prose drafted by Claude the same day and unreviewed. ⚠ THE SHEETS DID NOT COIN IT: the name dates to 1896, and our rows are Tract No. 207 (1908) and Tract No. 5301 (1926), so both attest an existing name. ✔ THE PLEASANT AVENUE STORY CHECKS OUT independently — the registry's grid 634J4 still contains both PLEASANT AVE and UTAH STREET, which is exactly the confusion Collins petitioned about. ★ This is a rare thing in the corpus: a street name whose PROPOSER is documented rather than its honoree, and the honoree is a state chosen for personal reasons rather than as part of any set.",
    possiblySameAs: null, aliases: []
  },

  "azusa": {
    spellings: [{ forms: ["Azusa Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on Tract No. 5301 of Feb. 1926 (documents/tr0122-053-p3) and still Azusa Street today. Nothing found says why the name was chosen here.",
    internalNote: "Researched and moved from names-new.js 2026-09-17. ⚠⚠ NOT THE AZUSA STREET OF THE 1906 REVIVAL, and the trap runs the opposite way from what everyone expects. The revival's Azusa Street is the Little Tokyo alleyway, christened 1889, which Kines covers and says was “obviously inspired by the town of Azusa”. THIS street is east of the river: the city registry holds exactly ONE Azusa Street and it is ours, grid 634J5, whose grid-mates are Artemus, Clarence, Gless, Pecan, Lanfranco, State and Hollenbeck. Little Tokyo is grid 634G4. So the famous Azusa Street no longer carries an official city street name and the survivor is this one — which is the reverse of the usual assumption and the reason this entity must never cite Kines's page. ⚠ Kines's reasoning for the 1889 street is plausible for a 1926 street too and MUST NOT BE TRANSFERRED; it is a statement about different ground. ⚠ `none` with no categories accordingly. ⭐ Note the sheet letters ANDERSON, ARTEMUS and AZUSA together, three A-names on one 1926 plat, which looks like alphabetical shelf-filling — an observation, not evidence.",
    possiblySameAs: null, aliases: []
  },

  "artemus": {
    spellings: [{ forms: ["Artemus Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on Tract No. 5301 of Feb. 1926 (documents/tr0122-053-p3) and still Artemus Street today. Nothing found says who or what it was named for.",
    internalNote: "Researched and moved from names-new.js 2026-09-17. Kines /search/artemus/ is an explicit no-match; Garrigues has none; the registry has one Artemus Street, grid 634J5, which is ours. ⚠ ARTEMUS WARD WAS CHECKED AND IS UNSUPPORTED — Charles Farrar Browne's pen name surfaces in general search with no Los Angeles connection whatever, so it is not recorded in `refuted` either: nothing was pursued and died, there was simply never anything under it. ⚠ ONE PATTERN, OFFERED AS OBSERVATION NOT EVIDENCE: this sheet letters Anderson, Artemus and Azusa together, three A-names on one plat, which weakens rather than strengthens the case that Artemus commemorates a particular person. See `azusa`.",
    possiblySameAs: null, aliases: []
  },

  "mission-road": {
    spellings: [{ forms: ["Mission Road"] }],
    namedAfter: "{{Mission San Gabriel Arcángel}}, which the road ran to from the pueblo",
    namedAfterLink: "https://en.wikipedia.org/wiki/Mission_San_Gabriel_Arc%C3%A1ngel",
    categories: ["place", "destination"],
    sources: [],
    basis: "lexical",
    disputed: false,
    note: "Lettered on Tract No. 5301 of Feb. 1926 (documents/tr0122-053-p3) and still Mission Road. The road is far older than the sheet: it is the route from the pueblo out to Mission San Gabriel, and the tracts along it record a name already long in use.",
    internalNote: "Researched and moved from names-new.js 2026-09-17; prose drafted by Claude the same day and unreviewed. `lexical` and not `attested`: the referent is determinate — there is one mission this road goes to, and the name is a bare statement of destination — but no source in this corpus states it, and the road's naming long predates every document we hold for it. ⚠ THIS ENTITY'S ROWS ATTEST AN ABSORPTION, NOT AN ORIGIN, like `sunset-boulevard`: the 1926 sheet letters Mission Road over ground the Clement Tract lettered ANDERSON STREET in 1887 (documents/mr017-041), so on this stretch Mission Road is the later name. A change row between them is waiting.",
    possiblySameAs: null, aliases: []
  },

  "stevenson-ave": {
    spellings: [{ forms: ["Stevenson Avenue"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "Los Angeles Herald, Oct. 11, 1888 — the special committee's street-name list, which disposes of two Stevensons: “Diamond St., Lake Shore Ave. and Stevenson Ave., changed to Second St.” and “Stevenson St. and Stevenson Ave., in blocks 58 and 59 H. S., changed to Wisconsin St.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18881011.1.3" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered “STEVENSON AVE.” on documents/tr0013-168-p2. Nothing found says who Stevenson was.",
    internalNote: "Researched and moved from names-new.js 2026-09-17. ⚠ NO ROWS AT PRESENT — the entity was minted in review from tr0013-168-p2 but carries no row in the corpus, so its ground is unfixed and none of the identifications below can be tested against it. That is the first thing to fix. ⚠ AT LEAST TWO OTHER STEVENSONS were in the city in 1888 and documents/lah-1888-10-11 culls both — one folded into Second Street, one into Wisconsin Street in Hancock blocks 58 and 59 — so a Stevenson hit in any source is worthless without ground to place it on. Not searched further until the row exists." +
      "⚠ AND A THIRD STEVENSON IS NOW IN VIEW, which makes the no-rows problem worse rather than better. Read against the Second Street Cable Railroad's franchise, documents/lah-1888-10-11's “Diamond St., Lake Shore Ave. and Stevenson Ave., changed to Second St.” is plainly a street on the CABLE ROUTE — Crown Hill and Echo Park, west of downtown — and this entity was minted from a Boyle Heights sheet on the other side of the river (documents/tr0013-168-p2, which is currently parked in inbox/out of neighborhood as beyond the extract). So the 1888 list's two Stevensons are probably BOTH other streets. Until this entity has a row, no Stevenson found anywhere can be attached to it." +
      " ★ 2026-09-21, A LEAD AND NOT A READING (from the 2026-09-18 UCLA pass): H. J. Stevenson, whose official city map of 1884 is now in the corpus (documents/stevenson-1884-hi-res), is a better candidate than anything found so far. Nothing connects him to this street, and the entity still has no row and no ground, so the grade does not move. First check: look for a Stevenson Avenue on Stevenson’s own map.",
    possiblySameAs: null, aliases: []
  },

  // ======================================================================
  // THE BIGELOW TRACT — a railway written across three streets
  // ======================================================================

  "atchison-st": {
    spellings: [{ forms: ["Atchison Street"] }],
    namedAfter: "The {{Atchison, Topeka and Santa Fe Railway}}, whose subsidiary the California Central had reached Los Angeles five months before this tract was recorded beside its depot",
    namedAfterLink: "https://en.wikipedia.org/wiki/Atchison,_Topeka_and_Santa_Fe_Railway",
    categories: ["company"],
    sources: [
      { title: "Wikipedia: California Central Railway — “The California Central Railway was incorporated on April 23, 1887… On June 30, 1888, it began operations as a subsidiary of the Atchison, Topeka and Santa Fe Railway”, and the May 20, 1887 purchase of the Los Angeles and San Gabriel Valley Railroad “complet[ed] the rail line from Chicago to Los Angeles through the San Gabriel Valley”",
        url: "https://en.wikipedia.org/wiki/California_Central_Railway" },
      { title: "L.A. Street Names: Atchison Street — Macpherson's 1887 Pasadena Highland tract named “Atchison, Topeka, and Santa Fe streets for the Atchison, Topeka & Santa Fe Railway”, alongside Erie, Denver and Rio Grande streets “after famous railroads”",
        url: "https://lastreetnames.com/street/atchison-street/" },
      { title: "Los Angeles Herald, Oct. 11, 1888 — the special committee's street-name list: “Third St. from San Pedro to Wolfskill Ave. and Georgia St., changed to Atchison St.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18881011.1.3" }
    ],
    basis: "pattern",
    sharesWarrantWith: ["topeka-st", "freight-st"],
    disputed: false,
    note: "Lettered on the Subdivision of the Bigelow Tract Adjoining the California Central Depot Grounds, recorded Oct. 14, 1887 (documents/mr024-081), on what is now 3rd Street near the river. The tract letters Atchison, Topeka and Freight Streets together beside the depot of a railway that had become the Santa Fe's route into Los Angeles five months earlier. A year later the city council's street-name committee proposed extending the name west over Third Street and Georgia Street." +
      "The same sheet letters Santa Fe Street along its southern edge, so the railway's whole name — Atchison, Topeka and Santa Fe — stands on one plat, with Freight Street between them.",
    internalNote: "Researched and moved from names-new.js 2026-09-17; prose drafted by Claude the same day and unreviewed. ★★ THE STRONGEST `pattern` IN THIS BATCH, and it is a three-part argument: the tract's own title says it adjoins the California Central Depot Grounds; the California Central was incorporated April 1887 and was an ATSF subsidiary, completing the Chicago–Los Angeles line through the San Gabriel Valley in May 1887; and Kines documents the IDENTICAL naming habit in the same year a few miles away, where Macpherson's Pasadena Highland tract lettered Atchison, Topeka AND Santa Fe streets for the railway. ⚠ NO SOURCE STATES IT FOR THIS TRACT — that is why it is `pattern` and not `attested`, and Kines's Pasadena page must not be cited as if it were about this street. ⚠ THE 1888 COMMITTEE LINE IS A DIFFERENT STRETCH, west of the river; whether it took is not established. ⚠ BIGELOW HIMSELF IS UNIDENTIFIED: Kines /search/bigelow/ is an explicit no-match, Garrigues has none, and the one lead — a Calisphere record titled “Bigelow, L. M. - Downtown Los Angeles parcel” — is robots-blocked and was never opened, so “L. M. Bigelow” is an unverified string from a search-result title and nothing more. The name is gone from the city registry." +
      "★★★ THE SET IS COMPLETE ON THE SHEET, and this was in the corpus all along: mr024-081 already carries a row inked “SANTA FE ST.” pointed at `santa-fe-ave`. So the plat letters ATCHISON, TOPEKA, SANTA FE and FREIGHT together, adjoining a depot its own title names. That moves this from a good `pattern` to about as strong a one as the grade allows, and it means nobody needs Kines's Pasadena tract to make the argument. ⚠ It also sharpens what Santa Fe Street is doing here: `santa-fe-ave` is dated to May 1887 by Kines, five months before this sheet, so Santa Fe was the EXISTING name the tract was laid against and Atchison, Topeka and Freight are the coinages. ★ THE TITLE BLOCK WAS READ 2026-09-17, from the PDF already in documents/mr024-081/: recorded Oct. 14, 1887 at 36 min past 3 P.M. “at request of A. W. FRANCISCO”, Frank A. Gibson County Recorder, by George Bugbee Deputy. See `francisco` — that is Andrew Wiggins Francisco, already in this file. ⚠ BIGELOW IS STILL UNIDENTIFIED: the title block names the tract and the requester, not the man it is named for.",
    possiblySameAs: null, aliases: []
  },

  "topeka-st": {
    spellings: [{ forms: ["Topeka Street"] }],
    namedAfter: "The {{Atchison, Topeka and Santa Fe Railway}}, whose subsidiary the California Central had reached Los Angeles five months before this tract was recorded beside its depot",
    namedAfterLink: "https://en.wikipedia.org/wiki/Atchison,_Topeka_and_Santa_Fe_Railway",
    categories: ["company"],
    sources: [
      { title: "Los Angeles Herald, Oct. 11, 1888 — the special committee's street-name list: “Topeka St., near river, changed to Davies St.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18881011.1.3" }
    ],
    basis: "pattern",
    sharesWarrantWith: ["atchison-st", "freight-st"],
    disputed: false,
    note: "Lettered on the Subdivision of the Bigelow Tract Adjoining the California Central Depot Grounds, recorded Oct. 14, 1887 (documents/mr024-081), a block north of the tract's Atchison Street on what is now 2nd Street. In Oct. 1888 the city council's street-name committee proposed changing it to Davies Street.",
    internalNote: "Researched and moved from names-new.js 2026-09-17; prose drafted by Claude the same day and unreviewed. See `atchison-st` for the full argument and its limits. ★ THE 1888 LINE PLACES IT: “Topeka St., near river” is this street and not Garrigues's other Topeka, which he puts “bet. Compton & Santa Fe Aves.” and makes part of East 55th Street, four miles south. Two Topekas, and the committee culled ours within a year of its being platted — which fits a duplicate rather than a dislike. ⚠ Whether Davies Street ever took is not established; the ground is 2nd Street now. Gone from the city registry (its one Topeka is a Valley drive)." +
      "★ AND DAVIES STREET IS ON THIS VERY SHEET, read from the plat 2026-09-17 — it is lettered at the tract's eastern end, beside George Street. So when documents/lah-1888-10-11 proposes “Topeka St., near river, changed to Davies St.”, the committee is extending a name already on the block over its neighbour, not coining one. That is the same move it made with Rouland over Virginia and with Beaudry over Crescent, and it is worth noticing as a habit. ⚠ Neither Davies Street nor George Street is an entity here yet; both are lettered on documents/mr024-081 and neither carries a row.",
    possiblySameAs: null, aliases: []
  },

  "freight-st": {
    spellings: [{ forms: ["Freight Street"] }],
    namedAfter: "The {{freight}} business of the California Central depot the tract adjoined",
    namedAfterLink: null,
    categories: ["abstract", "descriptive"],
    sources: [],
    basis: "pattern",
    sharesWarrantWith: ["atchison-st", "topeka-st"],
    disputed: false,
    note: "Lettered on the Subdivision of the Bigelow Tract Adjoining the California Central Depot Grounds, recorded Oct. 14, 1887 (documents/mr024-081), between the tract's Atchison and Topeka Streets. It is gone.",
    internalNote: "Researched and moved from names-new.js 2026-09-17; prose drafted by Claude the same day and unreviewed. The third member of the set, and the one that shows what the set is FOR: a tract laid out against a depot's freight yards, with the parent railway's two Kansas towns on the through streets and the traffic itself on the one between. `pattern` shares its warrant with the other two rather than standing alone, since “Freight” read by itself would be a bare descriptive. ⚠ Garrigues has a different Freight Street — “leading one block east from Avery, is abandoned (13)” — which is not this one. Gone from the city registry." +
      "✔ The title block, read 2026-09-17: “Subdivision of the BIGELOW TRACT adjoining the California Central Depot Grounds, Los Angeles, Calif. Scale 100=1 inch”, recorded Oct. 14, 1887 at request of A. W. Francisco. The depot is not inferred from the street names; it is in the tract's own title.",
    possiblySameAs: null, aliases: []
  },

  // ======================================================================
  // THE WITMER STREET ABSORPTIONS — three names the 1888 committee lost
  // ======================================================================
  //
  // ★★ documents/lah-1888-10-11 carries "Witmer St., Nichols St. and Logan Ave.,
  // changed to NICHOLS St." Three separate 1885–87 tract names lie on the line
  // of modern Witmer Street — Bryan, Nichols and Logan — and the city council's
  // committee wanted the whole thing called Nichols. THE GROUND SAYS WITMER
  // WON. That is one of the clearest instances in the corpus of a committee
  // proposal losing to a name already in use, and it is why this file grades
  // 1888 lines as intentions rather than acts.

  "nichols-ave": {
    spellings: [{ forms: ["Nichols Avenue"] }],
    namedAfter: "{{John Gregg Nichols}} (1812–1898), mayor of Los Angeles, or his son John Jr. (1851–1916) — the family that owned this ground before it was subdivided",
    namedAfterLink: "https://en.wikipedia.org/wiki/John_G._Nichols",
    categories: ["person", "politician", "mayor", "landowner"],
    sources: [
      { title: "L.A. Street Names: Union Avenue — of the adjoining Crown Hill land, “The land's previous owners were mayors Prudent Beaudry and John G. Nichols.”",
        url: "https://lastreetnames.com/street/union-avenue/" },
      { title: "L.A. Street Names: Nichols Canyon Road — “Named for John Gregg Nichols (1812-1898) and/or his son John Jr. (1851-1916). The elder Nichols… wagoned out to California in 1849 and settled in Los Angeles the following year… wound up serving three terms as mayor.”",
        url: "https://lastreetnames.com/street/nichols-canyon-road/" },
      { title: "Los Angeles Herald, Oct. 11, 1888 — the special committee's street-name list: “Witmer St., Nichols St. and Logan Ave., changed to Nichols St.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18881011.1.3" }
    ],
    basis: "inferred",
    disputed: false,
    note: "Lettered on Colina Park in Nov. 1885 (documents/mr007-036-p2), on Bentley & Crippen's subdivision of Apr. 1886 (documents/mr007-096-p2) and again in Oct. 1889 (documents/mr037-078), along what is now Witmer Street. A separate sheet of 1887 is titled Nichols' Addition to West Los Angeles, and Kines names John G. Nichols as a previous owner of the adjoining Crown Hill land. In Oct. 1888 the city council's street-name committee proposed folding Witmer Street and Logan Avenue into it; Witmer is the name that survived.",
    internalNote: "Researched and moved from names-new.js 2026-09-17; prose drafted by Claude the same day and unreviewed. `inferred`, not `attested` or `eponymous`: the anchor is independently sourced — John Gregg Nichols is documented, and Kines places him as a prior owner of this exact ground — but no source states the naming, and the plat this street is on is not the one titled with his name. ⚠ FATHER OR SON IS UNRESOLVED and Kines does not resolve it for Nichols Canyon either; both are carried in `namedAfter` rather than picking one. ⚠ NICHOLS CANYON IS A DIFFERENT STREET, in the Hollywood Hills, and only the FAMILY is shared — do not merge. ⚠ A SOURCE CONFLICT worth knowing: Kines says three terms as mayor, Wikipedia gives two separate periods (1852–53 and 1856–59); reconcilable if the second is counted as annual terms, and flagged rather than smoothed. ★ See `logan-ave` and `bryan-st`, the two other names on this line." +
      "★ A THIRD PLACEMENT OF THE FAMILY ON THIS GROUND, found 2026-09-17 on a sheet already in the corpus: the Truman Tract plan of Jan. 1884 (documents/mr005-405) letters “Nichols” as an adjoining owner along its western edge, a few blocks south of this street. With Kines naming John G. Nichols as a prior owner of the adjoining Crown Hill land, and the 1887 sheet titled “Nichols' Addition to West Los Angeles”, that is three independent placements and still no statement that the street carries his name — which is exactly what `inferred` is for. ★★ AND THE COMMITTEE'S PROPOSAL IS NOW EXPLICABLE: documents/lah-1888-10-11 wanted Witmer, Nichols and Logan all called NICHOLS, and the ground kept WITMER. The Witmers owned the hill, ran the cable railway up it and had built their own houses on their own street by 1886 — see `witmer-street`. The committee was choosing the older landowner's name and the newer one won." +
      "★★ A FOURTH PLACEMENT, AND THE FIRST ONE IN A DEED. documents/mr055-014's title block reads “Reference to a deed from JOHN G. NICHOLS to Charles M. Wright, recorded in Book 34 page 455 of Deeds, the Records of Los Angeles County” — so the mayor is not merely described as a prior owner by Kines, he is the grantor of record for part of this ground, with a book and page. ⭐ THAT DEED IS A FINDABLE OBJECT (Deeds 34/455) and would give the date and extent of his holding. With Kines on the adjoining Crown Hill land, the 1887 “Nichols' Addition to West Los Angeles”, and “Nichols” lettered as an adjoining owner on documents/mr005-405, that is four placements. Still nothing states the naming, so `inferred` stands — but the anchor is now about as well founded as an unstated one gets.",
    possiblySameAs: null, aliases: []
  },

  "logan-ave": {
    spellings: [{ forms: ["Logan Avenue"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "Los Angeles Herald, Oct. 11, 1888 — the special committee's street-name list: “Witmer St., Nichols St. and Logan Ave., changed to Nichols St.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18881011.1.3" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on Orange Heights in June 1887 (documents/mr018-063), George R. Shatto's tract, along what is now Witmer Street. In Oct. 1888 the city council's street-name committee proposed folding it, with Witmer Street, into Nichols Street. Nothing found says who Logan was.",
    internalNote: "Researched and moved from names-new.js 2026-09-17; prose drafted by Claude the same day and unreviewed. ⚠ THE OBVIOUS CANDIDATE IS UNSUPPORTED AND IS DELIBERATELY NOT IN `namedAfter`: John A. Logan, the Union general and 1884 vice-presidential candidate, died in Dec. 1886, six months before this sheet, which is suggestive timing and nothing more. No source connects him to it. ★ AND SURVEYLA GIVES A RIVAL READING THAT DID NOT EXIST BEFORE 2026-09-17: Orange Heights was George Rufus Shatto's tract, so a Shatto-circle personal name is now equally live. Two live readings and no evidence is exactly what `none` is for. Absent from Kines (ten unrelated hits) and from Garrigues. See `shatto-st`.",
    possiblySameAs: null, aliases: []
  },

  "bryan-st": {
    spellings: [{ forms: ["Bryan Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on the Kennedy Tract of Jan. 1885 (documents/mr006-193), along what is now Witmer Street. Nothing found says who Bryan was.",
    internalNote: "Researched and moved from names-new.js 2026-09-17. ⚠ GARRIGUES HAS TWO BRYANS AND NEITHER IS THIS ONE: “Bryan or Byran or Byram St., bet. 10th (present Olympic) & 11th Sts., 3 blocks west of Figueroa is under the 110 (17)” and “Bryan bet. Bellevue & Marathon is part of Lafayette Park Place (26)”. Ours is at 8th, on the Witmer line. Kines has no Bryan Street page; his Bryan is Elden Bryan of the 1902 Westmoreland tract, a different man and place. ⭐ THE LEAD IS THE TRACT, NOT THE NAME: Bryan, Holmes and Lincoln Place were all lettered on one sheet, the Kennedy Tract, surveyed May 1884 by E. T. Wright — and KENNEDY IS UNIDENTIFIED TOO. One title block would probably settle all four. See `holmes-st` and `lincoln-place`." +
      "✔ THE TITLE BLOCK WAS READ 2026-09-17 — from the PDF already in documents/mr006-193/, which is where this note should have looked first — AND IT DOES NOT NAME A KENNEDY. It reads: “MAP of the KENNEDY TRACT, Los Angeles, Cal. SURVEYED MAY 1884 by E. T. WRIGHT. SCALE 60 FT PER INCH”, and “recorded Jany 14th 1885 at 59 min past 2 P.M. at request of E. W. JONES”, Chas E. Miles Co Recorder. So the lead was half right: the sheet gives a surveyor and a requester, not the man the tract is named for. ★ TWO THINGS TO TAKE FROM IT. (1) E. W. JONES is a name to chase, and a JONES is also lettered as an adjoining owner on the Truman Tract sheet a few blocks away (documents/mr005-405) — possibly the same man, possibly a coincidence of a very common surname. (2) E. T. WRIGHT surveyed this AND Colina Park (`colina-ave`), so one surveyor's hand is behind two of this batch's tracts; he is not the F. H. Wright of M.R. 5-431 and not E. T. Wright the county surveyor's office in every year. ⚠ The sheet letters only Bryan, Lincoln Place, Holmes and Ninth Street, and shows a ZANJA crossing it — no other names to work with.",
    possiblySameAs: null, aliases: []
  },

  "holmes-st": {
    spellings: [{ forms: ["Holmes Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "L.A. Street Names: Garland Avenue — “Also in 1897, the former Holmes Street was renamed Garland Avenue on one of Garland's tracts.”",
        url: "https://lastreetnames.com/street/garland-avenue/" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on the Kennedy Tract of Jan. 1885 (documents/mr006-193) and renamed Garland Avenue in 1897, on one of William May Garland's tracts. Nothing found says who Holmes was.",
    internalNote: "Researched and moved from names-new.js 2026-09-17; prose drafted by Claude the same day and unreviewed. ★★ THE SUCCESSION IS SOURCED AND DATED, which is unusual for a name with no namesake: Kines states the Holmes → Garland renaming outright and dates it to 1897, and documents/mr060-088, the Garland Tract sheet, is recorded April 1897 — the two agree independently. See `garland`. ⚠ ON THE MAN, nothing: Kines has no Holmes Street page, and Garrigues's only Holmes is a South Los Angeles street (Cadena/Cadina → Holmes Ave.) that is not this one. Same Kennedy Tract problem as `bryan-st` — the subdivider is the lead." +
      "✔ The Kennedy Tract title block, read 2026-09-17: surveyed May 1884 by E. T. Wright, recorded Jan. 14, 1885 at request of E. W. Jones. It names no Kennedy and no Holmes. See `bryan-st`.",
    possiblySameAs: null, aliases: []
  },

  "lincoln-place": {
    spellings: [{ forms: ["Lincoln Place"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on the Kennedy Tract of Jan. 1885 (documents/mr006-193), on what are now 8th Street and 8th Place. Nothing found says whether the president, a family or something else was meant.",
    internalNote: "Researched and moved from names-new.js 2026-09-17. ⚠ ABRAHAM LINCOLN IS THE OBVIOUS READING AND IT IS DELIBERATELY NOT IN `namedAfter`, because a Lincoln on an 1885 Los Angeles plat could equally be a surname, a place borrowed from the east, or a family name of the unidentified Kennedy — and twenty years after the assassination the president is no longer a datable occasion. `none` with no categories accordingly. ⚠ NOT `lincoln-street`, half a mile east on Potter's Subdivision of Nichols' Addition (documents/mr021-087), although BOTH became parts of West 8th Place, which is a genuine trap. Garrigues has a single entry — “Lincoln St., east & west of Francisco St., is W. 8th Place (17)” — and Francisco Street is at lon −118.2605, which is the OTHER street; he either did not know about this one or conflated the two. That locator is the only thing separating them in any source." +
      "✔ The Kennedy Tract title block, read 2026-09-17, names a surveyor (E. T. Wright) and a requester (E. W. Jones) and no Kennedy. See `bryan-st`. Nothing on it bears on Lincoln.",
    possiblySameAs: null, aliases: []
  },

  "lincoln-street": {
    spellings: [{ forms: ["Lincoln Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "George Garrigues, What Ever Became of Those Old L.A. City Streets? — “Lincoln St., east & west of Francisco St., is W. 8th Place (17).”",
        url: "https://stevemorse.org/census/changes/LosAngelesChanges2.htm" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on Potter's Subdivision of Block 3 of Nichols' Addition to West Los Angeles, Aug. 1887 (documents/mr021-087), on what is now 8th Place. Nothing found says whether the president, a family or something else was meant.",
    internalNote: "Researched and moved from names-new.js 2026-09-17. Garrigues's locator “east & west of Francisco St.” places his single Lincoln entry on THIS street rather than on `lincoln-place`, which is half a mile west and also became 8th Place — see that entity for the trap. ⚠ Same reasoning for `none`: Lincoln in 1887 Los Angeles is as likely a surname or a borrowed eastern place-name as the president, and nothing chooses.",
    possiblySameAs: null, aliases: []
  },

  // ======================================================================
  // The rest of the Westlake batch
  // ======================================================================

  "garland": {
    spellings: [{ forms: ["Garland Avenue"] }],
    namedAfter: "{{William May Garland}} (1866–1948), the real-estate man who subdivided this tract and who later brought the 1932 Olympic Games to Los Angeles",
    namedAfterLink: "https://lastreetnames.com/street/garland-avenue/",
    categories: ["person", "alive", "landowner"],
    sources: [
      { title: "Contemporary biography of William May Garland — “In 1890, because of a threatened break in his health, Mr. Garland came to Los Angeles and accepted a position as auditor of the Pacific Cable Railway Company”; “Mr. Garland subdivided and sold the Wilshire Boulevard tract, and the Garland tract and a few other subdivisions”",
        url: "https://goldennuggetlibrary.sfgenealogy.org/lagar2.htm" }
    ],
    basis: "eponymous",
    disputed: false,
    note: "Lettered on the Map of the Garland Tract of April 1897 (documents/mr060-088) and again on Tract No. 2905 of 1915 (documents/tr0030-069), and still Garland Avenue. Garland came to Los Angeles from Maine in 1890 as an auditor for a streetcar company, turned to real estate in 1893, and in 1897 — the year this tract was recorded — sold Harrison Gray Otis the Wilshire Boulevard property that became the Otis College of Art and Design. He is better remembered for securing the 1932 Summer Olympics for Los Angeles, which he had pushed for almost singlehandedly since 1920.",
    internalNote: "Researched and moved from names-new.js 2026-09-17; prose drafted by Claude the same day and unreviewed. `eponymous` on the plat's own title — the Map of the Garland Tract — and the role is doubly attested, since a contemporary biography names “the Garland tract” among his own subdivisions. ★ THE DATES INTERLOCK EXACTLY: Garland went solo in real estate in 1894, this tract is April 1897, and Kines independently dates the Holmes → Garland renaming to 1897. See `holmes-st`, the name it replaced. Garrigues has no Garland entry, which for his list means unchanged since the 1903 map — correct, it survives.",
    possiblySameAs: null, aliases: []
  },

  "ventura-ingraham": {
    spellings: [{ forms: ["Ventura Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "Los Angeles Herald, Oct. 11, 1888 — the special committee's street-name list: “Ventura St., changed to Ingraham St.”",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18881011.1.3" }
    ],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on Orange Heights in June 1887 (documents/mr018-063), George R. Shatto's tract, on what is now Ingraham Street. In Oct. 1888 the city council's street-name committee proposed the change to Ingraham, and the name took. Nothing found says whether the county, the town or something else was meant.",
    internalNote: "Researched and moved from names-new.js 2026-09-17; prose drafted by Claude the same day and unreviewed. ★★ ONE OF THE FEW 1888 COMMITTEE PROPOSALS IN THIS CORPUS THAT DEMONSTRABLY TOOK — the entity id was minted `ventura-ingraham` on the strength of the alignment alone, and documents/lah-1888-10-11 now says it in the committee's own words. ⚠ ON VENTURA, nothing: Kines's Ventura entries are all San Fernando Valley and Ventura County, Garrigues has none. ⚠ AND INGRAHAM IS A FIRM NEGATIVE from three directions — Kines /search/ingraham/ returns nothing found, Garrigues has none, and SurveyLA mentions Ingraham only as a 1929 building address — so the successor's own namesake is untraced too. The street survives, grid 634D3.",
    possiblySameAs: null, aliases: []
  },

  "hartford-ave": {
    spellings: [{ forms: ["Hartford Avenue"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on Tract No. 2905 of Oct. 1915 (documents/tr0030-069). Hartford Avenue still exists in the same neighbourhood; this short stretch is gone. Nothing found says who or what it was named for.",
    internalNote: "Researched and moved from names-new.js 2026-09-17. ✔ ONE STREET, NOT A COINCIDENTAL DUPLICATE: the registry has exactly one Hartford Avenue, grid 634D3, whose grid-mates are Maryland, Union Drive, Lucas, Ingraham, Columbia Place, Columbia Avenue and Miramar — this neighbourhood. SurveyLA cites addresses at 718 and 475 S. Hartford Ave. from 1906 and 1909, so the street was built out before this 1915 sheet, which therefore attests an existing name. ⚠ NOTHING ON THE NAMESAKE: Kines has no Hartford entry (his one hit is Greenleaf Avenue, on the poet Whittier); Garrigues has none. The Connecticut capital is the obvious reading and no source gives it. ⚠ documents/lah-1888-10-11's “Wilson St., in S. part of city, changed to Hartford St.” is an EARLIER AND DIFFERENT street, and no source connects them.",
    possiblySameAs: null, aliases: []
  },

  "willow-golden": {
    spellings: [{ forms: ["Willow Street"], disambiguation: "Truman Tract, later Golden Avenue" }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "partial",
    disputed: false,
    note: "Lettered on the Plan of the Truman Tract of Jan. 1884 (documents/mr005-405), on what is now Golden Avenue. Nothing found says why the tree was chosen here.",
    internalNote: "Researched and moved from names-new.js 2026-09-17. ⚠⚠ NOT `willow`, which is the Goodwin Tract's Willow Street of Oct. 1886, two and a half kilometres south-east by the river and still Willow Street today — and that one IS gradeable, because it belongs to a tree set (Palm, Spruce, Tulip, Willow). THIS one stands alone on its sheet with no tree beside it, so the same word earns a different grade, which is the clearest illustration in the file of what `pattern` is actually doing. An authored `disambiguation` is carried because both render as “Willow Street”. ✔ THE REGISTRY SEPARATES THEM CLEANLY: the surviving public Willow Street is grid 634J5 (the river side) and Golden Avenue is 634D4, which is where this one was. Kines has no Willow Street entry; Garrigues has no Willow at all, so he covers neither. ⭐ THE LEAD IS THE TRACT: Truman is unidentified, but Kines says of his own 1874 Truman Street that Benjamin Cummings Truman (1835–1916) “wasn't just the only guy named Truman in Los Angeles when this street was named” — which makes the journalist and Los Angeles Star publisher the overwhelmingly likely Truman behind an 1883–84 tract too. That is about a different street and is NOT recorded here as a finding; it is the next thing to check." +
      "★ THE TITLE BLOCK WAS READ 2026-09-17, from the PDF in documents/mr005-405/: “Plan of the TRUMAN TRACT of Los Angeles City. Surveyed 18 June 1883 by Geo. Butler Griffin C.E. Re-arranged 11th January 1884 by W. R. Blackman. Scale 1/600 Mag. Courses”, and “Recorded 12 January 1884 at request of E. BOUTON.” ⭐ E. Bouton is a findable man — Edward Bouton was a Los Angeles developer of the period — and he is the nearest thing to a Truman Tract principal this project has. ★ THE SHEET ALSO LETTERS ITS NEIGHBOURS BY NAME, which is unusual and useful: H. C. SIGLER along the north boundary, and NICHOLS, JONES and MALLARD around the edges. NICHOLS adjoining here is a third placement of that family on this ground — see `nichols-ave`, where the argument rests on Kines putting John G. Nichols in possession of the adjoining Crown Hill land. ⚠ Still nothing on Willow itself; the tract's only other street is Ninth.",
    possiblySameAs: null, aliases: []
  },

  // ---- carried over from the legacy streets-data.js, 2026-09-17 ------------
  // The old hand-authored map had namesake research for these streets and
  // the document corpus has not reached their ground: no sheet letters them,
  // so they draw grey. The entities exist so the research is not lost and so
  // the map's origin line is right the day a document lands. Former names the
  // legacy file recorded (Weller, Macy, the Ocean View / Nob Hill chain, West
  // 16th) are lineages of their own and get entities when a document attests
  // the renaming; until then each is a sentence in `note`, with its source.

  "fourth-place": {
    spellings: [{"forms": ["4th Place"]}],
    namedAfter: "A short spur off [[name:fourth-street]] in the numbered downtown grid — not a distinct namesake",
    namedAfterLink: null,
    categories: ["number", "descriptive"],
    sources: [
      { title: "Wikipedia: Arts District, Los Angeles",
        url: "https://en.wikipedia.org/wiki/Arts_District,_Los_Angeles" }
    ],
    basis: "intrinsic",
    disputed: false,
    note: "Runs between Mateo and Molino streets; home in the 1980s to the gallery and performance space Dangerous Curve, on an unsafe bend of the street.",
    internalNote: "Carried over from the legacy streets-data.js (legacy/streets-data-2026-08.js) 2026-09-17 by an instance, at Kenny's direction: the namesake research the old map carried, put in the entity shape. NOT YET ON THE MAP — no document in documents/ letters this name; it binds to its OSM ways at the next generate and draws grey until a sheet or a renaming record reaches it. Legacy `built`: the 813 E 4th Place parcel (Lot 77) is platted on the Mills and Wicks Extension of Second St. tract, M.R. 13-87/88, fronting the street labeled “Third” there — i.e. on that sheet this spur was lettered THIRD; documents/mr013-087-p1 is the encoded sheet, check whether its row for this ground carries that. Not covered by Kines.",
    possiblySameAs: null, aliases: []
  },
  "seventh-place": {
    spellings: [{"forms": ["7th Place"]}],
    namedAfter: "A short spur off [[name:seventh-street]] in the numbered downtown grid — not a distinct namesake",
    namedAfterLink: null,
    categories: ["number", "descriptive"],
    sources: [
      { title: "Wikipedia: Arts District, Los Angeles",
        url: "https://en.wikipedia.org/wiki/Arts_District,_Los_Angeles" }
    ],
    basis: "intrinsic",
    disputed: false,
    note: null,
    internalNote: "Carried over from the legacy streets-data.js (legacy/streets-data-2026-08.js) 2026-09-17 by an instance, at Kenny's direction: the namesake research the old map carried, put in the entity shape. NOT YET ON THE MAP — no document in documents/ letters this name; it binds to its OSM ways at the next generate and draws grey until a sheet or a renaming record reaches it. Not covered by Kines; no distinct history found beyond its position in the numbered grid.",
    possiblySameAs: null, aliases: []
  },
  "santee-alley": {
    spellings: [{"forms": ["Santee Alley"]}],
    namedAfter: "Named for the adjacent [[name:santee-street]], itself honoring 1880s city councilman {{Milton Santee}} (1835–1901)",
    namedAfterLink: "https://en.wikipedia.org/wiki/Milton_Santee",
    categories: ["person"],
    sources: [
      { title: "Wikipedia: Los Angeles Fashion District",
        url: "https://en.wikipedia.org/wiki/Los_Angeles_Fashion_District" },
      { title: "The Santee Alley: The Story of Santee Alley",
        url: "http://thesanteealley.blogspot.com/2013/09/the-story-of-santee-alley.html" }
    ],
    basis: "inferred",
    disputed: false,
    note: "Runs between Santee Street and Maple Avenue; grew out of Fashion District wholesalers selling overstock through their back doors on weekends. Known simply as “The Alley” as of 1982 and branded Santee Alley some time after.",
    internalNote: "Carried over from the legacy streets-data.js (legacy/streets-data-2026-08.js) 2026-09-17 by an instance, at Kenny's direction: the namesake research the old map carried, put in the entity shape. NOT YET ON THE MAP — no document in documents/ letters this name; it binds to its OSM ways at the next generate and draws grey until a sheet or a renaming record reaches it. Graded `inferred`: the namesake is Santee Street's, and the alley's own naming is a branding with no act behind it that anyone has found. `sharesWarrantWith: [\"santee-street\"]` would be the honest addition if that field is in use.",
    possiblySameAs: null, aliases: []
  },
  "judge-john-aiso-street": {
    spellings: [{"forms": ["Judge John Aiso Street"]}],
    namedAfter: "{{John Fujio Aiso}} (1909–1987), the highest-ranking Japanese American officer in the U.S. Army in World War II and the first Japanese American named to the California judiciary",
    namedAfterLink: "https://en.wikipedia.org/wiki/John_Aiso",
    categories: ["person", "official"],
    sources: [
      { title: "L.A. Street Names: Judge John Aiso Street",
        url: "https://lastreetnames.com/street/judge-john-aiso-street/" }
    ],
    basis: "attested",
    disputed: false,
    note: "Until 1997 this was the northernmost block of San Pedro Street, on the edge of Little Tokyo.",
    internalNote: "Carried over from the legacy streets-data.js (legacy/streets-data-2026-08.js) 2026-09-17 by an instance, at Kenny's direction: the namesake research the old map carried, put in the entity shape. NOT YET ON THE MAP — no document in documents/ letters this name; it binds to its OSM ways at the next generate and draws grey until a sheet or a renaming record reaches it. Legacy nameHistory: San Pedro Street [?→1997], then Judge John Aiso Street [1997→]. ★ 2026-09-18: THE INSTRUMENT IS documents/ord-171586 — Ordinance No. 171586, passed Apr. 23, 1997, approved Apr. 25, 1997 (Council File 97-0429), carrying the change row san-pedro → this, scope extent Temple to 1st, confirmed: false. The year in `note` stands.",
    possiblySameAs: null, aliases: []
  },
  "astronaut-ellison-s-onizuka-street": {
    spellings: [{"forms": ["Astronaut Ellison S Onizuka Street", "Astronaut Ellison S. Onizuka Street"]}],
    namedAfter: "{{Ellison Onizuka}} (1946–1986), the first Asian American in space, killed in the 1986 Space Shuttle Challenger disaster",
    namedAfterLink: "https://en.wikipedia.org/wiki/Ellison_Onizuka",
    categories: ["person"],
    sources: [
      { title: "L.A. Street Names: Astronaut Ellison S. Onizuka Street",
        url: "https://lastreetnames.com/street/astronaut-ellison-s-onizuka-street/" },
      { title: "LAPL: The Long and Winding Story of the Streets of Los Angeles",
        url: "https://www.lapl.org/news-stories/articles/long-and-winding-story-streets-los-angeles" }
    ],
    basis: "attested",
    disputed: false,
    note: "Weller Street until 1987, when the City Council renamed it in Onizuka's honor a year after the Challenger explosion, with a memorial plaque and shuttle model at the street's centre. The longest street name in the city.",
    internalNote: "Carried over from the legacy streets-data.js (legacy/streets-data-2026-08.js) 2026-09-17 by an instance, at Kenny's direction: the namesake research the old map carried, put in the entity shape. NOT YET ON THE MAP — no document in documents/ letters this name; it binds to its OSM ways at the next generate and draws grey until a sheet or a renaming record reaches it. Legacy nameHistory: Weller Street [?→1988], renamed 1988 (lastreetnames). ★ 2026-09-18: THE INSTRUMENT IS documents/ord-162010 — Ordinance No. 162010, passed Feb. 10, 1987, approved Feb. 12, 1987 (Council File 86-0259), which carries the change row weller-street → this, scope extent 1st to 2nd, confirmed: false. The legacy and LAPL year, 1988, was wrong; the note now says 1987. Once Kenny confirms the row, the renaming sentence in `note` can go (the generator prints it). OSM writes the name without the period after the S; both forms listed.",
    possiblySameAs: null, aliases: []
  },
  "toriumi-plaza": {
    spellings: [{"forms": ["Toriumi Plaza"]}],
    namedAfter: "Rev. Howard Toriumi (1916–1987), Union Church minister who led the fight to preserve Little Tokyo through the redevelopment of the 1960s–70s",
    namedAfterLink: null,
    categories: ["person"],
    sources: [
      { title: "Little Tokyo Historical Society: Naming Projects (Rev. Howard Toriumi, 2012)",
        url: "https://www.littletokyohs.org/naming-projects" }
    ],
    basis: "attested",
    disputed: false,
    note: "Named in 2012; sits atop a parking garage at the northwest corner of 1st and Judge John Aiso Street.",
    internalNote: "Carried over from the legacy streets-data.js (legacy/streets-data-2026-08.js) 2026-09-17 by an instance, at Kenny's direction: the namesake research the old map carried, put in the entity shape. NOT YET ON THE MAP — no document in documents/ letters this name; it binds to its OSM ways at the next generate and draws grey until a sheet or a renaming record reaches it. Legacy `built`: 2012. No link for Toriumi himself was found; the LTHS page is the naming record.",
    possiblySameAs: null, aliases: []
  },
  "olympic-boulevard": {
    spellings: [{"forms": ["Olympic Boulevard"]}],
    namedAfter: "The {{1932 Summer Olympics}}, held in Los Angeles",
    namedAfterLink: "https://en.wikipedia.org/wiki/1932_Summer_Olympics",
    categories: ["event"],
    sources: [
      { title: "L.A. Street Names: Olympic Boulevard",
        url: "https://lastreetnames.com/street/olympic-boulevard/" },
      { title: "Wikipedia: Olympic Boulevard (Los Angeles)",
        url: "https://en.wikipedia.org/wiki/Olympic_Boulevard_(Los_Angeles)" },
      { title: "L.A. Street Names: 10th Street",
        url: "https://lastreetnames.com/street/010th-street/" }
    ],
    basis: "attested",
    disputed: false,
    note: "Downtown this was 10th Street until 1935 (and, east of Central Avenue, the eastern reach of 9th, absorbed by 1945). The renaming was requested in July 1929, before the Games; that they were the tenth Olympiad apparently went unremarked at the time. The name first landed in 1929 on part of Country Club Drive and spread through 1945.",
    internalNote: "Carried over from the legacy streets-data.js (legacy/streets-data-2026-08.js) 2026-09-17 by an instance, at Kenny's direction: the namesake research the old map carried, put in the entity shape. NOT YET ON THE MAP — no document in documents/ letters this name; it binds to its OSM ways at the next generate and draws grey until a sheet or a renaming record reaches it. Legacy nameHistory, west of Central: 10th Street [?→1935] → Olympic Boulevard [1935→], renaming; east of Central: 9th Street [?→by 1945] → Olympic Boulevard [by 1945→], extension. The ground west of Central is `tenth-street`'s and east of Central `ninth-street`'s in the corpus already; the renaming change rows (tenth-street → olympic-boulevard 1935; ninth-street → olympic-boulevard by 1945, extent east of Central) wait for a document — the 1929 council action or the ordinance. ★ 2026-09-18 lead: a Sept. 8, 1999 council motion in CF 97-1566 (see documents/ord-172590) says “Presently 9th St becomes Olympic Blvd at Gladys Ave approximately midway between San Pedro St and Central Ave” — so the 9th/Olympic join in 1999 was at GLADYS, not Central. Not an instrument; it is a place to point the NavigateLA cadastral search. Legacy sources also cited M.R. 3-32/33 (1875, “Tenth”) and M.R. 59-60 (1896, “Tenth St”), which are 10th's sightings, not Olympic's.",
    possiblySameAs: null, aliases: []
  },
  "james-m-wood-boulevard": {
    spellings: [{"forms": ["James M Wood Boulevard", "James M. Wood Boulevard"]}],
    namedAfter: "James Michael Wood (1945–1996), labor leader and chair of the Community Redevelopment Agency",
    namedAfterLink: null,
    categories: ["person", "official"],
    sources: [
      { title: "L.A. Street Names: James M. Wood Boulevard",
        url: "https://lastreetnames.com/street/james-m-wood-boulevard/" }
    ],
    basis: "attested",
    disputed: false,
    note: "The stretch of 9th Street between Figueroa and Western, renamed by the City Council in 1999; the motion to honour Wood was made in 1997, the year after his death.",
    internalNote: "Carried over from the legacy streets-data.js (legacy/streets-data-2026-08.js) 2026-09-17 by an instance, at Kenny's direction: the namesake research the old map carried, put in the entity shape. NOT YET ON THE MAP — no document in documents/ letters this name; it binds to its OSM ways at the next generate and draws grey until a sheet or a renaming record reaches it. Legacy nameHistory: 9th Street [?→1997] → James M. Wood Boulevard [1997→], renaming, extent Figueroa to Western. ★ 2026-09-18: THE INSTRUMENT IS documents/ord-172590 — Ordinance No. 172590, passed May 11, 1999, approved May 14, 1999 (Council File 97-1566, opened by the Aug. 29, 1997 motion). It carries the change row ninth-street → this, scope extent Figueroa westward, confirmed: false. The legacy year 1997 was the motion's; the note now says 1999. A Sept. 1999 motion to extend the name east to San Julian was received and filed, so nothing east of Figueroa changed. No link found for Wood himself.",
    possiblySameAs: null, aliases: []
  },
  "miramar-street": {
    spellings: [{"forms": ["Miramar Street"]}],
    namedAfter: "Descriptive coinage — “Miramar” blends the Spanish mira al mar, “looks toward the sea”",
    namedAfterLink: null,
    categories: ["descriptive"],
    sources: [
      { title: "L.A. Street Names: Miramar Street / Ocean View Avenue",
        url: "https://lastreetnames.com/street/miramar-street/" }
    ],
    basis: "lexical",
    disputed: false,
    note: "The name dates from 1915, when the city unified most of Ocean View Avenue under it — Ocean View having been opened in 1886 on the Nob Hill tract, renamed Nob Hill Avenue on residents' petition in 1896, and changed back by ordinance in 1897 (the same ordinance that named a separately grown section Miramar). The original 1886 diagonal, outside this map, is still Ocean View Avenue.",
    internalNote: "Carried over from the legacy streets-data.js (legacy/streets-data-2026-08.js) 2026-09-17 by an instance, at Kenny's direction: the namesake research the old map carried, put in the entity shape. NOT YET ON THE MAP — no document in documents/ letters this name; it binds to its OSM ways at the next generate and draws grey until a sheet or a renaming record reaches it. Legacy nameHistory: Ocean View Avenue [1886→1896, extension] → Nob Hill Avenue [1896→1897, renaming] → Ocean View Avenue [1897→1915, renaming] → Miramar Street [1915→, renaming]; all from lastreetnames. The corpus has lah-1896-05-16 (“Avenues North of First St.”) and min-1893-04-10 mentioning Ocean View, with no rows. Entities `ocean-view-avenue` and `nob-hill-avenue` and their change rows wait for those. The legacy note's 3rd-Street business (M.R. 66-35's “Third St” being Miramar; Crownwood's Ord. 39,578 stretch) is now rows on mr066-035 and tr0015-166a-p1 and needs no repeating here.",
    possiblySameAs: null, aliases: []
  },
  "cesar-e-chavez-avenue": {
    spellings: [{"forms": ["Cesar E Chavez Avenue", "Cesar E. Chavez Avenue"]}],
    namedAfter: "{{Cesar Chavez}} (1927–1993), labor leader who co-founded the United Farm Workers",
    namedAfterLink: "https://en.wikipedia.org/wiki/Cesar_Chavez",
    categories: ["person"],
    sources: [
      { title: "L.A. Street Names: Cesar E. Chavez Avenue",
        url: "https://lastreetnames.com/street/cesar-e-chavez-avenue/" },
      { title: "Wikipedia: Cesar Chavez Avenue",
        url: "https://en.wikipedia.org/wiki/Cesar_Chavez_Avenue" },
      { title: "LAist: How L.A.'s Brooklyn Avenue Became Avenida Cesar Chavez",
        url: "https://laist.com/news/entertainment/brooklyn-cesar" },
      { title: "Wikipedia: Cesar Chavez sexual abuse allegations",
        url: "https://en.wikipedia.org/wiki/Cesar_Chavez_sexual_abuse_allegations" }
    ],
    basis: "attested",
    disputed: false,
    note: "Macy Street through the Plaza and Chinatown until March 31, 1994, when Macy Street, Brooklyn Avenue (in Boyle Heights) and a new Sunset Boulevard connector were united under Chavez's name on his would-be 67th birthday, at Supervisor Gloria Molina's urging. In March 2026 a New York Times investigation reported that Chavez had sexually abused several women and minors, including UFW co-founder Dolores Huerta; California and Denver subsequently renamed the associated holiday.",
    internalNote: "Carried over from the legacy streets-data.js (legacy/streets-data-2026-08.js) 2026-09-17 by an instance, at Kenny's direction: the namesake research the old map carried, put in the entity shape. NOT YET ON THE MAP — no document in documents/ letters this name; it binds to its OSM ways at the next generate and draws grey until a sheet or a renaming record reaches it. Legacy nameHistory: Macy Street [?→Mar. 31, 1994, origin — named for pioneer merchants Obed and Oscar Macy] → Cesar E. Chavez Avenue [1994→, renaming]. The corpus has lah-1908-10-27 mentioning Macy Street (rows 0). ★ 2026-09-18: THE INSTRUMENT IS documents/ord-169111 — Ordinance No. 169111, passed Oct. 22, 1993, approved Oct. 29, 1993, in force Mar. 31, 1994 by its own Sec. 4 (Council File 93-0907). It names Brooklyn Ave (Indiana to Bridge), Macy St (Bridge to New High) and Sunset Blvd (Alameda to Los Angeles St; N. Main to Figueroa). `macy-street` is minted; its row and the two Sunset rows are extent-unresolved because Macy's west end and Sunset's east end overlap on the modern alignment — see the document header. ⚠ The note's “a new Sunset Boulevard connector” is not what the ordinance says: it renames two existing stretches of Sunset. The legacy note's positional guess tying the Ord survey's Calle Corta / Short St to this street's western stub is unconfirmed and belongs in research-leads, not here.",
    possiblySameAs: null, aliases: []
  },
  "venice-boulevard": {
    spellings: [{"forms": ["Venice Boulevard"]}],
    namedAfter: "The {{Venice}} beach resort the roadway leads to, itself modeled on Venice, Italy",
    namedAfterLink: "https://en.wikipedia.org/wiki/Venice,_Los_Angeles",
    categories: ["place", "destination", "borrowed"],
    sources: [
      { title: "L.A. Street Names: Venice Boulevard",
        url: "https://lastreetnames.com/street/venice-boulevard/" },
      { title: "Los Angeles Herald, Feb. 26, 1927 (a business at Figueroa and Venice Blvd., “formerly Sixteenth street”)",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH19270226.1.9" }
    ],
    basis: "attested",
    disputed: false,
    note: "West 16th Street at this end until 1938, when the thirteen-mile Venice Boulevard rebranding championed by Culver City's founder Harry H. Culver finally reached downtown, consolidating Center Street, St. Marks Boulevard, Electric Avenue, Front Street and West 16th under one name — an idea Venice residents had floated in 1912.",
    internalNote: "Carried over from the legacy streets-data.js (legacy/streets-data-2026-08.js) 2026-09-17 by an instance, at Kenny's direction: the namesake research the old map carried, put in the entity shape. NOT YET ON THE MAP — no document in documents/ letters this name; it binds to its OSM ways at the next generate and draws grey until a sheet or a renaming record reaches it. Legacy nameHistory: West 16th Street [?→1938] → Venice Boulevard [1938→], renaming (lastreetnames). `sixteenth-street` exists in names.js for the grid; the change row sixteenth-street → venice-boulevard waits for a document — the CDNC item LAH19270226.1.9 already places a business at “Figueroa street and Venice boulevard, formerly Sixteenth street” in Feb. 1927, which is EARLIER than the legacy's 1938 and is a real newspaper: encode it as a news-report and the row has a home.",
    possiblySameAs: null, aliases: []
  },


  // ---- names assigned by ordinance and known only from the Herald ----------
  // Neither was ever platted, so far as the corpus knows: each was ASSIGNED by
  // a renaming ordinance and reported in the paper. The change rows on those
  // reports are what put them in a timeline; a sheet lettering either would be
  // confirmation (WANTED.md §5.11).

  "walters-street": {
    spellings: [{ forms: ["Walters Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [
      { title: "Los Angeles Herald, May 22, 1890, p. 2 — a map of Walters Street declared official (the name in use)",
        url: "https://cdnc.ucr.edu/?a=d&d=LAH18900522.1.2" }
    ],
    basis: "none",
    searched: "none",
    disputed: false,
    note: "The name given to High Street, north of the plaza, by an ordinance of September 1886, and still in official use in May 1890, when the city engineer's map of Walters Street was declared official. An omnibus ordinance passed that October would have made it Ord Street, but the mayor returned it unsigned; the change to Ord came by an instrument not yet found.",
    internalNote: "⚠ 2026-09-18: the change row on lah-1890-10-28 was WITHDRAWN — that ordinance was vetoed and no override or amended version is in the corpus; the entity stays for the row that remains or the instrument still to be found. Made 2026-09-18 by an instance so the two Herald items can carry their change rows: lah-1886-09-21 (High → Walters) and lah-1890-10-28 (Walters → Ord; the ordinance Mayor Hazard vetoed). Who Walters was is unresearched — a councilman of the day is the obvious first check (the 1886 council, or the petitioner). The legacy map recorded the name on Ord Street's history line from lastreetnames. USAGE BRACKET (Kenny, CDNC, 2026-09-18): 'Ord street' appears in print by 1891 and 'Walters street' persists to 1896, with 'High or Walters street' and 'Walter (Ord) street' in between - i.e. the vetoed omnibus was amended and re-passed in early 1891 and the old name lingered. The instrument to find is that passage, Nov. 1890 - spring 1891.",
    possiblySameAs: null, aliases: []
  },

  "stephenson-avenue": {
    spellings: [{ forms: ["Stephenson Avenue"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "none",
    disputed: false,
    note: "The name an omnibus ordinance of October 1890 would have given Second Street east of Alameda — the ground that is Traction Avenue today. Mayor Hazard returned that ordinance unsigned; when Stephenson Avenue actually took effect, and when Traction replaced it, is not yet documented.",
    internalNote: "⚠ 2026-09-18: the change row on lah-1890-10-28 was WITHDRAWN — that ordinance was vetoed and no override or amended version is in the corpus; the entity stays for the row that remains or the instrument still to be found. Made 2026-09-18 by an instance for the qualified change row on lah-1890-10-28 (second-street → stephenson-avenue, Alameda to the east city line). The ordinance was returned unsigned by Mayor Hazard (lah-1890-11-09, -11-11); no document in the corpus letters STEPHENSON or records Stephenson → Traction. The legacy map carried it on Traction Avenue's history line from lastreetnames. Who Stephenson was is unresearched. KINES dates Stephenson Avenue -> Traction Avenue to 1915 (WANTED.md), and the other Stephenson Avenue -> Whittier Boulevard five years later: both are ends of the 1890 'Second street, from Alameda to east city line'. So the name WAS adopted - by the amended omnibus re-passed in early 1891 that made Walters into Ord (see walters-street). Kenny found nothing more on Stephenson in CDNC, 2026-09-18.",
    possiblySameAs: null, aliases: []
  },


  // ---- minted by the change-row audit, 2026-09-18 ---------------------------
  // Each is the NEW name in a renaming the corpus documents, minted because the
  // document gives both the name and the ground it went onto. No namesake work
  // has been done; the change rows that need them are listed in
  // handbook/research-leads.md and are NOT yet written.

  "davies-2nd": {
    spellings: [{ forms: ["Davies Street"], disambiguation: "on today's 2nd Street east of Alameda" }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "none",
    disputed: false,
    note: "The name Ordinance No. 242 of July 1886 gave Guadalupe Street, from Alameda Street to Geary Street, east of Alameda on the line of today's 2nd Street.",
    internalNote: "GEARY vs GAREY, checked 2026-09-18: no Geary Street is lettered anywhere in the corpus, and lastreetnames.com/search/geary/ returns nothing (positive control: /search/garey/ finds Garey Street, DTLA, for nurseryman Thomas A. Garey). GAREY STREET is lettered on the Thomas Tract of 1875 (mr003-060-p2) running from 2nd to 3rd — i.e. crossing Guadalupe — eleven years before this ordinance. So a compositor's transposition is the likeliest reading; the residual alternative is an unrecorded Geary somewhere east of Garey. Minted 2026-09-18 by the change-row audit from documents/lah-1886-07-23 (Ordinance No. 242, sec. 1: “The name of that certain street, extending from Alameda street to Geary street and known as Guadalupe street, be and the same is hereby changed to Davies street”). The ground is `guadalupe`'s, which the Johnston and Thomas tract sheets put on modern 2nd Street east of Alameda. ⚠ “Geary street” is read as modern GAREY Street (2nd Street meets Garey at 0 m) — a spelling inference, unverified; the row guadalupe → davies-2nd is now written on that reading (2nd Street, Alameda → Garey), supported by Ord. 48's Topeka → Davies clause, which starts “from near Garey street” (lah-1889-05-10, c067); topeka-st → davies-2nd is written there too. The Oct. 1890 omnibus list has “Davies street to Second street” (documents/lah-1890-10-28), but Mayor Hazard returned that ordinance unsigned, so when Davies became Second is not documented. Who Davies was is unresearched.",
    possiblySameAs: null, aliases: []
  },

  "golden-avenue": {
    spellings: [{ forms: ["Golden Avenue"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "none",
    disputed: false,
    note: "An ordinance adopted in February 1894 changed Willow Street, between Eighth and Ninth streets, to Golden Avenue.",
    internalNote: "Minted 2026-09-18 by the change-row audit from documents/lah-1894-02-13 (“an ordinance changing the name of Willow street, between Eighth and Ninth streets, to Golden avenue. Adopted.”). The Willow is `willow-golden` (Truman Tract, mr005-405), whose row is on modern Golden Avenue — NOT `willow`, the Goodwin Tract's Willow by the river. Replaces the OSM stub of the same id. The change row willow-golden → golden-avenue is QUALIFIED and, today, unresolvable from crossings: modern Golden Avenue meets 8th Street at ~110 m and does not reach 9th Street in the OSM extract, so it would be `extent-unresolved` until someone reads the ground. Why “Golden” is unresearched.",
    possiblySameAs: null, aliases: []
  },

  "huntley-drive": {
    spellings: [{ forms: ["Huntley Drive"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "none",
    disputed: false,
    note: "In November 1919 the council ordered that part of Boylston Avenue and Sapphire Street north of Third changed to Huntley Drive.",
    internalNote: "Minted 2026-09-18 by the change-row audit from documents/lah-1919-11-27 (“the name of that part of Boyleston avenue and Sapphire street, from north of Third, changed to Huntley drive”). `boylston` is already lettered on modern Huntley Drive, which is the ground. Replaces the OSM stub of the same id. ⚠ STAGE: “the council ordered the name … changed” may report an instruction to prepare an ordinance rather than its adoption — the ordinance itself is not in the corpus, which is why the two change rows (boylston → huntley-drive, sapphire → huntley-drive) are not written. Why “Huntley” is unresearched.",
    possiblySameAs: null, aliases: []
  },

  // ---- minted from Ordinance No. 48 (lah-1889-05-10), 2026-09-18 -------------

  "sepulveda-jackson": {
    spellings: [{ forms: ["Sepulveda Street"], disambiguation: "Aliso tract, on today's Jackson Street" }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "none",
    disputed: false,
    note: "Ordinance No. 48 of May 1889 changed Weill Street, from Amelia Street to the river through the Aliso tract, to Sepulveda Street.",
    internalNote: "Minted 2026-09-18 from documents/lah-1889-05-10 (Ord. 48, c070) so the weill → sepulveda-jackson row has a `to`. The ground is `weill`'s, on modern Jackson Street east of Alameda. A petition to change Sepulveda to Jackson was filed in June 1890 and an ordinance ordered in Aug. 1891 (lah-1890-06-07, lah-1891-08-25); the vetoed Oct. 1890 list also had it. Which Sepulveda is meant is unresearched.",
    possiblySameAs: null, aliases: []
  },

  "rockwood-street": {
    spellings: [{ forms: ["Rockwood Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "none",
    disputed: false,
    note: "Ordinance No. 48 of May 1889 gave the name to Temperance Street and Home Street, from Union Avenue through Belmont Avenue to Lake Shore Avenue.",
    internalNote: "Minted 2026-09-18 from documents/lah-1889-05-10 (Ord. 48, c080) for the home-street → rockwood-street row; `home-street` is lettered on modern Rockwood Street (mr006-138). Replaces the OSM stub. Temperance Street has no entity. Namesake unresearched.",
    possiblySameAs: null, aliases: []
  },

  "shaw-winston": {
    spellings: [{ forms: ["Shaw Street"], disambiguation: "Wall to San Pedro, now Winston Street" }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "none",
    disputed: false,
    note: "The name of the block of today's Winston Street between Wall and San Pedro, until Ordinance No. 48 of May 1889 changed it to Winston Street.",
    internalNote: "Minted 2026-09-18 from documents/lah-1889-05-10 (Ord. 48, c081: “Shaw street, extending from Wall street to San Pedro, between Fourth and Fifth streets”). Lettered on no sheet in the corpus; the extent row is its only attestation. NOT the Shaw Street of the southwest (c181, Montague & Shaw tracts), nor the Shaw → Twenty-ninth of Nov. 1889.",
    possiblySameAs: null, aliases: []
  },

  "ionia-boston": {
    spellings: [{ forms: ["Ionia Street"], disambiguation: "Angeleño Heights, now Boston Street" }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "none",
    disputed: false,
    note: "The name Ordinance No. 48 of May 1889 gave Cummings Avenue in Angeleño Heights, north of and parallel to Temple Street.",
    internalNote: "Minted 2026-09-18 from documents/lah-1889-05-10 (Ord. 48, c109) for the cummings-ave → ionia-boston row. `cummings-ave`'s note says Hall and Stilson had already renamed it Ionia in 1886, for the Hall family's hometown in Michigan; this is the council making it law, and it settles the Oct. 1888 committee's “Modoc”, which was not enacted. The street is Boston Street today — how and when is undocumented here.",
    possiblySameAs: null, aliases: []
  },

  "duplex-cecelia": {
    spellings: [{ forms: ["Duplex Street"], disambiguation: "Botiller tract, now Cecelia Street" }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "none",
    disputed: false,
    note: "The name Ordinance No. 48 of May 1889 gave Ida Street in the Botiller tract, between Eighth and Ninth streets — the street that is Cecelia Street today.",
    internalNote: "Minted 2026-09-18 from documents/lah-1889-05-10 (Ord. 48, c142) for the ida-street → duplex-cecelia row. When Duplex gave way to Cecelia is undocumented; lah-1898-11-08 has an ordinance changing a Delgado Street to “Cecilia” street, which may or may not be this ground.",
    possiblySameAs: null, aliases: []
  },

  "toluca-street": {
    spellings: [{ forms: ["Toluca Street"] }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "none",
    disputed: false,
    note: "The name Ordinance No. 48 of May 1889 gave Virginia Street, on the east side of Second Street Park, from Diamond Street northeast to Court Street; it is still Toluca Street.",
    internalNote: "Minted 2026-09-18 from documents/lah-1889-05-10 (Ord. 48, c197) for the virginia-st-angeleno-hgts → toluca-street row. Replaces the OSM stub. One of the California-county and Spanish-place names of the 1888-89 duplicate cull; why Toluca is unresearched. ⚠ `brook-st` is also lettered on modern Toluca Street (see that entity) — another piece of this line.",
    possiblySameAs: null, aliases: []
  },

  "farragut-bixel": {
    spellings: [{ forms: ["Farragut Street"], disambiguation: "Seventh to Ingraham, now Bixel Street" }],
    namedAfter: null,
    namedAfterLink: null,
    categories: [],
    sources: [],
    basis: "none",
    searched: "none",
    disputed: false,
    note: "The name Ordinance No. 48 of May 1889 gave William Street, from Seventh Street to Ingraham Street, on the line that is Bixel Street today.",
    internalNote: "Minted 2026-09-18 from documents/lah-1889-05-10 (Ord. 48, c202) for the william → farragut-bixel row. The Oct. 1890 omnibus would have made Farragut into Bixel (lah-1890-10-28), but that ordinance was vetoed, so when Bixel arrived on this block is undocumented. The admiral is the obvious reading and nothing documents it.",
    possiblySameAs: null, aliases: []
  }

};

if (typeof module !== "undefined") module.exports = { NAME_ENTITIES };
