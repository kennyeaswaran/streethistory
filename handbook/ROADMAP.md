# Roadmap: the changes we want, sized and sequenced

Written 2026-09-10 from a list of Kenny's, checked against what the code and
the spec already do; trimmed 2026-09-21 to what is still to do. This is the
standing home for **wanted changes that are not yet specified**; MODEL-SPEC.md
§13 is the index into it. When an item is designed properly, its design moves
into the spec (or MAP-TOOL-SPEC.md) and the entry here shrinks to a pointer.
When an item ships, delete it — git keeps the old text. **Section numbers are
stable** (code comments and other handbook files cite them), so an emptied
section keeps its heading and a one-line pointer.

Each item carries a size:

- **quick** — an afternoon, no model change, no decision needed from Kenny.
- **medium** — a generator or tool feature, mostly already specified.
- **project** — needs a design decision first, then a migration or a sweep.
- **someday** — worth wanting, not worth starting until something else lands.

Suggested order is at the end (§10).

---

## 1. Fewer segments on the map, with nothing lost — *project, in three steps*

### What the map does, measured 2026-09-07 (112 streets); re-measure

That build had 112 streets with entries and 483 segments — Main Street 17
pieces, 2nd Street 18, Los Angeles Street 18. The corpus has grown since (272
streets at the 2026-09-19 switchover; CLAUDE.md, "State"). The table below is
the 2026-09-07 hand count; `generated/report.md` now prints the same breakdown
every build ("Segmentation"). Its first run (2026-09-22: 941 segments, 669
boundaries) found 224 coverage edges, 111 name changes, 262 date differences,
56 planned/built/absent differences, 8 other and 8 pavement gaps. The report
tests coverage before names, so those numbers do not compare row for row with
the table below. The proportions are still the argument.
Classifying all 371 adjacent-segment boundaries by what differs across them:

| what differs across the boundary | boundaries |
|---|---|
| a different name lineage on each side (the only kind a reader cares about) | 23 |
| same lineage; a document letters the name on one side and **nothing** speaks about the other (OSM-only) | 176 |
| same names and same name dates; only `planned` / `built` / `absentAsOf` differ | 105 |
| same names; the same names carry different dates ("1849" one side, "by 1873" the other) | 40 |
| nothing differs but geometry (2nd Street ×2, Bixel) — pavement gaps | 3 |
| other (different entity bound to the roadway, etc.) | 24 |

So **about one boundary in sixteen marks a change of name**; the rest mark
where one document's coverage ends. Every one of those is real information —
"this sheet stops here" — but it is information about the *evidence*, and the
map is presenting it as if it were information about the *street*. That is the
thing to fix, and it says what "without losing information" has to mean: the
evidence extents must survive somewhere the reader can reach; they need not be
the unit the reader clicks.

The merge key is in `tools/generate.js` (`entryKey`): timeline signature (entity,
form, start, start-kind, end, end-kind, `how`) + `planned` text + `built` text
+ `attested`. Everything above follows from that key.

### Step A — separate the display unit from the evidence unit — *medium*

Keep the fine-grained intervals the generator already computes, but emit them
as **stretches inside a coarser segment** rather than as segments. The coarse
merge key is the name lineage only: the sequence of entities and forms and
`how`. Dates, `planned`, `built`, `absentAsOf`, `attested`, `knownFraction`
and sources move down a level:

```js
{ label: "Alameda to Santa Fe (Georgia St)",
  nameHistory: [ … as today, dated from the BEST evidence across the stretches … ],
  stretches: [
    { from, to, attested: true,  planned: {text:"1875", url}, knownFraction: 0.9, sources: […] },
    { from, to, attested: false, planned: "not yet researched" },
    { from, to, attested: true,  planned: {text:"by 1893", url}, knownFraction: 0.7, sources: […] }
  ] }
```

The map draws each stretch in its own colour (grey / blue ramp — so scheme 1
loses nothing and the research queue stays visible), but the click target and
the popup are the segment, and the popup prints the stretch table beneath the
name history: *"documented 1875 (Thomas Tract) west of Hewitt; nothing yet
between Hewitt and Garey; by 1893 (M.R. 53-65) east of Garey."* Nothing that a
fine segment carried goes away; what changes is that a reader clicking
anywhere on Georgia-Street-era 3rd gets one story instead of five fragments.

Where a segment's periods carry different dates in different stretches ("1849"
here, "by 1873" there), the segment-level period shows the earliest exact
date, or the earliest "by" if no exact one exists, and the stretch table shows
the rest. That is the same choice `knownFraction` already makes per segment.

This is generator + `index.html` only — no model change, no re-reading of any
sheet — and `tests/preview-test.js` can assert the colours per stretch as it
does per segment today. Do it first, because it is the one step whose result
cannot be wrong about history: it changes nothing about what is claimed, only
how it is grouped.

### Step B — the rectangle rule and the existence hull — *medium; specified*

MODEL-SPEC §6.2a is specified and unbuilt (§12). Step A groups the fragments;
§6.2a is what would actually *bridge* them — fill Georgia across the block no
sheet letters, and (the existence hull, same section) fill `planned: 1849`
across a middle stretch when both ends show 1849. It collapses most of the 176
and the 105 above into claims, each carrying its grade: attested /
swept-silent / unexamined. The bridging report §6.2a asks for is the guard
(§9 here), and with Step A in place it has a natural home — a bridged part is
just a stretch with grade 2 or 3, and the popup already prints the stretch
table.

Two things §6.2a leaves open and this item needs settled before it lands:

- `knownFraction` must count grade-3 years fractionally (MODEL-SPEC §8 already
  says so).
- **Vacation.** The hull is monotone. Fine for now; note it in the report.

### Step C — "runs off the sheet" — *project; not yet in the model*

Kenny's phrase — "bits of history that are just out of frame of many of the
maps" — names a kind of evidence the model does not have. A street drawn to the
edge of a sheet and cut by the sheet's border is testimony that it *continues*;
a street drawn ending in a lot line or a T is testimony that it *ends*. Today
both are just "the row's extent stops here", and the rectangle rule treats the
ground beyond as unexamined.

Proposal, to be argued out before it is built: an extent end may carry
`continues: true`, set by the map tool when the traced end lies on the
coverage ring rather than inside it. The generator treats it as a *weak
sighting* a short distance beyond the ring — enough to let §6.2a bridge to
the next sheet, graded separately ("off-sheet continuation"), never enough to
create a segment on its own. The open question is the "short distance": to
the next cross-street is the obvious answer and probably the right one.

### What would lose information (do not do these)

- Merging on entity alone and dropping the dates — "Main Street since 1849"
  along ground that only a 1893 map reaches is exactly the over-claim rule 3
  in CLAUDE.md exists to stop.
- Merging across a pavement gap, an `absent` row, or a `change` boundary.
- Hiding "not yet researched" stretches inside a documented street. Grey inside
  blue is the research queue; Step A keeps it visible as a stretch colour.
- Raising the snap tolerance to swallow mid-block ends. A mid-block extent is a
  pixel somebody clicked (MODEL-SPEC §5.4); rounding it to the block is a false
  claim.

---

## 2. Organising a renaming's paper trail — *project; the biggest open modelling question*

### Where it stands

186 textual documents were in `documents/` at 2026-09-10 — Herald, Examiner,
Daily News clippings and six sets of minutes — and **179 of them carried no
rows.** Seven carried change rows: the four instruments (`ord-1613`,
`ord-1874-02-26`, `ord-1887-08-22`, `ord-4093`) and three Herald reports
standing in for instruments not yet found. Everything that connects a clipping
to the change it reports about lives in **comments at the top of the file** —
see `documents/lae-1924-04-12` for the five-document, sixteen-year Orange →
Wilshire arc, written out by hand, with the model knowing nothing of it.
Meanwhile the minutes worklist (then MINUTES-TO-CHECK.md; its meetings are now
WANTED.md §4) invented a stage vocabulary on the fly
(§1 asked, §2 ordered drafted, §3 adopted, §3+ approved, ✔TEXT), and the
change-rows design (MODEL-SPEC §5.8) found that two of its six statement forms are not change rows at
all. All the pieces of a design exist; none is in the model.

### The object that is missing: a *proceeding*

A renaming is not a document. It is a **proceeding** — a petition, a referral,
a committee report, a draft, an adoption, sometimes a veto and a reconsideration,
an approval, a publication, occasionally a repeal — and any number of documents
report on any number of its steps, some of them proposing things that did not
happen. The map wants exactly one thing out of all that: the change rows that
took effect, dated to when they took effect, citing everything that shows it.

Proposed shape (authored, one file per proceeding, `proceedings/<id>.js`,
discovered by folder like documents):

```js
module.exports = {
  id: "orange-to-wilshire-1924",
  title: "Orange Street (Alvarado–Figueroa) becomes Wilshire Boulevard, 1924",
  outcome: "enacted",              // enacted | repealed | failed | unknown
  instrument: null,                // doc id of the ordinance when in hand
  instrumentWanted: "council minutes c. 1924-04-01 should carry the number",
  steps: [                         // in date order; each cites one document
    { doc: "lae-1924-04-04", stage: "adopted",  says: ["expected"],
      date: { about: "1924-04-01" } },
    { doc: "lae-1924-04-07", stage: "deferred", says: ["viaduct"] },
    { doc: "lae-1924-04-12", stage: "approved", says: ["signed"],
      date: { on: "1924-04-11" } }
  ],
  precededBy: "orange-to-wilshire-1908",   // the 1908 attempt, outcome: repealed
  rows: [                          // the change rows that TOOK EFFECT — the
    { kind: "change", from: "orange-st", to: "wilshire", scope: "extent",
      street: "Wilshire Boulevard", fromCross: "Alvarado Street", toCross: "Figueroa Street",
      says: [{ doc: "lae-1924-04-12", excerpt: "signed" }],
      confirmed: false }
  ]
};
```

Decisions this forces, with a recommendation for each:

- **Where the change rows live.** On the instrument document when the
  instrument is in hand (as now); on the proceeding when it is not. Never on a
  news report. `tools/check-model.js` should warn on a `change` row in a
  `news-report` document (today `news-report` is one of its
  `TRANSITION_TYPES`, so it is allowed) — the three that exist are the
  migration list. The generator reads rows from both places; the proceeding's
  rows carry `says` that cross documents, which answers the cross-document
  excerpt-citation question below.
- **Effective date.** Approval (or publication where the law required it),
  not adoption, not the report's date. The proceeding computes it from its
  steps; a row inherits it. That is what the worklist's "§3+ approved" stage was
  reaching for.
- **Proposals that differ from the outcome.** A step may carry `proposes:`
  (the names that report floated — Alpine was first to be Eighth). They
  never reach the map's timeline. They do reach the popup narrative (§4
  below) and the names tool, where a proposed-never-enacted name is a
  legitimate sighting of a *proposal*, not of a name.
- **Stage vocabulary** — closed list, checked: `petition`, `referral`,
  `committee-report`, `draft`, `adopted`, `vetoed`, `reconsidered`,
  `approved`, `published`, `repealed`, `report` (a paper simply reporting the
  state of things). The old worklist's asked / ordered drafted / adopted / approved
  stages map onto it directly.
- **`attests`.** A proceeding whose rows are qualified attests `built-by` at
  the effective date on that stretch; unqualified rows attest nothing about
  ground, as now.

### Open questions carried from the change-rows design

Moved here from `change-rows-amendment.md` (§§5, 9, 12) when it was folded into
MODEL-SPEC; none is settled.

- **`basis` for a resolved extent.** A qualified change's resolved extent is a
  researched row carrying a `basis`, but the row vocabulary is lot-level /
  label / alignment / position, and "a human read an ordinance against a map"
  is none of them.
- **`attests: "built-by"` on `ord-4093`.** Defensible — you do not rename a
  street that is not there — but an existence claim with no extent. Under the
  change-row rules it is right for qualified/resolved rows and inert for the
  others, so it can probably stay; make it a conscious decision, not drift.
- **`completeness: "exhaustive-in-scope"` as negative evidence.** If an
  ordinance really lists everything in scope, a name it does not mention did
  not change that day. Potentially strong; do not design it out (MODEL-SPEC
  §6.2a's open questions say the same for the rectangle rule).
- **`annotation` rows still count toward `attested`.** MODEL-SPEC §6.2a's
  table says they should only if the row asserts existence, which nothing
  encodes. Flagged so it is not forgotten.
- **An excerpt that quotes another document.** The committee report is quoted
  inside the council minutes, and `ord-4093`'s two real excerpts are really the
  minutes quoting the committee. Whether such an excerpt wants its own
  citation — a proceeding's cross-document `says` is one answer.
- **A clipping for every textual document?** Piloted on `lah-1874-02-27`, whose
  `scan` is a 20 KB crop from CDNC's page-image cropper, committed because a
  crop behind a bot-verification wall cannot be re-derived. It costs a manual
  crop per document; it buys an excerpt checkable without leaving the repo.

### The 1908 Orange → Wilshire pair is held back

From the 2026-09-18 change-rows audit: with the 1908 change, its December
repeal and the 1924 change all written, Wilshire Boulevard's timeline came out
as *Wilshire July 1908 → Dec. 1908 | Orange Dec. 1908 → July 1908* and the 1878
Orange lettering disappeared; the revival check did not fire. **The generator
cannot hold A → B → A → B on one stretch.** The 1924 row is written (Orange by
1878 → Wilshire Apr. 1924, correct); `lah-1908-07-14` and `lah-1908-12-05` are
ready but not written.

**The wall is gone (2026-11-17).** The timeline is now a walk through dated
evidence (MODEL-SPEC §6.2) and holds any number of periods for one name. A
what-if build with the two 1908 rows added gives Orange → Wilshire (July
1908) → Orange (Dec. 1908) → Wilshire (Apr. 1924) and keeps the 1878
lettering; `tests/test-timeline.js` has the case. What is left is the
decision this section is about: which document, or which proceeding, carries
the rows.

### What can happen without the tool

All of it, in fact — the file above is hand-writable today, and the two pilots
should be written by hand before any tool exists so the tool is built to a
shape that has survived contact with real material:

1. **Orange → Wilshire** (five documents, two instruments, one repeal): the
   best-documented arc in the corpus, and the one the file comments already
   narrate.
2. **Ordinance No. 48 (N.S.), 1889** — 212 changes, a veto, a reconsideration,
   a rewrite before enrolment: the stress test. Its full text is in hand
   (`documents/lah-1889-05-10`).

Then migrate the 1897 arc onto `ord-4093`, which is already half there, and
Buena Vista and the Miramar chain (accepted at the switchover as proceedings
work rather than quick rows; research-leads.md, "Settled and open at the
switchover").

### The tool

§9 asks for a review tool for textual documents: excerpt beside clip, `says`
made navigable, `scope` made visible. A proceeding is the right *list item* for
that tool rather than a document: open one, see every step's clip and excerpt
in date order down one column, and the resulting rows in the other, and write
the rows while looking at all of the evidence at once. Same surgical file
editing as `utilities/names-tool.html`, no canvas. Build it after the two
hand-written pilots, not before. It is also the **confirmation tool for the
held-back audit rows** (60 rows in 17 textual documents at 2026-12-03, 37 of
them Ordinance 48; `tools/check-model.js --all` and `generated/report.md`
list them by document, with the clip to open).

**Decided 2026-12-03 (Kenny): textual rows stay unconfirmed until this tool
exists.** Three were confirmed by hand that night, on `lah-1889-11-06`, each
line read off the clip, and the file says who read what; that is the pattern
if another is ever needed sooner.

**What confirming a textual row checks**, which is what the tool has to put
in front of the reviewer. Which checks apply depends on the row's `scope`:

1. *The text.* The clip says what the excerpt quotes. Needs the clip beside
   the excerpt, with the row's `says` highlighted in it.
2. *The row.* The row claims what the excerpt says: the two names, the
   direction, the date, and whether a stretch is stated. Also the stage: read
   and laid over, recommended, adopted, approved. `lah-1889-11-06` is a list
   laid over whose adoption is a second document (`lah-1889-11-13`), and
   `lah-1896-06-16` closes "Adopted." under a heading that says
   "recommended".
3. *The ground.* The names are the right lineages (the corpus has a Shaw, a
   Grace, a Keller and two Rubys that are not the streets the 1889 list
   means), and for an `extent` row the modern cross streets match the
   historic ones in the wording. Needs the sheets that letter the old name,
   one click away.

`whole-name`: 1, 2 and the identity half of 3; the ground is derived.
`extent`: all three. `extent-unresolved`: 1 and 2 only, since it draws
nothing.

### The first version of the tool, and the room it leaves (built 2026-12-03)

Kenny's decision: build a small tool now, ahead of the pilots, because the
held-back rows are waiting on it and a read-and-confirm page does not depend
on the proceedings design. It is `utilities/documents-tool.html`, opened by
`utilities/start-documents-tool.command`; the file surgery is
`data/doc-text.js`, and the tests are `tests/test-documents-tool.js` (a
deploy gate) and `tests/documents-browser-test.js`. It also shows every
image in a document's folder as a tab, which the plan had left for later,
because an ordinance on two pages could not be confirmed without it.

**In the first version:** every textual document, listed with how many of
its rows are waiting (at first only those with a row waiting; all of them,
with a filter and a Find box, since later the same day); for one document, the clip beside its
excerpts and the rows that cite each; for each row, what it claims in plain
words, which of the three checks below apply, and for an `extent` row the
historic wording beside the modern cross streets; a Confirm button per row
that writes the document file surgically, as the names tool writes
`names.js`, changing that row and recording the date.

**Added the same day, at Kenny's request: a map in each row.** "Show on the
map" draws the row's own stretch on the modern streets, and under it every
stretch of the generated map whose history already includes the row's names
(old name and new name in different colours, vanished traces dotted), with
the same said in a sentence each. For a change on part of a street the map
has a form: a modern street, typed or clicked, and its two ends chosen from
the streets that cross it. Writing it sets `scope`, `street`, `fromCross` and
`toCross` in that row (`setStretch()` in `data/doc-text.js`, same proof as a
confirmation) and puts the row back to `confirmed: false`; clearing it makes
the row `extent-unresolved` again. `data/street-ground.js` is the geometry,
and must agree with the generator and the checker (its header says on what).
Three more filters above the list are about rows and not documents: **No
stretch** (changes left `extent-unresolved` with nothing chosen: 18 rows on
11 documents that day), **Unknown end** (a stretch begun, with an end marked
as not known) and **Open end** (an `extent` whose stretch runs to the modern
street's own end on one side or both: 3 rows, none of them both). Under
any of them, the list shows the documents with such a row and the right-hand
column only those rows; `stretchFlag()` in `data/doc-text.js` is the rule.
An open end is often what the document says, and is also the shape of the
Boylston mistake (MODEL-SPEC §5.6), which is why it can be listed.
An end of a stretch need not be a cross street. It can be **a point on the
street**, clicked on the map and moved onto the street (for an end the
document states that is no modern crossing), or **not known yet**, which
records the street and the other end and leaves the row drawing nothing
(MODEL-SPEC §5.4 and §5.6 have both shapes and why the generator is
untouched). Such a row is flagged "an end not known" and stays under the No
stretch filter until it is finished.
Under the form is one more button, for a row that read the document's scope
wrong: it makes a change of the whole name into a change on a stretch (to be
chosen next), or a change on a stretch into a change of the whole name
(`setWholeName()` in `data/doc-text.js`; MODEL-SPEC §5.6).
**Excerpts (2026-12-04).** The list of a document's excerpts says which
rows cite each. One that no row cites can have a row made from it: a
renaming, with the old name and the new name picked from the corpus's name
entities, the whole name or a stretch to be chosen, and optionally the words
of the excerpt that say it (`addRow()`); a street with no name entity cannot
be pointed at, and the form says to add it in the names tool or mark the
excerpt. Or it can be marked `noRow`, with a reason (MODEL-SPEC §5.7,
`setExcerptMark()`). The **No row yet** filter finds the documents with an
excerpt still to be dealt with (758 excerpts that day, 176 of them Ordinance
48's) and puts those excerpts first. One reason is not final: `not-in-corpus`
(the streets are off the map, or have no name entity yet), and **Not in
corpus** lists those, to come back to as coverage grows; it is the WANTED
list the "lines with no row" idea below was after. A row still waiting to be confirmed can
be removed (`removeRow()`), which is also how a wrong proposal is rejected;
a confirmed row has its confirmation taken back first. The new row can also
be one that **puts a name on a street** (a `state` row: the excerpt dedicates,
opens or names it, or shows it in use): the form asks for the name, the name
as the excerpt writes it, and what it attests, and the street and its two
ends are then chosen on the map in the row's card, as for a renaming.
Until they are, the row has no street and cannot be confirmed (MODEL-SPEC
§5.5). The map's form now changes the stretch of any such row, the two that
were already in the corpus included.
**Find narrows the rows too.** Words in the Find box choose the documents,
and inside the open one only the rows that have them (in a name, a street, the
wording, or an excerpt the row cites and its neighbours do not all cite), and
only the excerpts that have them; if no row has them and an excerpt does, the
excerpts come first.

**The other streets a row's words name.** "…Logan avenue, extending from Ward
to Seventh streets…" names the two ends, and the corpus often knows a street
of each name. `namesIn()` in `data/doc-text.js` finds the names the corpus
has (every spelling of every name entity) in the words the row is read from,
counting a name only where it is used as a street's name: with its kind after
it, in a list that ends in one, or whole if it has no kind. The map draws the
streets that ever carried each, in green, boldly where the generated map
knows the name held in the document's year (`heldIn()` in
`data/street-ground.js`); the excerpt underlines each name in the colour it
has on the map, and a line under it says where each is today. It is a reading
aid: nothing is written from it, and a name the corpus does not have is not
found. What it does not do is read "the west city line" or "the Sisters'
Hospital", which is what a point end is for.
Inside the map's box the order is fixed by what a reviewer reads while
choosing: the map, then the document's own words for this row (the excerpts
it cites, its wording marked, leaving out an excerpt every row cites), then
the form, and last and small the key to the colours and where the names are.
What this does not do: it shows where the names already are on the map as
last generated, not what the generator would derive from the row, which is
the last line of the table below. And it only edits a stretch; the old and
new name of a row, its wording and its excerpts are still edited by hand.

**Wanted later, and the layout leaves room for each** so that adding one
is filling a space and not a redesign. None of these is built; each is an
element with class `later` in the page, hidden until "Show planned" is
ticked, and `tests/documents-browser-test.js` asserts every one is there.

| Later feature | Where it goes | What it needs |
|---|---|---|
| **Proceedings**: several documents linked as one renaming (petition, adoption, approval, repeal), and a document moved out of a group it was wrongly put in | the list on the left is a TREE from the start, proceeding above document, every document alone in its own group for now; a bar above the list for actions on a selection; a strip across the top of the main area for the steps in date order | multi-select in the list, link and split, the `proceedings/<id>.js` shape above; the hard part is the model, and the pilots still come first |
| **Stage and effective date** of each document (laid over, recommended, adopted, approved, published) | a header strip above the clip, showing today only the document's date, type and link | the closed stage list above; `lah-1889-11-06` and `lah-1896-06-16` are the cases that need it |
| **The sheets behind each name** in a row: which sheets letter it, with a way to open them (where it is on the map is built, above) | a line inside each row card, under the map | the corpus scan the names tool already does |
| **Editing**: a new excerpt, a new or changed row (the stretch of an `extent` row is built, above) | the row cards and excerpt blocks are forms shown read-only; an "add" button at the end of each list, disabled | `setStretch()` is the pattern for writing more than one field of a row |
| **Lines with no row**: each item of a long list (41 names on the 1889 list, 7 rows) marked as has a row / old name not in the corpus / off the map (built for a whole excerpt, above: `noRow`; not for the items inside one) | under each excerpt, between its text and its rows | splitting an excerpt into items; it is what would have caught Adele and Montgomery, and it turns into a WANTED list |
| **A reviewer's note** on a row, exported for the next AI pass (the same gap as the map tool's, §9; removing an unconfirmed row is built, above) | beside Confirm in each row card; an export button in the bar above the list | a note field on the row |
| **A transcription beside the images** (the tabs for several images are built) | another tab above the image | reading the `.md` in the document's folder |
| **Which names cite each document** (the list of all textual documents is built: All / With rows / Waiting above the list, and a Find box over titles, excerpts and the names in rows) | "cited by" in the header strip | the reverse of a name's `sources` |
| **What confirming would change on the map**: the timeline before and after | a panel along the bottom of the right-hand column | the generator's timeline run in the page on one street; the heaviest item here |

---

## 3. Historic maps on the public site — *someday; a cheap first step exists*

The alignments Kenny has made (MODEL-SPEC §4.6: two-point similarity or
least-squares affine, stored on each document) are enough to draw a sheet on
the modern base. What stands between that and the site:

- **Leaflet draws only axis-aligned image overlays.** So either pre-warp each
  render at build time into a north-up Web-Mercator PNG plus bounds (a
  `generate`-side script; the affine is already there), or use a rotated-overlay
  plugin, which handles similarity fits and not general affines. Pre-warping is
  the safer route and lets the build also **mask the image to its coverage
  polygon**, so what the reader sees is exactly the ground the document
  testifies about — a much better thing to show than the whole sheet with its
  margins and title block.
- **The scans are not committed.** `.gitignore` already anticipates this: a
  viewer-facing derivative is to be named `<id>-web.jpg` and excepted. The
  100 dpi renders were none over 3 MB at 2026-09-10; web-sized and masked they
  would be a few hundred KB each. Repo size is a Kenny decision.
- **Rights.** County recorder scans and LOC Sanborn sheets are public records /
  public domain; the Huntington items (`11824`, `12017`, `12685`) need their
  terms checked before publication.
- **UI.** A layer picker listing documents by date, an opacity slider, and
  "show this sheet" from a segment's source line. Fit to the sheet on select.

**The cheap first step, worth doing regardless:** have the generator emit
`generated/documents.js` — every document's id, title, date, url and its
coverage ring in world coordinates — and draw the rings as an optional layer
on `index.html`. No imagery, no rights question, and it makes visible the
distinction the whole model rests on: ground somebody has looked at versus
ground nobody has. It is also the precondition for §5a's year slider and for
the imagery when it comes.

## 4. Historic text on the map — *medium, once §2 exists*

Given proceedings, a segment whose timeline contains a `change` can open a
"how it happened" disclosure in the popup: the steps in date order, one
excerpt each, each linking to its CDNC / minutes page, with the
never-enacted proposals shown struck through. On the map this is the popup;
off it, the same data renders a per-proceeding page, which is probably how
most readers would actually want to read Ordinance 48. Nothing to do here
until §2 has a shape.

---

## 5. Display modes — *one medium; the quick one is built*

### 5a. The grid as of year Y — *medium*

A year slider. At Y, every modern segment is one of three things — **known
present** (existence hull reaches it by Y), **known absent** (an `absent` row
dated ≥ Y covers it, or its first planning act is after Y), **unknown** — and
each is drawn differently: full, hidden, dim. Vanished streets (MODEL-SPEC
§5.3) appear when Y falls in their attested window. Labels and colour show the
name in force at Y, which the timeline already answers.

What the generator must add: per stretch, `exists: { from: year, kind:
"exact"|"by"|"after", absentUntil: year|null }`; per vanished trace, its
sighting dates (it carries one `doc` today). What the map adds: the slider,
and a third drawing state, and `y=` in the permalink hash (`updateHash` in
`index.html`). The subtle rule is Kenny's own — "attested near
then, but not lines that were absent then": a vanished line has sightings, not
an interval, so show it from its earliest to its latest sighting, widened by a
visible tolerance (say ±5 years), and never across an `absent` row on its
ground. Make the tolerance a labelled control rather than a constant.

This wants §1 Step A first (stretches are the unit that carries existence
dates) and reads naturally off §3's `documents.js`.

### 5b. Colour by age of oldest attestation — *built 2026-09-22*

The "Colour by" menu on `index.html`, schemes 3 and 4; MODEL-SPEC §8 has
what the generator emits and how the map draws it. Still to come: the *gap*
between the two as a "how well pinned" scheme (MODEL-SPEC §12).

---

## 6. Search: "eleventh" must find "11th" — *built 2026-09-22*

`index.html`'s search box is its own list now, not a `<datalist>`, matched on
canonical tokens folded with the generator's tables (`SEARCH_CANON` in
`generated/search-index.js`). The tables cover 1–99 in both directions.
`tests/preview-test.js` has the cases.

---

## 7. Categories — *built 2026-09-15; a few loose ends*

**Built:** the checked vocabulary, the tree, the `object` branch, the `nature`
split, descendant matching, derived `unknown` / `unresearched` / `renamed` /
`disputed`, and the `basis` node on the map. The vocabulary and the reasoning
behind each node are in the header and node comments of `CATEGORIES` in
`data/site-config.js`; `basis`, `searched` and the flags are MODEL-SPEC §3.1;
the current-and-former counts are MODEL-SPEC §6.0a. Code comments that say
"ROADMAP §7" mean this section and those places.

### Rationale recorded nowhere else

- **Tree versus plant: what the namer would have pointed at.** `tree` is a
  sibling of `plant`, not a synonym for it, and the boundary is genuinely
  fuzzy — myrtle is a shrub, mesquite a shrub or a small tree, and a tulip is a
  flower on a bulb but a tulip *tree* is not. As graded 2026-09-15:
  `alameda-st` (álamo, the cottonwood), `poplar-st`, `olive`, `spruce`,
  `willow`, `mesquit`, `maple-dtla`, `palm-st-arts-district` → **tree**;
  `flower`, `tulip`, `myrtle` → **plant**; `chapules`, `hornet`, `bull` →
  **animal**; `crown-hill-ave`, `hill-street-downtown` → **landform**.
- **`descriptive` is the residual of a group, not a peer.** `number` (position
  in a grid), `destination` (where it goes) and `descriptive` (role or position
  otherwise) all say *the name describes the street*; `descriptive` is what is
  left when the other two do not apply. At 2026-09-15 all 8 members described
  the roadway itself: Main, Central, Short, Commercial, College, Court House,
  Alameda, Traction.
- **The `descriptive` category and the `lexical` basis point opposite ways.**
  Of those 8, three grade `intrinsic` and four `attested`: a name that
  describes the street can be checked against the street, so the category
  predicts a *strong* basis. `lexical` means the word's meaning is all we have
  — the opposite. (The basis value was renamed to `lexical` so the category
  could keep its name.)
- **`history` is retired.** A historical people goes under `person` as
  `people`; an event goes under `abstract`. Olympic Boulevard's legacy entry is
  the only `event` there is; if a second turns up and the grouping reads wrong,
  revisit.

### Still open

- **Empty nodes.** A religious figure or saint was in the original sketch and
  has no node; `mayor`, `event` and `system` have no member in the generated
  model, some legitimately (the freeways are legacy-only ground).
- **`witmer-street` is tagged `landowner` on a judgment call.** The sheet reads
  "Witmer's Subdivision", which makes Henry Clayton Witmer the subdivider, but
  the `namedAfter` says the land was his *family's*. Either tag is arguable.

---

## 8. Widening coverage: a new neighbourhood, and the big sheets — *process; Kenny-heavy*

`handbook/ADDING-A-NEIGHBORHOOD.md` has the steps and `SERIAL-SOURCES.md` the
sources. What neither says yet, because nobody has done it:

- **A large sheet may not take one affine.** A directory map or a Sanborn key
  sheet covers miles; paper stretch and a scan stitched from tiles mean a
  single least-squares fit will have residuals that put a street a block off at
  the far corner. The map tool assumes one image, one alignment. Two ways out:
  cut the scan into tiles and make each a document (the `copies` mechanism,
  MODEL-SPEC §4.4a, already lets several documents share one url), or store
  several alignments per document with the tool choosing by nearest control
  points. Tiling is the one that needs no tool change; try it first on one
  sheet.
- **A sheet touching forty streets** is what the model was built for, so the
  data side is fine; the *review* is the bottleneck. Before a Sanborn sweep,
  the map tool's review mode should be exercised on a 20-street tract sheet to
  see what forty feels like.
- **Sanborn downloads are Kenny's click** (LOC's IIIF refuses automation);
  1888 and 1894 are the clean anchors, 1906 volumes are palimpsests
  (SERIAL-SOURCES).
- **Choosing the neighbourhood** comes before any of that, and is the only
  decision here: the candidates that share the most documents with downtown
  (so the existing corpus already speaks about them) are the cheap ones.
  Bunker Hill / Westlake to the west and Boyle Heights to the east are the
  obvious pair; `tools/coverage-report.js` can say which existing sheets already
  reach into each.

---

## 9. Things not on Kenny's list that fit alongside it

- **`documents.js` and the coverage layer** (§3's first step) as its own
  item — it serves §1's grades, §3, §5a, and the "what has been looked at"
  question, and it costs an afternoon.
- **The bridging report** MODEL-SPEC §6.2a asks for, before the rule lands.
- **Two gaps in the map tool** (MAP-TOOL-SPEC §4). *Export notes for the next
  AI pass* — the unconfirmed and rejected rows with the human's comments,
  formatted as a prompt for another round, which is what makes the AI pass and
  review alternate rather than being one-shot — is specified and not built.
  And a row's `basis` is still file-only: review mode cannot set it.
- **Rows that end in `null` at the edge of a sheet** — *medium: the map tool,
  then a conversion* (found 2026-12-02). When a stretch answered in review
  runs to the end of the street's run inside the coverage, the tool writes
  `null` for that end (`endAt` returns `null` for `atRunEnd`), and its own
  label for it is "the street's end in coverage". MODEL-SPEC §5.4, `TASK.md`
  and `tools/check-model.js` all read `null` as the MODERN STREET's own end.
  The generator clips every row to the coverage (`coverageScalarHull`), so
  the map is right: all 43 such rows were checked that day and none claims
  pavement outside its sheet. Two things would make one wrong. A coverage
  polygon redrawn larger on a reviewed sheet stretches these rows to the new
  edge, no unanswered stretch appears, and the sheet stays swept. And a
  street that leaves the coverage and comes back in would be claimed across
  the part outside (none does today).
  **To do:** have the tool write the point where the run meets the coverage
  ring when the street continues beyond it, and keep `null` for a street that
  really ends inside. Convert the existing rows the same way: 51 review-added
  rows had a null end, 43 of them on streets that leave the coverage
  (`node tools/check-model.js --all` lists them under their queue). A larger
  polygon then leaves ordinary unanswered stretches, which the sweep gate
  already lists and refuses, and that is the notice. When it is done the
  queue in `check-model.js` goes back to being a warning. Mind the tolerance:
  a point rounded to a pixel must not leave a sliver for the sweep list to
  show. Needs a fixture street that crosses the coverage ring, answered as a
  stretch, in `tests/browser-test.js`.
- **A stretch answered twice** — *quick to medium* (same day). On a plaza
  ring, answering a stretch added a row without closing it, so each further
  press added the same row again: mr010-008 had four identical `absent` rows
  and three identical `coverageExcept` entries for one stretch, mr001-489
  three doubled pairs. And where a row's ends are in the wrong order the tool
  does not count it, shows the stretch as unanswered, and the answer is a
  second row on the same two points (12685 Olive Court, mr006-308 Toriumi
  Plaza). The tool should refuse to add a row identical to one that exists,
  and should say that a row's ends are reversed instead of ignoring the row.
  `tools/check-model.js` now warns on exact copies, and `generated/report.md`
  lists rows of one document on the same ground.

Not proposed: anything that changes what a row can claim. Every item above is
about how claims are grouped, shown, found or connected; the evidence rules in
MODEL-SPEC §§4–5 and CLAUDE.md's broken-rules list stay as they are.

---

## 10. Suggested order

1. *(The quick fixes: all shipped 2026-09-22.)*
2. **Legacy cleanup** (§11), and the decision whether `tools/check-legacy.js`
   has done its job.
3. **The Orange → Wilshire proceeding, written by hand** (§2) — a day, and it
   settles the shape before anything is built to it. The A → B → A → B fix it
   needed for the 1908 pair is in (2026-11-17).
4. **§1 Step A**, display unit vs evidence unit — the largest single
   improvement to the map for the least risk to the claims.
5. **`documents.js` and the coverage layer** (§3, first step).
6. **The bridging report, then the rectangle rule and existence hull** (§1B).
7. **Ordinance 48 as a proceeding**; migrate `ord-4093`, Buena Vista and the
   Miramar chain. **The textual review tool moved ahead of all of this and
   was built on 2026-12-03**, in a small first version (§2, "The first
   version of the tool"); the proceedings part of it still waits for the
   pilots.
8. **The year slider** (§5a); the imagery overlay (§3) once the rights and
   repo-size questions have answers; "runs off the sheet" (§1C) once §1B has
   shown what the bridging actually produces.
9. A new neighbourhood (§8), when Kenny wants to spend the alignment time.

Outside this order: the two map-tool fixes in §9 and the smaller jobs in §12
do not depend on anything above and can be done whenever.

---

## 11. Left over from the switchover (2026-09-19)

The flip left a short list, formerly in handbook/SWITCHOVER.md (retired
2026-09-20). The research notes behind it are in research-leads.md, "Settled
and open at the switchover". The research errands it also left (the Misc
Records half of the 17b list, Olympic's 1935 ordinance, the Chavez exhibit map
in council file 93-0907) are in **WANTED.md**; the proceedings work it left is
in §2.

- **Cleanup the flip left on purpose:** the `only: "legacy"` rows in
  `data/site-config.js`, and the legacy branches of `tools/check-data.js`,
  `utilities/names-tool.html` and `tools/generate.js`'s `NAME_CATEGORY_INDEX`
  (`unknown` / `unresearched`). Also the `documents/tr0002-008b`,
  `tr0002-062a` and `tr0012-088a` folders with no `.js` yet, which
  every tool skips (`tools/check-model.js` counts them as a queue).
- **What `tools/check-data.js` is for after the flip.** The authored layers
  have `tools/check-model.js`; the generated file is the output of a
  deterministic program. What is still worth checking there is the contract
  the map relies on — labels, vocabulary, sources with URLs, bands tiling,
  timelines ending in the current name (it caught three rows on the wrong
  street before the flip). Decide, and trim it to that.

The one standing rule from the flip, to commit the regenerated
`generated/streets-data.js` and `generated/search-index.js` with every change
to `documents/` or the name files, is in PUBLISHING.md and CLAUDE.md rule 7.
The guard against the generated map having lost something the hand-made one
said is `node tools/check-legacy.js` (legacy/README.md). It is temporary: the
first time it fails on a difference that was intended, consider retiring it,
along with `legacy/` and `tools/diff-street.js`, instead of adding an accept.

---

## 12. Smaller jobs from the 2026-12 review — each can be done alone

Written 2026-12-03 so that any one of these can be picked up in a separate
session. Each says what is wrong, where, and what done looks like. The two
map-tool jobs from the same review are in §9, and the document tool is §2.

- **An About page and a way to send a correction** — *quick to medium;
  `index.html`.* The header offers only "Similar projects". Nothing tells a
  reader what the colours mean (a document speaks about this ground, or only
  the base map does), what "by 1873" claims, what "per a newspaper report"
  means, or how the dates are derived. Method belongs here and not in a popup
  (CLAUDE.md rule 8). Needs one decision from Kenny: where corrections go (an
  email address, or the repository's issues). `tests/preview-test.js` should
  open it.
- **A phone layout** — *medium; `index.html`.* There are no media queries. The
  panel is 250 px wide at the top left and covers most of a phone screen; the
  popup is a 320 px box that scrolls. Collapse the panel to a button on a
  narrow screen, and consider a drawer for a street's history, which would
  also suit §1 Step A's stretch table. `tests/preview-test.js` at a phone
  viewport.
- **Move the Overpass download out of the public page** — *quick to medium.*
  `index.html` carries four Overpass endpoints, a localStorage cache and a
  hidden "Save geometry file" button, about 180 lines. Visitors never use
  them: the deploy always ships `data/streets-geometry.js` and fails without
  it. It is NOT dead code, though. It is how the geometry file is made when
  coverage changes (ADDING-A-NEIGHBORHOOD.md step; README; PUBLISHING.md
  step 1), so it wants a home of its own, a helper page in `utilities/` or a
  script, with those three documents updated to point at it.
- **Tests that cut code out of a file by searching for text** — *medium.*
  `tests/test-review.js` slices the review model out of
  `utilities/map-tool.html` between string markers, and
  `tests/test-timeline.js` cuts `timelineFor` out of `tools/generate.js` by
  line. That is how `test-review.js` once went dead without anyone noticing
  (CLAUDE.md). `data/doc-geometry.js` is the pattern to copy: one module that
  the page loads and the test requires.
- **Public prose nobody has approved** — *a decision, then quick.*
  `tools/check-model.js` reports `namedAfter` approved on 64 of 331 entities,
  and the site prints the other 267 the same way. Either mark unapproved
  text on the site, or sort the names tool's approval list by street length
  so the most-read lines are approved first.
- **A plain page of every name** — *medium; generator only.* A site made of
  popups cannot be found by a search engine or cited. An A to Z page from the
  same data (name, what it is named for, dates, sources, a link into the
  map), written by `tools/generate.js` and staged by the deploy.
- **The repository is heavier than it needs to be** — *quick, then a
  decision.* The pack is 383 MB. About 120 MB of tracked files are 17 phone
  photographs in the parked `documents/_viole-1904/photos/`; the transcription
  made from them (`index.tsv`, `NOTES.md`) is what is worth keeping in git.
  Quick part: ignore that folder and stop tracking it (a git step, so
  Kenny's). Decision: whether to rewrite history to shrink the pack, which
  also holds an 18 MB `tmp/pdfs/…pgm`; that means a force-push.
- **CLAUDE.md is 441 lines and asks to be kept short** — *quick.* About a
  third is the "State" section, a changelog whose counts go stale. Move it to
  a handbook file and keep the map and the eight rules.
- **`.git` lives inside Dropbox** — *a decision.* The likely source of the
  lock debris CLAUDE.md describes. `git init --separate-git-dir` would keep
  the history outside Dropbox while the working tree stays in it; try it on a
  copy first and check that GitHub Desktop accepts it.
- **Unconfirmed rows still choose citations** — *a decision; left as it is
  2026-12-03.* `DOCS_ATTESTING` in `tools/generate.js` counts a row whether or
  not it is confirmed, so a held-back row can change which document a stretch
  cites as the earliest to letter its name (it never reaches the timeline).
  The popup then lists a source its history does not yet use, which
  under-claims and seemed acceptable.
- **Loose ends in the data, none urgent.** The pairs under "Rows of one
  document covering the same ground" in `generated/report.md` that are not
  two roadways (12685 Olive Court, mr006-308 Toriumi Plaza, mr053-069 2nd
  Street). `montgomery-street` in `data/names-new.js` is spelled "Montgomery
  Street." with the plat's full stop, and the map prints it so. Node 22 in
  the two workflows reaches its end in spring 2027 (PUBLISHING.md). The
  project note `claude/switchover-status.md` in claude.ai is from September
  and stale; delete it there.
