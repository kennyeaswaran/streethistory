# Spec: names, documents, and the generated segment file

**Status (2026-09-19): live.** The §10 switchover happened: `generated/streets-data.js`
is the generator's output, `index.html` (the former preview page) renders it,
and the deploy refuses a push whose committed output differs from a fresh
build. The §11 street-by-street accounting is the standing gate
`tools/check-legacy.js` against `legacy/streets-data-2026-08.js` (every legacy
entry subsumed or accepted with a reason in `legacy/accepted-differences.js`).
What was built, and how the differences were accounted: MODEL-IMPLEMENTATION.md.

**Amended 2026-08-25 (§5.2–§5.4, §4.6):** row kinds for vanished streets and
for documented silence, extents that can end mid-block, alignment stored on
the document, and pixel-space storage for anything traced on a scan. These
came out of designing the map tool (MAP-TOOL-SPEC.md) and are contract, not
UI: `tools/check-model.js` and `tools/generate.js` must honour them.

This spec is written to be handed to an implementer cold. Where a rule exists
because we already got it wrong once, that's noted — those are the parts worth
reading twice.

---

## 0. The project, for someone seeing it for the first time

**Streetymology** is a map of street-name history. You open it, click a street,
and a popup tells you what that stretch has been called over time, who or what
each name honored, and which documents prove it. Coverage so far is Downtown
Los Angeles: 107 streets, 140 entries.

Three things about it drive every decision below.

**It is keyed to real geometry.** Streets are drawn from OpenStreetMap, so a
claim always attaches to actual pavement — not to a name in a list.

**The unit of data is the *segment*, not the street.** Los Angeles streets
were assembled from pieces: 3rd Street's downtown blocks were laid out as
"Calle 3ª" in 1849, the stretch east of Alameda was "Georgia St" in 1875, and
the Crown Hill stretch was "Arnold St" in 1894. A single entry saying "3rd
Street, named for its position in the grid" would be false about most of its
length. So a street is subdivided wherever stretches have different name
lineages, and each segment carries only what is documented about *that* ground.

**Every claim carries a linked source, and unknowns stay unknown.** "not yet
researched" is a legitimate, preferred value. The project would rather show a
grey street than a confident guess. Most evidence is primary: recorded
subdivision maps, council ordinances, contemporary newspaper reports, fire
insurance atlases.

The research process is *document-first*: find a document, transcribe it once,
then apply it to every street it touches — because one 1886 tract map names six
streets at once, and re-reading it later is expensive.

Background, if useful: `CLAUDE.md` (orientation and the rules that have been
broken), `NAME-RESEARCH.md` (where evidence comes from, and what an entity may
replace), `README.md` (what the site is).

---

## 1. What this replaces, and why

Today a segment is hand-authored: its bounding cross-streets, its numeric
band, its name history, its sources. That has four costs the project keeps
paying:

1. **Segmentation is hand-maintained.** Splits are a documented five-step
   procedure; `tools/check-data.js` exists largely to police tiling, adjacency and
   ordering that a generator would get right by construction.
2. **Entries can out-claim their evidence.** The "Segment-review flags" section
   research-leads.md carried in 2026-07 (in git history) was instances of a segment asserting something
   over more ground than its documents cover.
3. **One document = many scattered edits.** A tract map touching six streets
   means six edits; a Sanborn sheet touching forty means forty, which is why
   large-map sweeps are impractical under the current model.
4. **Names are matched by string.** `normalizeName()` merges by spelling, so
   two unrelated "Georgia Street"s collide while one Figueroa moving between
   roadways looks like two different things.

The model below fixes all four by inverting the direction of authorship: we
record what documents say, and derive segments from that.

## 2. The layers

| layer | file(s) | authored by | holds |
|---|---|---|---|
| **Names** | `data/names.js` | human | one entry per name *entity*: spellings, namesake, categories |
| **Documents** | `documents/<doc-id>/<doc-id>.js` | human/instance, one file per document | what a document attests: which name covered which extent, when |
| **Generated** | `generated/streets-data.js`, `generated/*` | the generator | segments, timelines, search index, reports |

Rule of thumb for where something belongs: if it's a fact about *a name*, it's
in names; if a document *testifies* to it, it's in documents; if it can be
computed from those two, it is never authored anywhere.

## 3. Name identity

**A name entity is a naming lineage, not a string.** Two occurrences are the
same entity iff connected by a chain of propagation — origin, extension,
renaming, transfer. Consequences:

- The two Georgias are **different entities** with the same spelling: one
  honors Georgia Bell, the other (probably) the state. No edge connects them.
- Figueroa is **one entity** across three roadways: originating on the
  west-side street c. 1853–57, extended north, transferred onto former Pearl
  in 1897.
- 3rd Street is **one entity** across the downtown grid; a separate numbered
  grid elsewhere in the city would be a *different* entity that spells alike.

**Default when uncertain: separate entities.** If a map shows a name and a
nearby street carried a similar or identical spelling on an earlier map, enter
it as a new entity unless the spelling *and* the extent match. Merge later if
the evidence arrives. This asymmetry is deliberate:

- merging is cheap — fold B into A, keep B's id as an **alias** so every
  document row citing B still resolves;
- splitting a wrongly-merged entity is expensive — every row must be
  reassigned by hand;
- and the error costs differ in kind: a spurious duplicate is clutter, while
  a wrong merge *fabricates a transfer that never happened* and draws it on
  the map.

Record a suspicion with `possiblySameAs` rather than acting on it.

### `data/names.js` schema

```js
"figueroa-gov": {
  spellings: [                      // chronological; last = display name
    { forms: ["Figueroa Street"] }  // normalized; NOT a document's abbreviation
  ],
  namedAfter: "{{José Figueroa (1792–1835)}}, governor of Alta California 1833–1835",
  namedAfterLink: "https://en.wikipedia.org/wiki/Jos%C3%A9_Figueroa",
  categories: ["person", "governor"],
  sources: [                        // what justifies the ORIGIN claim; more than
                                    // one when the question is contested, and our
                                    // own reasoning is allowed if labelled as such
    { title: "L.A. Street Names: Figueroa Street",
      url: "https://lastreetnames.com/street/figueroa-street/" }
                                    // + `context: true` on a source that is a
                                    // document in documents/ cited for something
                                    // other than this name appearing on it. It
                                    // quiets the "does NOT letter this name"
                                    // warning for this entity's citation only.
  ],
  basis: "attested",                // REQUIRED. How strongly the identification
                                    // is grounded — §3.1
  searched: undefined,              // "none"|"partial"|"extensive"; only with
                                    // basis "none", where it is the only thing
                                    // separating a closed question from an
                                    // untouched one
  rival: undefined,                 // true when more than one candidate is live
  refuted: undefined,               // [{ candidate, killedBy, kind }] — leads
                                    // pursued and killed; kind is "namesake" or
                                    // "identity"
  sharesWarrantWith: undefined,     // [id] — this entity's case rests on that
                                    // entity's evidence, so a count of what we
                                    // know does not add it twice. Directed.
  disputed: false,                  // with the "disputed" category, as today
  note: null,                       // PUBLIC. About the NAMING CLAIM only —
                                    // historiography, contested attributions,
                                    // negative results
  internalNote: null,               // NOT public. Working notes: identity
                                    // decisions and who made them, what was
                                    // searched and not found, provenance
  possiblySameAs: null,
  aliases: []                       // ids merged into this one; never reused
},

"georgia-bell": {
  spellings: [                      // ORDERED; dates are derived, not authored
    { forms: ["Georgia Street"], disambiguation: "west downtown" },
    { forms: ["Georgia Bell Street"] },
    { forms: ["Georgia Street"], disambiguation: "west downtown" }
  ],
  namedAfter: "{{Georgia Herrick Bell}} (1845–1899), wife of Major Horace Bell",
  ...
}
```

**Spelling periods are ordered, not dated.** When each form was in force is
derived from the rows that attest it, by the same interval logic as everything
else (§6.2) — so the three entries above resolve to Georgia until 1889,
Georgia Bell 1889–1897, Georgia after. Authoring dates here would duplicate
the documents and go stale against them.

The exception is a form attested only in **prose** — Kines saying a street
"was Georgia Bell Street from 1889" with no document transcribed — where there
are no rows to derive from. Such a spelling may carry an explicit `from` /
`until` and must carry its own source. A prose date is a statement about the
name, not about any one stretch, so the generator prints it only on ground
where the name is the first thing known (§6.2). Expect these to be rare: a name usually
gets *replaced* rather than *respelled*, so most entities have exactly one
spelling period and this whole mechanism sits idle.

⚠ The example above presupposes an answer to a question §12 leaves open —
whether Georgia reverting in 1897 resumes the old entity or starts a new one.
Written this way it assumes resumption. It is a good illustration of where
that decision bites, and should not be read as the decision having been made.

### 3.1 `basis` — how strongly the identification is grounded

**`namedAfter` says who or what we think a street is named for. `basis` says how much
that belief is worth.** Without it, certainty lives in adverbs — "probably",
"almost certainly", "possibly" — which cannot be sorted, counted, or checked,
and which a reader of `namedAfter` cannot distinguish from a documented fact.
When the file was first graded, three readers working disjoint thirds found the
same three adverbs sitting at four different strengths.

The field grades the **warrant, not the plausibility**. A very likely guess is
still a guess; a dull but documented fact is still documented. And it grades
**what we came back with, not what we pursued**: a genealogical hunt that found
nobody scores the same as no hunt at all, and the difference between them is
recorded in `searched`.


#### The eight values

**Treat these as a nominal vocabulary with a rough ordering, not a number.** Do
not compute with the rank: `eponymous` routinely beats `attested`, because a
subdivider's signature on the sheet that first shows his street beats a
blogger's say-so most days. Three of the values grade *someone else's* claim,
four grade *our own* inference, and `intrinsic` says no warrant is needed;
laying them on one line forces false comparisons.

**`intrinsic`** — the name's occasion is verifiable from the ground itself, and
nothing external is left to find. *Test: can you check the occasion by looking
at the street, and is there nothing left over?* Ordinals; Los Angeles Street;
San Pedro Street (it goes to San Pedro); Alameda (it ran along the alameda);
Short Street (it is short); High Street (it is on high ground). If some
particular grove, nest or institution might yet be found, the value is
`lexical`, not `intrinsic`.

**`attested`** — a source says so. Whether that source is a primary record, a
secondary work quoting one, or a bare assertion is a property of the SOURCE and
belongs in `sources`; putting it on the name too lets the two drift. *Note: an
ordinance or plat that ASSIGNS a name documents the act, not the reason.
Act-documentation is not attestation of a namesake.*

**`eponymous`** — the street first appears on a map (or other name-producing
document — Wilshire's anchor is council minutes) carrying the person's name, or
a close family member's, **and we can say which person that was**. The categories
must say WHICH: `landowner` (owned or subdivided the ground) or `family` (of the
owner or subdivider). `tools/check-model.js` errors otherwise — the grade claims the
plat attests a role, so the file should record which role. Owner,
subdivider, surveyor, signatory, or the wife, daughter, son or grandparent of
one. Where the family is on the document but no individual has been found —
Ida, Gladys, Omar, Centerbrook — the value is `none`, and `searched` carries
the difference.

**`pattern`** — the name is a member of a set the same document establishes,
**and the set has at least three members**. A two-member set is a pairing with
a story attached; grade it `inferred`.

**`inferred`** — a specific reading anchored by something real and
INDEPENDENTLY SOURCED beyond the name itself: a date, a location, a documented
association, or a two-member pairing. If the anchor is itself unsourced, the
value is `guess`.

**`lexical`** — the word names ONE thing, determinately enough to write into
`namedAfter` and link, but nothing says why that thing was chosen for this
street. **The word's meaning is the entire identification.** Adobe, Bull,
Charity, Court House, Hornet, Olive, Poplar. *The test is linkability, not
vagueness:* Welcome names no thing at all, and Park, Orange and Virgin name too
many — Park is also a surname, Virgin has three readings the file lists and
cannot choose between. Those are `none`. *This value is prescriptive as well as
descriptive:* `adobe`, `bull` and `poplar-st` are currently `null` and should be
populated with the linked concept.

**`guess`** — a specific candidate chosen over the alternatives on some reason,
however thin, with nothing anchoring it to THIS street. Broadway, Alpine, Yale,
Banning; Ceres, a goddess who would suit an orchard tract; Nevada and Wyoming,
the states. *Against `lexical`: `guess` makes a choice among candidates;
`lexical` makes none, because the word simply means the thing.* Note that a
single plausible reading is enough — Nevada and Wyoming sit here on the same
footing as the eastern Georgia, and the bar is not that no alternative is
imaginable. Florida stays at `none` because it has three live readings (state,
person, plant) and the Nichols Addition's other names settle none of them.

**`none`** — no specific candidate, and no single concept worth linking. The
largest value in the file, so its `searched` split carries a third of the corpus.

#### The grade is published

`basis` and `searched` go out as categories in the generated model
(`basis-guess`, `searched-extensive`, …) under a **How well we know it** node
in the map's Highlight list, and the popup prints the grade as a badge beside
the namesake. That is not decoration: several namesakes in this file are candid
guesses, and they are written into `namedAfter` at all BECAUSE the grade travels
with them. Printing one without the other would publish a guess as a finding.

It also changes what the field is for:

> **A name has a `basis` other than `"none"` if and only if it has a
> `namedAfter` and at least one category**, barring rare deliberate exceptions.

`basis: "none"` with a populated `namedAfter` is an error; the other three
combinations warn. Withholding a reading from `namedAfter` does not protect the
reader now that the grade is published — it only hides the reading from the map,
where `a guess` would have qualified it in three words. Sixteen entities were
filled in on that argument 2026-09-15 (Wall, Regent, Broadway, Yale among them).

The exception in the strict direction: an entity with no candidate AND no kind
carries no categories at all, because tagging `place` on an unknown namesake
asserts more than the file knows. In the other direction, `parker-drive` is
`eponymous` with `namedAfter: null` — the plat is titled "J. B. Parker
Subdivision", so the role is attested though the man is not.

⚠ The generator splits `namedAfter` at the first " — " and keeps only the head
when a stretch did not originate under this name (`namedAfterFor`), so a
qualifier written after the dash does not reach those popups. The badge is what
carries the hedge there.

#### `searched` — effort, not warrant

`none` | `partial` | `extensive`. Only meaningful where `basis` is `none`.

Deliberately NOT "exhausted": that would claim something about the world.
"Extensive" claims only something about the work, which is all we can certify —
more leads may surface if the name turns up on an earlier map.

The load-bearing boundary is **partial/extensive**, not none/partial: most
`partial` records are the same single batch move ("not covered by Kines,
checked 2026-08-30"), while `extensive` marks a closed question where someone
picking it up would waste a day re-running searches already recorded as empty.

`unresearched` in `categories` is no longer authored: it is DERIVED from this
field by `tools/generate.js`, alongside `unknown` (derived from a null `namedAfter`)
and `renamed` (derived from the timeline). Hand-typed, the two research-status
tags had drifted from the fields they restate — twenty of 143 entities
disagreed, thirteen of them claiming `unknown` beside a populated `namedAfter`.
`tools/check-model.js` errors if either is authored. See ROADMAP §7.

#### The three flags

- **`refuted`** — the dead candidate and what killed it. Must NOT be a value on
  the scale: `omar-ave` has a dead candidate and a live unadopted one, and
  `traction-avenue`'s killed lead sits beside a surviving answer, so a rung
  cannot reach it. Two kinds are worth distinguishing — a refuted NAMESAKE
  (this person is not who it is named for) and a refuted IDENTITY (this is not
  that street; Kines's Wyoming Avenue is Burbank's).
- **`rival`** — more than one live candidate. Not the same as the `disputed`
  category, though the two overlap: by the project's convention `disputed`
  marks a claim the project takes a side *against*, while `rival` marks an
  open question (ROADMAP §7).
- **`sharesWarrantWith`** — ids. Sixteen records rest on another record's
  evidence: Regent and Wall are one sheet; Spruce, Tulip and Willow rest on a
  set argument written up under Palm; Maple's warrant lives in Myrtle; the five
  numbered streets cite one Kines page. Uncorrected, a count of "names we have
  evidence for" overstates by roughly a dozen.

#### Legal combinations worth stating

**`basis: "eponymous"` with `namedAfter: null` is correct, not a bug.** Parker
Drive is lettered on a plat titled "J. B. Parker Subdivision": the name's origin
is airtight and the man unidentified.

#### Open questions

- ~~**Naming collision with the `descriptive` category.**~~ *Settled 2026-09-15:*
  the value was renamed `descriptive` → `lexical`; the category keeps its name.
  The two named near-opposite sets — eight entities in the category, seven at the
  value, overlapping only at `court-house-street` — and the sense was inverted.
  The CATEGORY means *the name describes the street*, which can usually be checked
  against the street, so its members grade `intrinsic` (3) or `attested` (4); the
  VALUE means *the word's meaning is all we have*, which is near the bottom of the
  scale. Remaining category work is ROADMAP §7.
- **Basis may belong to the CANDIDATE, not the name.** `hope` has two candidates
  with different warrants: the virtue (a pairing with Charity) and Dr. Alexander
  W. Hope (Kines). A single value plus `rival` records that there is a dispute
  and destroys the fact that the sides are not equally grounded — likewise
  `merchant-st`, `spring`, `william`, `virgin`, `wyoming-avenue`. If basis
  attached to candidates, `rival` would become "the list has more than one
  entry" and `refuted` "this entry is marked dead." Deferred: a flat field plus
  flags handles 134 of 143. Recorded as a known limitation, not a finding.
- **Where a `stated` level went.** The original design had a top value for a
  source that states WHY a name was given. It is empty: this corpus documents
  naming ACTS and never REASONS — Ord. 3829, Ord. 242, both council acts on
  Orange → Wilshire are all primary, all detailed, all silent on why. Two
  graders applying the same rule to comparable slices returned 7 and 0. If it is
  ever revived, the test is not "does the source give a reason" but **"does the
  source point at the record it read."**

#### Method note

Graded by three independent passes over disjoint thirds of the file, plus a
fourth for search depth; where a grader could defend two values, the weaker was
taken. Kenny's corrections came in three rounds: (1) `pattern` needs three
members, `intrinsic` cannot absorb common nouns, and family given names belong
together; (2) `household` dissolves into `eponymous` and `none`, the
linkable-concept value narrows to its test, Ceres moves to `guess`, `exhausted`
becomes `extensive`; (3) Nevada and Wyoming join Georgia at `guess`, and the
linkable-concept value is renamed `lexical` to clear the collision with the
category of that name.

### 3.2 Approved text — which sentences a person wrote

`note` and `namedAfter` are the two fields a reader sees. Most of the prose in
them is now drafted by an agent and reviewed later, if at all, which makes one
question hard to answer from the file: **which sentences on the published site
did Kenny write?**

Four optional fields answer it.

```js
namedAfter: "…",                     // the live text — anyone may edit it
namedAfterApproved: "…",             // the last version a PERSON wrote
namedAfterApprovedOn: "2026-09-15",   // and when they said so
note: "…", noteApproved: "…", noteApprovedOn: "2026-09-15",
```

**Absent means never approved. An empty string means a person approved the
absence of text** — a real state, and a different one. The serializer and the
checker both turn on `!== undefined` rather than truthiness so the two survive a
round trip.

Nothing is derived from these and nothing warns on them. On the day they landed
all 143 entities were unapproved, and a check that always complains is a check
nobody reads; `tools/check-model.js` prints a count instead, which is legible as a
trend.

**Only a person writes them.** `utilities/names-tool.html` shows the approved text under
each field with an *Approve this text* button, and a word-level diff whenever
the live text has drifted from it. An agent may rewrite `note` and `namedAfter`
at will — that is the job — and must never write the approved fields, because
doing so erases the only evidence of whose sentences are whose. The rule is
stated at the top of `data/names.js`, where an agent editing the file will meet it
without opening the handbook.

The status is deliberately **internal**. The published site says nothing about
whether a sentence has been approved: marking the reviewed ones would invite the
reading that the rest are untrustworthy, which is not what the field means.

### `note` is published; `internalNote` is not

`note` reaches readers. When a **former** name has no `namedAfter`, the
generator prints the note as that name's origin line on the street's page
(§6.6) — so a note is a sentence a reader should see, in the register of the
rest of the site.

Everything else about an entity goes in `internalNote`, which nothing renders:
which identity decision was taken and by whom, which sources were checked and
came up empty, that an entity was minted by the review tool and from what.
That material is worth keeping — a recorded negative result stops the next
pass repeating the search — but it is working apparatus, not history.

Getting this backwards is easy and was done: "Kenny: worth a look" and a
paragraph comparing two Hobart Streets both reached the public site through
`note`. `tools/check-model.js` now warns when a `note` reads like a working note.

### Entities minted during review: `data/names-new.js`

Review (MAP-TOOL-SPEC §4) has to mint an entity the moment a plat shows a label
nobody has entered, and a browser tool should not write into the file holding
the project's namesake research. So new entities land in **`data/names-new.js`**,
exported as `NEW_NAME_ENTITIES` and merged by `tools/check-model.js` and
`tools/generate.js` exactly as if they were in `data/names.js`, with `pendingResearch`
set. An id may not appear in both files.

The lifecycle: research the namesake, fill in `namedAfter` / `categories` /
`sources`, move the entity into `data/names.js`, delete it from `data/names-new.js`.
Anything still sitting in `data/names-new.js` is a to-do list, and `tools/check-model.js`
names them on every run. The tool rewrites the file whole on each review save
— re-reading it from disk first, so hand edits are merged rather than lost —
which is another reason to move an entity out before doing real work on it.

**`sightings` — every sheet that letters the name.** Each entity in
`data/names-new.js` carries a derived list of the documents whose rows point at it,
with the ink each one uses:

```js
sightings: [
  { doc: "mr003-060-p1", sheet: "Colton Tract",   asWritten: ["WATERS ST"] },
  { doc: "mr006-138",    sheet: "Hancock Survey", asWritten: ["Waters St"] }
]
```

That is where research on a pending entity starts: a name appearing on three
documents twenty years apart is a different problem from one that appears once,
and working the list out by hand meant grepping the corpus. It is **derived and
never hand-edited** — recomputed from `documents/` every time the tool rewrites
the file, which is on every review save, since re-pointing a row at a different
entity changes it. Where the scan cannot run, the list already on disk is
carried through unchanged rather than replaced with an empty one. It exists
only in `data/names-new.js`: an entity that has reached `data/names.js` has had its
namesake decided and does not need the trail any more.

**Identity cannot be deferred the way namesakes can.** An absent `namedAfter`
says "not researched", which is true and harms nothing. A wrong identity
silently asserts that two namings are one lineage, and the generator will bind
a modern street to the entity by name alone. So decide identity at merge time
— including against modern streets that merely spell alike — and leave the
namesake for later.

### Two spellings at once, and two renderings of one spelling

These look alike and are not:

- **Concurrent forms** — `forms` is a list because a name can genuinely carry
  two at the same time. The Ord survey labels streets in both languages:
  Avispa *and* Wasp, both current, neither a rename. One entity, one spelling
  period, two forms; the first is the display form.
- **Renderings of one form** — "Third St" / "3rd St", "Avenue Twenty" /
  "Avenue 20", "Santee St" / "Santee Street". These are *not* authored. Store
  the canonical form once; the generator expands renderings when it builds the
  search index (§6.5). A scribal variant is a matching problem, not a
  historical fact.

**The test for which bucket something goes in: can the rule be written as a
closed table?** Ordinal words against numerals, and street-type abbreviations,
both can — they are finite, known lists, and the generator owns them. Anything
that can't is authored as an additional form. That excludes middle initials:
"Cesar Chavez" / "Cesar E Chavez" is not a rendering rule so much as two names
people actually use, so it goes in `forms` rather than into the generator,
where a general drop-a-single-letter-token rule would be guessing.

**No canonical display name field.** Display = the last spelling in the list.
This works universally because OSM is a document (§4.1), so every living name
has a present-day sighting; a dead name displays as it was called when it
died, which is correct ("Pearl Street", not "Figueroa Street").

**`disambiguation` is per-spelling, not per-name.** Only some spellings of a
name collide — "Georgia" needs one, "Georgia Bell" doesn't. Optional: the
generator derives one when absent (§6.5).

**No lineage edges are authored.** Propagation is derived from document rows
(§6.3). The one exception is a mechanism a document *states in words* — the
1897 ordinance's "being a continuation of that thoroughfare" — which belongs
on the document's change row, since the document is what attests it.

## 4. Documents

One folder per document, `documents/<doc-id>/`, holding `<doc-id>.js` (this
file), the scan, its 100 dpi render, and the document's Part A prose — the
folder is the unit you hand to another AI system (CLAUDE.md, "Folder layout").
A multi-page scan is one document PER PAGE, `<doc-id>-p1`, `<doc-id>-p2`
(§4.4a): a document carries one alignment and one coverage polygon, and two
sheets have two of each. Part A (verbatim labels, title block, caveats) lives
beside the .js in the same folder; the two cross-reference by id.

```js
{
  id: "mr003-060-p1",                // sheet 1 of a two-sheet county file;
                                     // sheet 2 is "mr003-060-p2" (§4.4a)
  title: "Map of the Thomas Tract, being a portion of the Johnson and Mott Tract",
  shortTitle: "Map of the Thomas Tract, sheet 1 (M.R. 3-60)",
  url: "https://pw.lacounty.gov/sur/nas/landrecords/misc/MR003/MR003-060.pdf",
  scan: "documents/mr003-060-p1/mr003-060-p1.pdf",
                                     // optional: the local source file, so the
                                     // map tool can open it without a
                                     // picker and a future map could offer the
                                     // sheet as an overlay. Project-relative.
  transcription: "documents/mr003-060-p1/mr003-060-p1-partA.md",

  date: { on: "1875-05-19" },        // or { after: "1906", before: "1950-06" }
                                     // for a Sanborn sheet with an undated paste-on
  recorded: null,                    // optional: when the ARTIFACT was filed or
                                     // copied, where that differs from `date`
  form: "drawn",                     // drawn | textual | derived — see §4.1a
  type: "tract-map",                 // tract-map | survey | sanborn | directory
                                     // | ordinance | news-report | osm
                                     // | annotation | minutes | history
                                     //               — genre; see §4.1a
                                     // "history" is SECONDARY scholarship — a
                                     // historian writing ABOUT the naming rather
                                     // than a record OF it (documents/guinn-1912).
                                     // Kept distinct so a primary-anchor count can
                                     // exclude it, as it excludes osm.
  attests: "planned-on",             // planned-on | planned-by
                                     // built-on   | built-by     — see §4.2
  completeness: "incidental",        // incidental | exhaustive-in-scope — see §4.3
  coverage: [[34.045, -118.238], [34.052, -118.236],             // polygon; §4.4
             [34.051, -118.230], [34.044, -118.232]],
  sweptFully: true,                  // OUR reading, not the document's claim;
                                     // gates negative inference — see §4.5
  sweptFor: null,                    // when sweptFully is false: streets done so far
  readBy: "instance",                // human | instance | instance+alignment
  copies: [ { url: "..." } ],        // optional: other copies of the SAME
                                     // content — see below

  rows: [ ... ]                      // §5
}
```

**`shortTitle` and `copies`** went beyond this spec's letter when the generator
was built (2026-08-24) and are ratified here. `shortTitle` is the handle
generated prose uses ("…on the 1875 Map of the Thomas Tract"), so each
document is described once and cited everywhere (§6.6). `copies` lists other
places the same content can be reached — the recorder's certified copy of an
Ord sheet, a IIIF full-size image — so they reach the sources wherever the
document is cited, without a second row-bearing document for the same sheet.
The generator treats a copy's `url` as the document's own when it decides
whether a hand-written citation is already answered by the corpus.

### 4.1 OSM is a document

The current OSM extract is document `osm`, dated to the extraction, `type:
"osm"`, `attests: "built-by"`, coverage = the union of NEIGHBORHOODS
boundaries, with one `state` row per named way. It is the newest sighting of
every living name, which is what makes "display = latest spelling" work and
what makes the grey base map fall out: a segment whose *only* sighting is
`osm` is one nobody has researched. It is tertiary, so it must not count
toward the primary-anchor metric, and it does not feed `planned`/`built`
(§6.4).

**OSM rows carry geometric extents** — the way itself — instead of
cross-street names: for OSM the geometry *is* the identification. A named way
that is not a street (a station entrance, the plaza at The Broad) makes no
rows at all: `NOT_STREETS` in `data/site-config.js` lists them, every consumer
of the geometry shares it, and `generated/report.md` prints the list and any
rows left sitting on it.

**Its rows bind to entities automatically — nothing is attached by hand.** OSM
gives spellings, not ids, so the generator resolves them:

1. **Unique match** — the normalized OSM name matches the latest form of
   exactly one entity: bind it.
2. **No match** — mint a **stub entity**: the OSM name as its only spelling,
   `namedAfter: null`, `basis: "none"`, `searched: "none"`, no categories and no
   sources — the generator derives `unknown` and `unresearched` onto it from
   those two fields, by the same rule it applies to every other entity. This is how new
   coverage bootstraps. Add a neighborhood, and its couple of hundred street
   names arrive as stubs that render grey immediately and are ready to receive
   research, with no hand-entry step at all.
3. **Several matches** — two live entities sharing a current form (two
   surviving "Georgia Street"s would do it): disambiguate by geometry, binding
   to whichever entity's known extents overlap the way. If that is still
   ambiguous, bind nothing and report it; a wrong bind fabricates history,
   and this is exactly the collision the model exists to keep honest.

Stubs must be distinguishable from curated entities so a human can see what
has actually been researched — no sources and no `namedAfter` is sufficient,
and the generated report should count them.

#### `date` is when the content was made, not when the paper was filed

**`date` is the date the document's statements are evidence about** — the day
the survey was made, the meeting held, the ordinance adopted. It is not the
date on the artifact in front of you, and the two come apart more often than is
comfortable:

- **M.R. 66-35** was surveyed March 1894 and *recorded May 1, 1897* — months
  after the February 1897 renaming, which is why it still letters the old
  names. `date` is 1894-03. Dating it 1897 would make its rows post-date a
  renaming they precede.
- **The Ord/Hutton survey** was made August 29, 1849; every sheet the project
  holds is the county recorder's certified copy, *recorded December 2, 1893*.
  `date` is 1849-08-29.

This is load-bearing rather than tidy: everything that reasons about order —
the interval logic (§6.2), `planned`/`built` (§6.4), and the derivation of
unqualified change extents — asks `date`, and a document dated by its filing
would silently sort into the wrong century of the argument.

The artifact's own date has a home of its own, **`recorded`**, an optional plain
date string. Nothing derives from it. It exists so the fact stops living in
header comments — where the Ord copy's 1893 had drifted until it survived only
in a parked folder — and so nobody "corrects" a date that is right.

### 4.1a `form` — is the evidence drawn or written

`type` says what kind of publication a document is; `form` says what kind of
evidence it holds, and it is the field the tools dispatch on:

| `form` | the evidence is | so it may carry |
|---|---|---|
| `drawn` | where things sit on a sheet | `alignment`, a traced coverage ring in scan pixels, `{px}` extents, `vanished` traces |
| `textual` | what the document says | a coverage ring in lat/lng only, extents in cross streets or `null` |
| `derived` | neither — it is computed from another file | the OSM pseudo-document (§4.1), and nothing else so far |

**Why not read it off `type`.** A single publication can be both: a city
directory has a street section *and*, often, a folding map. That is already
expressible — §4.4a makes the SHEET the unit, so the two are two documents
sharing `title` and `url` — but it means drawn-ness belongs to the document,
not to the genre.

**Why not sniff it from the folder.** "Is there a render in there?" is the
tempting derivation and it breaks on the first scanned ordinance: ord-4093's
full text is a scan request outstanding with the City Archivist, and the day it
arrives that folder gets a PDF and a PNG without becoming a map. A newspaper
page is the same. So the document declares it, and `tools/check-model.js` enforces
what the declaration implies rather than trusting it.

`derived` exists so the OSM pseudo-document is not a fourth special case: it
has no sheet and no text, its rows are built from `data/streets-geometry.js` at load
time, and saying so is better than exempting it from the field.

### 4.2 `attests` — what kind of existence, and how tightly dated

Four values, crossing *what* is attested with *how* the date binds:

| value | meaning | default for |
|---|---|---|
| `planned-on` | the document **is** the planning act — this is the date | recorded tract maps, for streets the tract itself dedicates |
| `planned-by` | planned no later than this | a survey or map that merely shows an existing street |
| `built-on` | built on this date (rare; needs an opening/acceptance record) | — |
| `built-by` | physically existed no later than this | Sanborn, city directories, OSM |

Ink on paper proves intent, not pavement — Hope Street is on the 1849 survey
and was not built for two decades. Sanborn is the converse: it surveyed
physical structures for fire underwriters, so it had no reason to draw what
wasn't there.

**A row may override its document's default, and often must.** Recording a
subdivision map dedicates the streets it creates — `planned-on` — but the same
sheet also draws streets that already existed and merely abut the tract, which
are only `planned-by`. TRACT-RESEARCH.md documents this trap already: "a street
may predate the tract fronting it." Sanborn likewise sometimes draws proposed
or unopened streets.

### 4.3 `completeness` — what its silence proves

- **incidental** — the document mentions what it happens to cover. Its silence
  about a street proves little.
- **exhaustive-in-scope** — the document purports to list *every* instance of
  its subject. Ordinance 4093 claims to list all 326 renamings, so a street
  it doesn't name **was not renamed on that date** — a strong negative, and
  the point of recording it. Scope matters: exhaustive within the city limits
  of the day, over streets the council had jurisdiction over, and only for
  the change it legislates.

### 4.4 `coverage` — the footprint it testifies about

**A polygon** — `[[lat, lng], …]` — not a bounding box. Sheets are rotated,
tracts are irregular, and a bbox would silently claim testimony over ground
the document never showed. A rectangle is just a four-point polygon.

Where it comes from: a human draws it in the map tool, tracing the area
the document actually informs about — for a tract map that is the *tract
boundary*, not the sheet edge, since a plat is mostly blank paper around the
tract and claiming the paper would license negative inference over blocks the
map never depicted. For an ordinance, coverage is the city limits of the day,
which is also the honest scope limit on its completeness (§4.3).

**Stored in scan pixels** for any document with an `alignment` (§4.6), in
`[lat, lng]` only for documents with no scan. Pixel storage means a later,
better alignment carries the polygon with it instead of stranding it.

Required, and load-bearing: without it, "no street drawn here" is
indistinguishable from "we never looked at this part of the sheet," and the
"latest document showing the segment did **not** yet exist" color scheme (§8)
is unimplementable.

**What counts as inside it** is decided in metres of ground, not in vertices.
A modern way is clipped at the polygon **boundary**, not at its last vertex
inside — OSM records a straight street as two points hundreds of metres apart,
so vertex testing threw away everything between the last inside vertex and the
edge, and missed entirely a way that crossed with no vertex inside.

Two escape hatches, for the two ways a hand-traced boundary goes wrong, and
they are not interchangeable:

- **Slivers, handled automatically.** A street whose in-coverage run is
  shorter than **25 m** — less than the width of the junction it leaves from —
  is not in bounds at all. No plat could draw a distinguishable corridor
  there, and counting it leaves a stretch that can never honestly be resolved.
  The excluded names and their lengths are reported, so they read as ruled out
  rather than missed.
- **`coverageExcept`, authored.** Ground the polygon strays onto that the
  document does not inform about, beyond what the sliver rule catches. Two
  shapes, because overshoot usually happens *past a crossing* rather than onto
  a whole street: `"Dawson Street"` drops all of it, and
  `{ street: "4th Street", from: { px: [95, 668] }, to: "Alameda Street" }`
  drops one stretch of a street that is otherwise in scope. This is a claim about the POLYGON. A `absent` row is a claim
  about the MAP — that the document covers this ground and draws nothing on it
  — and only the second licenses arguing that no street was there. Conflating
  them turns a traced boundary's slop into a false historical claim, so the
  review tool offers both and chooses neither. `tools/check-model.js` rejects a
  document that both excludes a street and carries rows for it.

### 4.4a A sheet is the unit, not a bound volume

A document carries **one** `alignment` and **one** `coverage`, so a recorded
map of several sheets is several documents: `mr013-087-p1`, `mr013-087-p2`.
They share `title`, `url` and `scan` — that is what makes them one map
bibliographically — and differ in `shortTitle`, alignment, coverage and rows.

The alternative, a page dimension inside one document, would have to reach
every pixel coordinate in the system: `alignment.image`, coverage polygons,
`vanished` traces (§5.3), `{px}` extents (§5.4). The gain would be a tidier
bibliography, which `title` and `url` already carry.

A sheet not worth encoding — an index page, a certificate page, blocks that
were never built — is parked as `documents/_<id>-pN/`, ignored by the registry
with the render kept. M.R. 13-87's sheet 2 is the example.

### 4.5 Two different completenesses, and the half-entered sheet

`completeness` and `sweptFully` are easy to confuse and must not be:

- **`completeness`** is a property of the *document* — does it claim to list
  everything in its scope? Ordinance 4093 does; a tract map doesn't. It never
  changes.
- **`sweptFully`** is a property of *our work* — have we entered every street
  on it yet? It starts `false` and becomes `true` when the reading is done.

A big Sanborn sheet won't be entered in one sitting, and the danger is
specific: if coverage claims the whole sheet while half the rows are missing,
the generator will read the gap as *negative evidence* — "no street here in
1894" — and quietly publish a false claim.

So: **leave `coverage` as the sheet's true footprint** (it's a fact about the
document, and it is traced once), and **gate all negative inference on
`sweptFully: true`.** A partly-entered document contributes its positive rows
normally and contributes no silence at all. Record what has been done with
`sweptFor: ["3rd Street", "Willow Street", …]` so partial work is visible and
resumable, and so a later session knows where it stopped.

### 4.6 `alignment` — the scan-to-world transform, stored on the document

A document produced from a scan carries its own alignment:

```js
alignment: {
  image: "documents/mr066-035/mr066-035-100dpi.png",   // the render these pixels refer to
  dpi: 100,                                 // meaningless without it (PIPELINE.md)
  points: [ { px: [x, y], ll: [lat, lng], note: "…" }, … ]   // ≥2 — two give
                                   // an exact similarity fit, three or more a
                                   // least-squares affine
}
```

**Scan pixels or degrees is decided by the VALUES, not by a flag.** A coverage
ring (§4.4) is stored in one or the other and nothing in the file says which;
the test is that no latitude exceeds 90 and no longitude exceeds 180, while a
100 dpi render is over a thousand pixels across. Deciding it from the first
vertex instead — "is this x large?" — was wrong on half the corpus, because a
polygon traced from the sheet's top-left corner starts small, and every check
that used the ring quietly became a no-op on those documents. `ringIsPixels`
in `data/doc-geometry.js` is the one answer, so the tool and the checker cannot
drift apart on it.

The document is the single home for what used to live in
`tracts/renders/<name>-alignment.json`. **Keep emitting the sidecar too** —
`<id>-alignment.json`, beside the document: a hand fit is the one artefact in
the folder that nobody and nothing can reproduce, `TASK.md` points the
assistant at it, and the committed set is the only ground truth the project
would have for scoring an automatic aligner.

**Everything traced on the scan is stored in scan pixels, never in lat/lng.**
Coverage polygons (§4.4), vanished-street traces (§5.3) and any mid-block
extent point (§5.4) are pixel coordinates against `alignment.image`, converted
to world coordinates by the generator. The reason is that alignments improve:
bake in lat/lng and every later refinement silently leaves the traces behind,
in the wrong place, with nothing to flag it. Stored as pixels, they follow the
alignment for free.

Documents with no scan — ordinances, newspaper reports, `osm` — have no
`alignment`, and their extents are cross-street names or geometry as usual.

## 5. Rows

Seven kinds: `state`, `change` and `annotation` below; `absent` (§5.2) and
`unnamed` (§5.2a) for ground the sheet covers but does not name; `vanished`
(§5.3) and `vanished-unnamed` (§5.3a) for drawn pavement no modern street
follows. Extents are stated in **modern**
cross-street names wherever a cross-street is available — identification has
already happened, and the plat's own wording lives in Part A — with points
allowed where a document's extent ends mid-block (§5.4). The document's own
text for the name goes in `asWritten`.

```js
// STATE — this extent bore this name at this date. The workhorse.
{ kind: "state", name: "georgia-east", asWritten: "Georgia St",
  street: "3rd Street", from: "Alameda Street", to: "Santa Fe Avenue",
  basis: "alignment" },          // lot-level | label | alignment | position

// CHANGE — one name became another on this date. Only a document that
// attests the transition itself (tools/check-model.js: an ordinance or a
// news-report) may carry these. Every one declares its `scope` (§5.6), and on
// a textual document cites the sentences that license it in `says` (§5.7).
// A QUALIFIED change names its stretch, so it carries one:
{ kind: "change", from: "vine-central", to: "central-ave", scope: "extent",
  street: "Central Avenue", fromCross: "1st Street", toCross: "2nd Street",
  says: ["vine-second-to-first"],
  mechanism: "renaming" },       // optional; only when the document SAYS so

// An UNQUALIFIED change names no stretch, and may not carry street,
// fromCross or toCross: its ground is derived (§5.6).
{ kind: "change", from: "wolfskill-ave", to: "central-ave", scope: "whole-name",
  says: ["wolfskill-table-row"] },

// A RESPELLING is a change row with from === to: one lineage taking up a new
// written form, on a stated date. It MUST carry `toForm` — the form taken up
// — and tools/check-model.js rejects it without one, because a change from an
// entity to itself with nothing else said is not a claim. Respellings take the
// same three scopes as any other change.
{ kind: "change", from: "georgia-bell", to: "georgia-bell", scope: "whole-name",
  toForm: "Georgia Street",
  says: ["passed-as-amended"] },

// ANNOTATION — a place fact tied to an extent, not to a name.
{ kind: "annotation", street: "Wall Street", from: "7th Street", to: "8th Street",
  text: "Site of the Southern California Flower Market (1912)",
  url: "..." }                   // annotations MUST carry their own source
```

**On annotations.** Streetscape history was deliberately cut from the data
(2026-08): most of it was borrowed from lastreetnames.com, which the name
history links anyway, and duplicating it is both redundant and a permissions
problem (see README's pre-launch note). Anything worth keeping re-enters as an
annotation row with its own citation — which makes borrowed material visible
as borrowed rather than a policy anyone has to remember.

**`basis`** carries the existing vocabulary, strongest to weakest: lot-level
match, label match, alignment, position. Anything below lot-level surfaces in
the generated source title, as it does today ("identified by map alignment").

### 5.1 `asWritten` is not a spelling

`asWritten` is verbatim: what the ink says, typos included. Directories
misprint names, plats abbreviate inconsistently, and many labels omit the
street type entirely. The name's `spellings` list, by contrast, holds forms we
*assert* the name actually took.

So the rule is: **`asWritten` is never automatically promoted into a name's
spelling list.** Adding a spelling is a human judgement that a form was real
rather than a scribal error. A row whose `asWritten` matches no known form is
perfectly normal and is not an error — though the generator should report the
distinct unmatched strings, since a form recurring across independent
documents is probably a real spelling nobody has recorded yet.

**One stretch can be lettered more than once, and that is one row.** The Ord
survey letters most of its streets in both languages at once — "GRASSHOPPER
ST." and "CALLE DE LAS CHAPULES" name the same street on the same sheet — so
`asWritten` is a string **or an array of strings**, in reading order:

```js
{ kind: "state", name: "chapules", street: "Figueroa Street",
  asWritten: ["GRASSHOPPER ST.", "CALLE DE LAS CHAPULES"] }
```

The alternatives are both worse. Two rows double-count the ground, draw as two
overlapping periods, and invite exactly the mistake that happened here — the
same lineage entered twice under two ids, `chapules` and `grasshopper`. One
string joined with a slash records punctuation the sheet does not have, in a
field whose whole point is that it is verbatim.

Every form counts for spelling matching, and each is reported separately when
it matches nothing: the English half of a bilingual label can match a recorded
spelling while the Spanish half does not, and that asymmetry is the
interesting part. The FIRST form is the one prose quotes when it can only
quote one.

Two labels lettered along *different stretches* of one street are still two
rows — that is two pieces of testimony about two pieces of ground, not one
label written twice.

### 5.2 `absent` — the map covers this ground and draws no street here

```js
{ kind: "absent", street: "Willow Street", from: "6th Street", to: "Mesquit Street",
  confirmed: true, note: "blank inside the tract boundary; no street drawn" }
```

Silence *was* left implicit — inferable from `coverage` plus `sweptFully`.
That fails the moment a human is working through a sheet segment by segment,
because an inference can't be reviewed or ticked off: "I looked here and the
map shows nothing" and "nobody has looked here yet" are the same absence.

So silence becomes statable at segment granularity. It is what licenses the
"no counterpart" verdict in the map tool, it is what makes the
every-segment-accounted gate on `sweptFully` (§4.5) checkable, and it is
weak evidence in its own right — on an `exhaustive-in-scope` document (§4.3)
a `absent` row over a stretch means the street did not exist under any name
at that date, which is what feeds the "latest document showing it did not yet
exist" colour scheme (§8).

Coverage-plus-`sweptFully` still governs whole-document silence; `absent` rows
are the reviewable, per-segment version, and they should agree.

### 5.2a `unnamed` — pavement drawn, nothing lettered on it

```js
{ kind: "unnamed", street: "Hewitt Street", from: { px: [566, 30] }, to: "3rd Street",
  basis: "alignment", confirmed: false,
  note: "Two parallel edge lines with no name between them." }
```

The third thing a sheet can do, and the one the AI pass reliably gets wrong. A
plat draws plenty of roadway it does not letter: alleys, rights-of-way, the
far side of a boundary street, corridors whose name sits on another sheet.

Three claims, and they are not interchangeable:

| what the sheet does | kind | what it is evidence of |
|---|---|---|
| letters a name along the corridor | `state` | the roadway **and** its name |
| draws the corridor, letters nothing | `unnamed` | the roadway only |
| draws no street on this ground | `absent` | the **absence** of a roadway |

So `unnamed` dates the pavement exactly as a `state` row does — it feeds
`planned` / `built` (§6.4) — and never reaches a name timeline. It carries no
`name` and no `asWritten`, because there is no ink to quote.

Without it, a drawn-but-unlabelled corridor has to be recorded as either a name
the document does not attest or an absence the document contradicts. Both were
happening: on M.R. 13-87 an AI pass called three drawn corridors `absent`,
which is the claim the project argues *from*.

### 5.3 `vanished` — drawn pavement with no modern counterpart

```js
{ kind: "vanished", name: "gordon-alley", asWritten: "Gordon Al.",
  trace: [[1180, 640], [1240, 980]],     // SCAN PIXELS against alignment.image
  confirmed: false, basis: "alignment" }
```

A street the document draws that no longer exists in any form — vacated
blocks, and everything the freeways took. There is no modern street to hang
an extent on, so the extent *is* geometry, exactly as OSM rows carry the way
itself because for OSM the geometry is the identification.

Note what is **not** this kind: a *former name* on surviving pavement. Arnold,
Georgia, Guadalupe, Tulip and Palm are all ordinary `state` rows on modern
streets — the pavement is still there, only the name is gone. `vanished` is
for absent pavement.

The generator emits these as their own collection, with world coordinates
derived through the alignment. That matters for more than completeness: a
name entity whose only appearances are vanished streets would otherwise be
unreachable — present in `data/names.js`, with an origin and a namesake, and
findable by no query on the map. In the generated collection it can be
indexed and searched like any other name. Whether the public map *draws*
ghost streets is a display decision, deliberately left open.

Precision: a trace is a human following ink through an alignment good to
roughly a street width. Never render it as though it were surveyed, and keep
the document id with it so the provenance stays visible.

### 5.3a `vanished-unnamed` — drawn pavement, no modern counterpart, no name

```js
{ kind: "vanished-unnamed", trace: [[880, 210], [905, 470], [960, 512]],
  confirmed: false, basis: "alignment" }
```

`unnamed` (§5.2a) crossed with `vanished` (§5.3), and the one claim the other
kinds cannot make: the sheet draws a corridor, no modern street follows it,
and nothing is lettered on it.

It carries **no `name` and no `asWritten`**, and the checker rejects either —
a `vanished` row that has lost its ink is a half-filled row, which is a state
the sweep gate exists to catch, and this kind must not become a place to hide
one. Recording the same thing as `vanished` with `asWritten: "unnamed"` is
worse still: that is a claim about what the sheet letters, and it is false.

Being complete on arrival, it can be confirmed immediately and never blocks a
sweep for want of a name entity. It contributes pavement, not naming: the
generator emits it among the vanished traces with a null entity, and nothing
about it reaches a timeline.

### 5.4 Extents that end mid-block

`from`/`to` accept **either** a cross-street name **or** a point:

```js
{ kind: "state", name: "georgia-east", asWritten: "Georgia St",
  street: "3rd Street", from: "Alameda Street", to: { px: [2040, 1130] } }
```

Tract boundaries do not respect intersections, and neither do coverage
polygons, so an extent frequently ends partway along a block. A cross-street
name wins whenever one is near — it is stable, human-readable, and survives
re-alignment — and a point is the fallback. Points are scan pixels (§4.6)
for anything traced on a scan.

A textual document has no scan to click, so there a point is a place on the
modern street: `{ ll: [lat, lng], note: "the bend east of Toluca Street" }`,
`note` optional and for the next reader. It is for an end the document does
state and that is no modern crossing (an old city line, a bend where two
streets once met). The documents tool writes it from a click on its map,
moved onto the street; rule 6 holds, and nobody types the numbers. The
generator and the checker read `ll` wherever they read `px`.

**Which end is which is fixed, and `null` follows it.** `from` is the WEST end
of an east-west street and the NORTH end of a north-south one; `to` is the
other. A `null` end means *the street's own end on that side* — the west end
for `from`, the east end for `to` — and that is a fact about the ground, not
about the data. OSM's ways carry no such convention: about half of them are
drawn the other way round, so anything resolving a null end to "the first point
of the run" gets the wrong half of the street on half the streets. Both the
generator and the tool now resolve it canonically, from the run's extreme
coordinate, and they agree.

The failure this produces is quiet. A row whose ends are the wrong way round
usually still *draws*, because clipping sorts them; what it does is collapse
when one end is null and the given end sits at that same canonical end — the
row then covers a few metres instead of the stretch that was meant, or nothing
at all, and reads in the file like a row somebody has dealt with (§6.1).

The generator needs no special case: it already cuts at arbitrary boundaries
and merges adjacent intervals with identical timelines (§6.1), so a mid-block
cut either survives because the timelines differ or dissolves because they
don't. The checker must accept both forms.

**`from` and `to` follow canonical order, not the order you noticed them in.**
`from` is the **west** end of an east-west street and the **north** end of a
north-south one; `to` is the other. `null` means the street's own end on that
side.

**`null` is a bigger claim than it looks.** It means the modern street's own
end, which for a long street is far outside any one sheet — so `from: null` on
a stretch that merely runs off the edge of coverage claims the document
testifies about every block between here and the far side of the city, and on
an `absent` row that is a false negative at city scale. Use it only where the
street genuinely ends inside the polygon; otherwise end at the last crossing
inside, or give a point. `tools/check-model.js` warns on every `null` end whose
street leaves the coverage polygon.

**And the generator truncates regardless (2026-08-31).** Every row from a
document with a coverage polygon is clipped to the street's portion inside
it (edge-aware, with ~30 m of slack for alignment imprecision; an end that
moves loses its cross-street name, since the claim no longer reaches that
crossing). So a `null` end that overreaches degrades from a false claim to
an authoring wart the checker nags about: mr006-138's Court Street row —
`from: null, to: null` on a street that runs 1.3 km past the sheet — pinned
the whole street to 1884 until this clip, and now attests exactly the
stretch the sheet shows. A whole-street `coverageExcept` entry exempts its
street from footprint semantics entirely; a row lying wholly outside its
document's coverage is reported as a problem.

Written backwards, a row can resolve to an interval of zero length —
`from: null, to: X` where X sits at the street's own end covers nothing at
all — and that used to produce no segment, no history, and no complaint. The
generator now reports any row whose ends resolve to the same point.

Worth knowing why the review tool cannot catch this: it clips by nearest
vertex and is order-agnostic, so both orderings look identical there. Only the
generator's scalar projection can see the difference.

### 5.5 `confirmed` and `note` on every row

`confirmed: false` marks a **proposal** — generated by the AI pass
(MAP-TOOL-SPEC.md §3) and not yet vouched for by a human. A person promotes it to
`true` in review, so the file itself records who stands behind each claim
instead of that living in a tool's memory. **An absent flag means the row was
authored directly rather than proposed**, which is why rows written before
this field existed are not retroactively suspect.

**`confirmedOn`** (optional, `YYYY-MM-DD`) is the day a person confirmed the
row. The documents tool writes it beside `confirmed: true` when a textual
row is confirmed (2026-12-03); rows confirmed in the map tool, or before that
date, have none. `tools/check-model.js` rejects one on a row that is not
confirmed. Nothing derives from it: it records who stands behind the claim
since when, as `namedAfterApprovedOn` does for public prose (§3.2).

A document may not be marked `sweptFully` while any row is explicitly
`confirmed: false`. The `osm` pseudo-document is exempt: it is derived at load
time, read by nobody, and tertiary anyway (§4.1).

**A proposal does not reach the map.** `tools/generate.js` holds back every row
still marked `confirmed: false` and says how many on each run. A proposal that
generated a public claim would make review optional in practice; review is
where a proposal becomes evidence, by having the flag removed.

**A proposal may have no `name`.** Identity is a claim about a naming
lineage, and one sheet does not contain the answer — whether a plat's
"Figueroa" is the same Figueroa as the one three blocks east cannot be read
off that plat. So the AI pass is told to leave `name` out and record the ink
in `asWritten`, and identity is assigned in review against the whole name
list. `tools/check-model.js` treats a nameless proposal as a warning; a row that is
not marked as a proposal must still resolve, and a row cannot be confirmed
without one.

**Silence is accounted in metres, not in street names.** A street may be named
along one stretch and unaccounted along the next, so `sweptFully` requires
that no stretch of any in-coverage street is left un-spoken-for, above the
same 25 m floor as §4.4's sliver rule.

Every row may also carry `note` — free text about *this row*. It exists so
the map tool can round-trip a file without eating anything: a caveat
that matters belongs in data the tool preserves, not in a JS comment it would
regenerate away.

**A proposal on a textual document may also lack its street** (2026-12-04).
A sentence that dedicates, opens or names a street, or shows it in use, is a
`state` row, and the documents tool adds one from an excerpt in two steps:
first the name, the words as written and what it attests, then the street and
its two ends on the map. Between the two the row has no `street`, `from` or
`to`:

```js
{ kind: "state", name: "high-street-chinatown", asWritten: "High street",
  attests: "planned-on", says: ["sec-2-name"], confirmed: false }
```

That is allowed only while `confirmed: false` and only where the document
has no sheet, the same allowance a sheet's proposal has for a missing name
id. The generator skips every proposal, so nothing reaches the map; the tool
will not confirm such a row, and the checker makes a confirmed one an error.
Unlike a renaming (§5.6) a state row has no way to say one end is not known:
it has its whole stretch or none.

### 5.6 Change rows: what a renaming does and does not say

*Settled and built 2026-09-04; formerly handbook/change-rows-amendment.md,
whose history is in git.*

**What went wrong.** Boylston Street once had exactly one row in the whole
corpus — `{ kind: "change", from: "figueroa-gov", to: "boylston", street:
"Boylston Street", fromCross: null, toCross: null }` — and came out `attested:
true`, `knownFraction: 0.98` along its whole modern length: a
documented-looking blue over ground nothing says was ever built. Figueroa,
Central and Georgia had the same shape of problem. Three mechanisms compounded:

- **A renaming was read as testimony about pavement.** §6.2a's table gave
  `change` no existence axis, but `tools/generate.js` counted it and §8 listed it
  among the positive rows. The wrong passage was the one in code.
- **`null` meant something different on a document with no sheet.** On a
  plat, `fromCross: null` means the street's own end *inside the coverage
  polygon*. `ord-4093` is textual, its coverage a box over the whole city, so
  `null` quietly meant **the whole modern street**.
- **Derived ends were written as though the document said them.** Both
  Figueroa rows carried `toCross: "Pico Boulevard"`; neither document says
  Pico. Pearl's south end *was* at Pico, but that comes from MR 3-32 (1875) and
  MR 7-21 (1885). Of the six change rows then in the corpus, three had a
  boundary no document states written into them in the source's voice.

**Scope is declared, never inferred.** A renaming document quantifies either
over the name or over a stretch:

- **Unqualified** — *"Pearl Street shall be known as Figueroa Street."* Every
  stretch bearing the first entity on that date takes the second, wherever it
  is. No extent is stated because none is meant.
- **Qualified** — *"Figueroa Street north of Pico shall be known as Boylston
  Street."* That stretch, and only that stretch.

Which one it is cannot be read off whether `fromCross`/`toCross` are present;
the corpus broke that inference in both directions. `figueroa-gov → boylston`
had no crosses and is qualified (read off Herald reports, the ordinance text
still pending) — read as unqualified, all of Figueroa would become Boylston.
`chapules → pearl` had a cross and is unqualified. So a row with no extent is
ambiguous between "the document didn't qualify it" and "the qualifier hasn't
been transcribed", and the two must not share a representation. Hence
`scope`, required on every change row:

| `scope` | means | extent | row carries |
|---|---|---|---|
| `whole-name` | every stretch bearing A takes B | derived, never authored | no `street`, `fromCross` or `toCross` |
| `extent` | this stretch of A takes B | authored by a human, `confirmed: false` until checked | `street` required, crosses as resolved |
| `extent-unresolved` | a change happened; which ground is not established | none — draws nothing | nothing, or what is known so far: `street` and both ends, at least one of them `{ unknown: true }` (below) |

The third state is not a placeholder. A row in it carries a real fact — two
entities and a date — and belongs in the name's prose history ("renamed per
Ordinance 4093"); it simply puts nothing on the map. Rule 4's "unknowns stay
unknown", applied to extents.

Moving a row between the second and third states is something the documents
tool does (2026-12-03): the map in a row card takes a modern street and its
two ends, writes `scope: "extent"` with `street`, `fromCross` and `toCross`,
and sets `confirmed: false`, whatever the row was before; clearing the stretch
makes the row `extent-unresolved` again. It can also say that a row read the
document's scope wrong: a `whole-name` row becomes `extent-unresolved`, to
have its stretch chosen, and a row on a stretch becomes `whole-name`, losing
the stretch it carried, since such a row has none of its own. Either way the
row goes back to `confirmed: false`, because what it claims has changed. The
scope is still what the DOCUMENT says; the button is for a reviewer who has
just read the clause, not a way to make a row draw.

**An end that is not known yet** (2026-12-03). Often one end of a stretch can
be matched to a modern street and the other cannot, and the choice used to be
between guessing it and writing `null`, which says "the street's own end" and
is how a row comes to claim a whole street. So an end may be
`{ unknown: true }`. A stretch with such an end is not a stretch: the row is
`extent-unresolved`, draws nothing, and carries what has been worked out.

```js
{ kind: "change", from: "diamond-street", to: "second-street",
  scope: "extent-unresolved",
  street: "2nd Street", fromCross: { unknown: true }, toCross: "Glendale Boulevard", … }
```

The generator never reads it: it leaves every row that is not `extent` before
it looks at a street or an end, so the map is the same byte for byte with or
without what is recorded (checked on the corpus the day this was added). The
checker holds the shape: if `street` is there, both ends are stated, each a
cross street that meets it, `null`, a point (§5.4) or `{ unknown: true }`, and
at least one is unknown; and an `extent` row with an unknown end is an error,
so the marker cannot be read as anything else by flipping the scope. Because
nothing is drawn, recording this on a confirmed row leaves it confirmed; the
row goes back to `confirmed: false` when it becomes an `extent`, or stops
being one. What was deliberately not built is drawing "at least the first
block" from the known end: that is a boundary no document states.

**Unqualified: derive the extent, never author it.** The change applies
wherever the corpus independently says A held immediately before the date —
the same move §3 makes for spelling periods ("dates are derived, not
authored"), and it buys the same things: it self-corrects as the corpus grows
and cannot freeze a guess. The generator holds `whole-name` rows back until
every authored row is placed, then expands each, **in date order**, onto every
record where its `from` holds. "Holds" counts `state` rows for A *and* change
rows whose `to` is A, which is what makes a chain work; ground where A is
attested only *after* the change date is left alone (M.R. 66-35 was recorded
May 1897 and still letters the pre-February names — `date` is the content
date, §4.1); and the inherited extent is clipped to the renaming document's
own coverage. Where the corpus knows nothing, the change draws nothing —
correct, not a gap.

The acceptance case was Figueroa, with the Pico crosses stripped. Three Ord
sheets letter Grasshopper in 1849; the 1874 report moves that ground to Pearl;
the 1897 ordinance moves Pearl's ground — its own 1875 sighting plus
everything inherited — to Figueroa. South of Pico, where Grasshopper was never
lettered, Pearl never arrives and the 1897 change never fires, so `beyond Pico
(original Figueroa St)` survives, Figueroa by 1885, untouched. The Pico
boundary is derived from where the names are lettered, not from anyone having
typed it.

**Qualified: record the words, author the ground.** The document's wording is
testimony; the resolved extent is research. *"Figueroa north of Pico"* is 1897
Figueroa and 1897 Pico, and resolving it to modern pavement is exactly the
inference rule 2 exists to catch. So an `extent` row is a researched row like
any other, `confirmed: false` until a human has checked it, and its verbatim
wording travels with it through `says` (§5.7). **No resolver is built, on
purpose.** A directional or two-ended qualifier looks calculable, but where
the grid rotates and the numbering shifts *the stretch of A between X and Y*
need not pick out one connected corridor, and a resolver trusting name plus
direction walks into rule 2. Carrying the words means a future resolver can be
*checked against* the human answers on disk.

**Why there is no "known name, unknown existence."** Kenny, 2026-09-04, and it
is what justifies deriving the extent:

> any segment of modern Boylston whose existence on a particular date is
> unknown will also have unknown name — since we don't know if it was directly
> built as Boylston either before or after the renaming, or built as Figueroa
> and then renamed, or built as something else and included in a second
> renaming.

Name knowledge comes from documents that letter a corridor, and a document
that letters a corridor draws it. So known-name implies known-existence, and
the derivation can never produce ground with a name and no existence. The
converse does occur and is modelled: an `unnamed` row attests existence
without a name.

**The Georgia hole, and the decision to accept it.** Landing the derivation
moved four streets. Boylston and Central were expected; Georgia was the
finding. `georgia-bell` had **no state rows anywhere** — its existence was
prose spelling periods — so its unqualified respelling had no ground to land
on, and the authored `street: "Georgia Street"` had been the only thing
putting that entity on that pavement, and the only thing resolving an OSM
bind made ambiguous by `georgia-east` sharing the spelling. Without it modern
Georgia Street carries **no name entity at all**. (`vine-central` has no state
rows either, and survives only because its row is `scope: "extent"`.) Three
options were on the table: accept the holes, fill the corpus first, or re-read
the Georgia row as qualified once the ordinance text arrives. **Kenny's call
(2026-09-04): accept the holes.** The rule does not want weakening; the corpus
wants filling, and handbook/WANTED.md lists the sheets that would do it.

What the hole taught is that an authored `street` on a change row can place
an entity with no evidence behind it, silently. So `tools/check-model.js`
**warns** on a `whole-name` change whose `from` no document grounds — no
`state` row letters it, and it is not the `to` of an earlier change that
chains from one (High → Walters → Ord: nothing letters Walters, and it still
holds ground; counted since 2026-09-18). The generator also records a change
that lands nowhere in its report notes.

**On the existence axis**, every change row is inert today — see §6.2a and §8.
The intended rule is that an `extent` row attests its stretch, since an
ordinance naming a stretch asserts the street was there to be renamed;
§12 lists it as not yet built.

### 5.7 `excerpts` — how a textual document carries its evidence

*Settled and enforced 2026-09-04, piloted on `documents/lah-1874-02-27/`.*

On a plat the evidence is ink, and a row quotes it in `asWritten`. On a
textual document the evidence is a **sentence**. So a textual document carries
`excerpts`, verbatim and in document order, and each row points at the ones
that license it:

```js
excerpts: [
  { id: "petition",
    text: "The owners of property on Grasshopper street petition for the name " +
          "Pearl street; others for Union Avenue. A heavy discussion ensued when " +
          "the first named petitioners won, and Pearl street is to be the new name." },
  { id: "ordinance-carried",
    text: "A ordinance changing Grasshopper street to Pearl street was carried." }
],
rows: [
  { kind: "change", from: "chapules", to: "pearl", scope: "whole-name",
    says: ["petition", "ordinance-carried"], ... }
]
```

**Enforced by `tools/check-model.js`:** every row of a `form: "textual"`
document carries `says`, and every id in it names an excerpt the document
carries; excerpt ids are unique and each has text; a textual document with
rows and no excerpts is an error. It is an error and not a warning because a
plat's coverage polygon is what stops a claim outrunning its document, and a
textual document has no polygon — the quoted sentence is the only thing
bounding what it may be read to say.

**Placeholders.** Where no warrant has been quoted yet, a row cites an excerpt
whose id begins `PLACEHOLDER-` and whose text says, in square brackets, why.
The checker warns on every row that cites one, so the debt is counted rather
than hidden. `ord-4093`'s placeholders exist for a reason worth knowing: the
manuscript's nearest lines for Boylston and the Georgia respelling are floor
motions amending the **draft** (§5.8, Form 5), which edit the instrument
rather than the city — quoting them would have looked like evidence.

**The rules.**

- **Verbatim.** Excerpts are `asWritten` for prose: OCR slips, "A ordinance",
  period spelling all stay. Corrections go in the row's `note`.
- **`…` marks elision**, and the excerpt list is not a claim to completeness —
  `sweptFully` says whether the document was read through.
- **An excerpt nobody quotes is still worth keeping** if it bears on reading
  one that is.
- **Not everything in an excerpt becomes a row.** "others for Union Avenue" is
  a name proposed and rejected: it never named the street, so it is not an
  entity and gets no row.
- **What the text does not place, the text does not attest.** The same 1874
  column mentions "Bunker Hill Avenue" without saying which street; that went
  to research-leads.md, not into a row. A claim that cannot be pinned to a
  quoted sentence has nothing holding it down.

**Why named excerpts rather than the whole text with offsets.** Considered and
rejected:

- **The relation is many-to-many.** Two passages license the one 1874 row (the
  decision and the enacting act); and the Feb. 14, 1874 petition renames Bull →
  Castelar *and* Hornet → Yale in one sentence — one excerpt, two rows.
- **Offsets are brittle.** Any correction to a transcription silently
  re-points every row that indexes into it, and the failure is invisible.
- **Ids are diffable, survive re-transcription, and read in the row**, which
  is where somebody confirming it is looking.

The whole text still has a home, `transcription` (§4). Excerpts are the
load-bearing quotes and live beside the rows, not in a companion file: the
confirm step (rule 5) is "check this row against the source", and it should
not need two files.

**An excerpt no row cites is work not done, or a sentence that will never bear
a row, or one waiting for the corpus to hold its streets, and the three must
not look alike** (2026-12-04). 758 of the corpus's
875 excerpts were cited by no row that day, and nothing said which were
which. So an excerpt may carry `noRow`, with the reason, from a closed list
that lives in `data/doc-text.js` (`NO_ROW`), where the documents tool writes
it and `tools/check-model.js` reads it:

| `noRow` | the excerpt… |
|---|---|
| `"context"` | is a heading, a date, a certification: it supports rows without being one |
| `"not-a-renaming"` | changes no street's name |
| `"not-in-corpus"` | names streets the corpus does not hold yet: off the map as it is now, or with no name entity. **Not final.** These will bear rows when coverage grows, so they are a list to come back to (`laterExcerpts()`, the tool's "Not in corpus" filter). Off the map is one way of not being in the corpus, so the two are not told apart |
| `"other"` | another reason |

```js
{ id: "certification", noRow: "context", text: "I hereby certify that the foregoing ordinance …" }
```

A row that cites an excerpt marked `noRow` is an error: the excerpt bears that
row, so the mark is wrong. Nothing in the generator reads the field. An
excerpt every row of a document cites (the certification above, once rows
exist) needs no mark: it is cited.

### 5.8 The grammar of a renaming statement

*Read 2026-09-04 off the Feb. 1897 council minutes (the manuscript) and the
Herald's print of the same committee report — roughly sixty statements.* They
fall into six forms, and **two of the six are not change rows at all**.

The ordinance's own formula, from floor motions quoting it — *"That the name of
that certain street known as and called **Wood Avenue from Morrison Road to
Soto Street**, is hereby changed to **Griffin Avenue**"* — puts an optional
extent inside the subject. That is where `scope` draws its line too, so marking
it is transcription rather than interpretation.

| form | example | row |
|---|---|---|
| **1. Bare pair** — by far the commonest, roughly forty of sixty | "Wolfskill Avenue \| Central Avenue" | `whole-name` |
| **2. Two anchors** | "Vine Street from Second to First changed to Central Avenue"; "Short Street from Fourth to Santa Fe Grounds \| Fourth Street" | `extent` |
| **3. One anchor plus a direction** | "Walnut Street, from Main North \| Avenue 20" | `extent` |
| **4. Restoration** | "The name Ruth Avenue restored." | **not a change row** |
| **5. Amendment to the draft's text** | the name "De La Guerra Street" as mentioned in the draft of said ordinance be changed to "Boylston Street" | **not a change row** |
| **6. Duplicate assignment** | "Canada Street \| Avenue 33" and "Lacy Street \| Avenue 33" in one set | whichever was law; one was corrected later |

- **An anchor need not be a cross street** ("Santa Fe Grounds"): resolving a
  landmark is research, not arithmetic.
- **Form 3 is fully qualified.** The open end is bounded by the direction
  word, not absent — the shape once mistaken for "one end stated, one open".
  It is also the hardest to resolve: "from Main north" is only as good as our
  knowledge of where that street ran in 1897.
- **Form 4 withdraws a change the draft would have made.** Nothing on the
  ground changes name. It still dates a *negative* — Ruth Avenue was still
  Ruth in February 1897, which is what proves the Ruth → Stanford swap
  postdates the ordinance. (An *enacted* change back to an earlier name, such
  as the 1908 Orange repeal, is not Form 4: it is an ordinary change row that
  produces a genuine revival.)
- **Form 5 is the trap in the 1897 material.** It edits the instrument, not
  the city. De La Guerra was never law — the Feb. 2 version was returned
  unsigned and its vote reconsidered — so `figueroa-gov → de-la-guerra →
  boylston` would put a phase on the map that never existed. A committee
  report is a list of amendments to a draft, and its left-hand column mixes
  names that existed on the ground with names that existed only in the
  commission's proposal: Alcantara, Escalon, Chicote, Negrete, Zaragoza and
  Primero were *coined* by the commission, so "Alcantara Street | Taylor
  Street" means "the draft would have said Alcantara; make it Taylor". Which
  reading holds for a given line cannot be settled from the committee report
  alone — it needs the ordinance text, or a pre-1897 map lettering the left
  name. Until then a line drawn from a committee report is at best
  `extent-unresolved`, and possibly not a renaming at all.
- **Form 6** is not a modelling problem, but it is a reason never to merge
  two entities silently because they end up spelling alike.

The general lesson: **the verbatim wording has to travel with the row.** Every
distinction above is visible in the words and invisible in the resolved
extent.

## 6. Generation

### 6.0a `NAME_CATEGORY_INDEX` — every entity's categories, by id

`tools/generate.js` emits a map from entity id to its categories with the tree's
ancestors folded in, covering every entity that appears anywhere on the map,
current or former.

It exists for one job the segment fields cannot do. A segment carries
`formerCategories` as a flat union of the categories of every former name on
that stretch, with no ids attached — fine for painting a stretch violet, useless
for counting, because a name that ran along three stretches would be counted
three times. `nameHistory[].entityId` supplies the ids; this supplies their
categories. The Highlight list uses the pair to show **current (current and
former)** beside each node: `A person 18 (31)`, and `…family of the owner or
subdivider 0 (2)`, where every such name has since been replaced.

`index.html` has shown both numbers since the 2026-09-19 switchover; before it,
the map read the hand-made data file, which had no ids in its `nameHistory`
and so could show only one.

### 6.1 Segments

Segments are the **maximal stretches of a street whose name-timeline is
constant.** Take every row touching a street, project its extent onto the
street's geometry, cut at every extent boundary, then **merge adjacent
intervals whose timelines are identical.**

The merge step is not optional. Documents end mid-block, so raw boundaries
proliferate; without merging you get twenty segments where there are three.

**Two intervals merge only if they would produce the same ENTRY**, not merely
the same timeline. A segment carries more than its name history — the dates
derived from its rows (§6.4) and whether any document speaks about it at all
(§6.6's `attested`) — and merging on the timeline alone spreads those across
ground they were never about. `unnamed` rows are how this surfaced: they make
no timeline period, because there is no name to put in one, but they do date
the roadway (§5.2a), so an interval carrying one merged with the interval next
door that did not. The Ord survey's unnamed stretch of 11th Street then read as
dating the whole street east of Figueroa to 1849, including the half past Main
that the 1849 grid never reached.

**Two intervals with the same timeline are the same segment even when
different documents attest them.** A multi-sheet map (§4.4a) tiles a street
across several sheets, each sheet witnessing its own stretch; if the identity
of the witness is part of what makes a timeline distinct, the street comes out
in one piece per sheet, each repeating the same history. The merged segment
cites the union of the documents behind it. Note that this is not the
rectangle rule below and does not depend on it: the sheets abut, every metre
is directly attested, and nothing is being inferred.

### 6.2 Timelines and the constancy rule

Within a segment, a name's period runs from its earliest sighting to its
latest, **and the gap between two sightings of the same name is filled** — if
a name is attested in 1875 and again in 1888 with nothing contradicting it
between, the segment simply bore that name 1875–1888. Viewers see a gap only
where two *different* names meet without a change row pinning the transition.

A `change` row pins a transition to a date and overrides the inferred bracket,
on whatever ground its `scope` gives it (§5.6): wherever A held for
`whole-name`, its own stretch for `extent`, nowhere for `extent-unresolved`.

**How it is computed (since 2026-11-17): a walk, not a bracket.** The evidence
on one elementary interval is sorted by date and read once. The unit is a
*run*, a stretch of time during which one name holds the ground:

- a sighting of the name in force extends the run (the constancy rule above);
- a sighting of another name ends the run at "?" and starts a new one "by"
  that date;
- a change row A → B ends A's run and starts B's on its date. If A is not the
  name in force, A is implied on this ground up to that date; if B is already
  in force by an earlier sighting, the change still dates the transition;
- the name OSM gives the ground takes the last run, or a run of its own with
  no start.

A name that comes back therefore has two runs, which is all a revival is
(§12), and a renaming, its repeal and the renaming again are four runs
(Orange → Wilshire → Orange → Wilshire, 1908–1924). Every name with more than
one run on a stretch is listed under "Revived names" in `generated/report.md`,
because a row on the wrong street makes the same shape.

One exemption: a name that a change row ended, and that never holds the ground
again, is not revived by a later sheet that still letters it. A plat surveyed
before an ordinance and recorded after it is evidence about itself; its
sighting is filed with the run the change closed.

Spelling periods (§3) are cut inside a run from that run's own evidence. Each
sighting is matched to the spelling it letters, among those whose prose dates
admit its date, and the run begins at the spelling its first evidence shows.
An undated respelling is dated "by" the first sheet that letters the new
form. **The prose dates of a spelling period are printed only on ground where
that name is the first thing known**: never ahead of, or around, another name
a document puts there. `tests/test-timeline.js` has a case for each sentence
above.

### 6.2a The rectangle rule — filling the spatial axis

§6.2 fills the **time** axis freely and the **space** axis not at all. A name
attested in 1875 and again in 1888 held the segment throughout; a name attested
on one stretch and again on the next stretch, by two different sheets, produces
two segments that repeat the same history. That asymmetry is not principled, it
is just what got built first.

The rule below fills space the way §6.2 fills time. It is stated in terms of
**two independent axes of evidence**, and getting them apart is most of the
work:

- **existence** — was there a street on this ground at this date? Attested by
  `state` and `unnamed` rows alike (§4.2's four `attests` values), denied by
  `absent`.
- **name** — what was it called? Attested only by `state` rows, contradicted by
  a `state` row for a different entity or by a `change` row.

**The rule fills the name axis and is clipped by the existence axis.** A name
may not be inferred onto ground that is not yet known to have been a street:
two sightings of one name in 1888 and 1897 at opposite ends of a street say
nothing about the far end *in 1888* if the far end was not planned until 1893.
Without this clip the rule would quietly manufacture streets.

#### The existence frontier

For one continuous run of pavement `R` and a date `t`, the **planned hull**
`planned(R, t)` is the convex hull, within `R`, of every interval carrying a
`state` or `unnamed` row from a document dated at or before `t`.

Hull, not union: a street shown planned at both ends by 1888 was planned in the
middle. This is the same inference as the name rule, one axis down, and it
should be as visible as the other — see *Grades of support* below.

`absent` **cuts the run.** An interval that some sheet dated `t′` says carries
no street is not part of `planned(R, t)` for any `t ≤ t′`, and the hull may be
taken on either side of it but never across it. A sheet saying "nothing here"
in the middle of a corridor is exactly the evidence that the corridor was not
one street yet, and hulling over it would erase the finding. (`absent` says
nothing about `t > t′`; ground can be platted after a sheet shows it empty. A
row attesting a street *earlier* than an `absent` on the same ground is a
conflict to report, not to resolve — see §9.)

`unnamed` is the useful asymmetric case, and the reason §5.2a earns its keep:
it **confirms existence and says nothing about the name.** A sheet that draws
the roadway and letters nothing on it extends the planned hull and does not
block the name rectangle.

#### The name rectangle

For an entity `E` on a run `R`, build the grid whose columns are the elementary
spatial intervals (§6.1's cuts) and whose rows are the distinct document dates.
Mark each cell:

- **attests `E`** — a `state` row for `E` covers that interval at that date;
- **contradicts `E`** — a `state` row for a different entity covers it, or a
  `change` row falls on that date within it.

Then fill **the union of every uncontradicted box** (formulation settled
2026-08-31): for each set of sightings of `E` on the run, form the product of
their spatial hull and their temporal hull; a box containing any cell
contradicting `E` contributes nothing; each surviving box is filled, clipped
at every date `t` to `planned(R, t)`.

Hulls *of sightings*, not "maximal uncontradicted rectangles" — an earlier
draft said the latter, and it licenses more than intended: since unexamined
ground never contradicts, a maximal rectangle extends past the outermost
sightings, across every unexamined column to the end of the run and beyond
the first and last dates. That is extrapolation wearing interpolation's
clothes. Bounding boxes of sightings interpolate only — the same inference
as the planned hull, one axis down.

The union over sighting-sets is what makes cascading safe and
order-independent: three sightings along a street fill one span (their joint
box); a contradiction inside a box kills that box while every smaller box
excluding it survives, so a contradiction in the middle of three sightings
*splits* the result rather than blocking it. A single sighting's box is the
sighting itself — nothing to fill; a rectangle still needs two corners.

#### What each row kind does to each axis

| row kind | existence axis | name axis |
|---|---|---|
| `state` for `E` | attests | attests `E`; contradicts every other entity |
| `state` for another entity | attests | contradicts `E` |
| `unnamed` | attests | says nothing — does not block |
| `absent` | denies; cuts the run for hull purposes | nothing to say |
| `change` A→B at `t`, `whole-name` | — (the ground is already attested by whatever put A there) | pins a transition wherever A holds (§5.6). Settled 2026-08-31: it implies the ground WAS A before `t` and B after — so for a third entity `E ∉ {A, B}` it contradicts at **all** dates, for `E = A` it contradicts after `t`, for `E = B` before `t`. A respelling row (`from === to`, §5) contradicts nothing for its own entity — it pins a form boundary inside one lineage |
| `change`, `extent` | — today; intended: attests the stated stretch (§12) | as above, on the stated stretch only |
| `change`, `extent-unresolved` | nothing | nothing drawable; prose only |
| `annotation` | only if the row asserts existence | only if it asserts a name |
| `vanished` | not on a modern run at all | — |

#### Grades of support, and why the rule needs them

The precondition "nothing contradicts" is **nearly vacuous in this corpus.**
Most ground has never been covered by any document, so "no map gives another
name in between" is true almost everywhere, and a rule resting on it alone
would fire almost always — "always merge" wearing a justification.

What rescues it is the distinction the model already pays for: silence that was
*looked at* versus silence that is merely absence. Every metre a filled
rectangle covers is one of three grades:

1. **attested** — a row letters the name on this ground.
2. **swept-silent** — no row, but the ground lies inside the coverage of a
   document with `sweptFully: true` that lettered nothing there. This is
   evidence (§4.5): someone examined it and found nothing to say.
3. **unexamined** — no document's coverage has ever included it. This is not
   evidence of anything.

All three may be filled; **they must not be presented alike.** A segment whose
extent came partly from grade 3 may not carry an origin line reading "labeled
'Stanford Ave' on sheet 4" across ground sheet 4 never lettered. The generated
segment carries which grade each part of its extent came from, and the origin
line names the bridge: *"labeled 'Stanford Ave' on sheets 2–5; the block
between them carries the name by inference, with nothing recorded against it."*

This is the same discipline §5.4 applies to extents and §6.3 applies to `how`:
the model is allowed to infer, and is not allowed to let an inference wear the
clothes of testimony.

#### Cases

| case | result |
|---|---|
| same name, adjacent stretches, same sheet-set | merge (this is not even inference — see §6.1) |
| same name, adjacent stretches, different sheets of one map | merge |
| same name, stretches a block apart, 1888 and 1897, nothing between | fill; the bridge is grade 2 or 3 |
| …and a third sheet letters a different name on the block between | two rectangles, split at the contradiction |
| …and a `change` row falls in 1893 anywhere in the span | no fill across 1893; fill either side |
| …and the block between carries an `unnamed` row | fill, and the block is grade 1 for existence |
| …and the block between carries an `absent` row dated 1890 | no fill across it at any date up to 1890 |
| same name at both ends, far end not planned until 1893 | fill 1893 onward only; the 1888 claim stops at that date's planned hull |
| same name either side of a pavement gap | never fill across the gap (§6.1) |
| one sighting only | nothing to fill — a rectangle needs two corners |

#### Open questions

- **Vacation.** The existence frontier is monotone: once planned, planned. Real
  streets get vacated, and `vanished` rows record the extreme case. Whether a
  vacation should retract the hull, and what evidence would license it, is not
  settled here.
- **How far is too far.** The rule has no distance limit. Two sightings of a
  common name at opposite ends of a long street would fill everything between.
  A cap is one answer; a *report* — how many segments were produced by bridging,
  and how much of each is grade 3 — is the cheaper one and should come first.
  Settled in part (2026-08-31): the modern OSM sighting is a legitimate
  corner. A historical sighting of the still-current name plus OSM fills the
  span since — the Alameda case, attested as existing for a long time under
  one name, and that fill is wanted; anywhere the name changed in between, a
  `state` or `change` row contradicts and splits. The existence clip keeps
  the fill off ground not yet planned at each date, and the bridging report
  remains the guard on what's left.
- **`exhaustive-in-scope` documents.** Ordinance 4093 claims to list every
  renaming on its date. That should let a rectangle span it as a strong grade 2
  rather than merely uncontradicted, and the rule does not yet say so.
- **Grades on the existence axis.** The planned hull is itself an inference and
  presently carries no grade. It probably wants the same three.

### 6.3 `how`, derived

- entity appears where it had no prior presence → **origin**
- entity's extent grows contiguously → **extension**
- entity arrives on an extent another entity simultaneously vacated →
  **renaming**
- …and the arriving entity also vacated a *different* roadway in the same
  window → **transfer** (the Figueroa 1897 signature)

Derive only where the rows support it; otherwise leave `how` absent. Never
guess — evidence density varies, and a renaming looks like a transfer when
you simply haven't recorded where the name came from.

**`extension` needs a dated sighting adjacent to earlier dated ground.** An
undated arrival next to older ground is not enough, and the rule is
deliberately symmetric. The case that set it was the 3rd Street acceptance
test (2026-08-24): the hand-made data called Main to Alameda "presumably an
eastward extension", and on this street's *western* reach the same presumption
is a trap — the 1894 "Third St" is Miramar. So the hedge went, and this is the
one place the generator is more conservative than the hand data chose to be.

**Unsupported arrival dates are left blank, not presumed.** The same test
dropped "presumably folded in during the Feb. 1897 renaming" from two 3rd
Street stretches: it cited an article that does not name them. The generator
says "arrival on this stretch not directly documented" and gives no date.
When the full text of Ordinance 4093 arrives and `ord-4093` can be marked
`sweptFully`, its exhaustive-in-scope listing or silence will settle each
stretch mechanically, which is strictly better than a presumption.

### 6.4 `planned` / `built`

Computed independently from the four `attests` values (§4.2):

- **planned** — the earliest `planned-on` if any exists (an exact date), else
  the earliest `planned-by` (rendered "by 1875").
- **built** — the earliest `built-on` if any, else the earliest `built-by`.
- **Inference:** if a street was planned *on* a date and is attested built
  *by* that same date, it was built on it — collapse to the exact date. Only on
  an exact match. A `built-by` EARLIER than the planning date says the street
  existed before it was dedicated, which is paper catching up with pavement and
  not a date to sharpen.
- **OSM does not feed `built`.** It attests `built-by` the extraction date for
  every living street, so counting it would render every unresearched segment
  "built by 2026" — true, and worth nothing. Where OSM is the only `built-by`,
  `built` stays "not yet researched" (§4.1's tertiary rule, applied here too).

Hope Street's two decades between paper and pavement stop being a hand-written
caveat and become the visible distance between two derived dates.

### 6.5 Search index and derived disambiguation

The generator emits a prebuilt index — one row per (form, name entity) with
the label **already resolved** — so the browser holds no rule logic.

**Expand renderings when building the index**, per §3 — *specified, not yet
implemented (§12): the index currently stores one canonical key per form, which
folds ordinals and type abbreviations but does nothing for middle initials.*
Numerals both ways
("Third"/"3rd", "Avenue Twenty"/"Avenue 20"), street-type abbreviations, and
optional middle initials ("Cesar Chavez"/"Cesar E Chavez"). Most type
abbreviations are literal prefixes of the full word, so "Santee St" already
matches "Santee Street" without help; the table strictly needs only the ones
that aren't — `Ct`/Court, `Blvd`/Boulevard — but carrying the full table costs
nothing and is more robust.

**Match on any token, not just the whole string.** Typing "20" should reach
"Avenue 20", where the type word is a prefix rather than a suffix, and
"Chavez" should reach "Cesar Chavez".

Labels: a form unique to one entity displays alone. A form shared by several
displays with a disambiguator — the authored one if present, otherwise
derived. **The derived one is currently the modern street name** —
`Georgia Street (3rd Street)` — which is enough while no two entities share a
form on the same street, and `tools/check-model.js` errors the day two do (§9). A
richer derivation is deferred (§12).

**Derive locality, don't author it, in the normal case.** The namesake is the
*worst* discriminator for the collisions that actually occur — where entities
differ is where they are and what became of them. (Beware the tempting
counter-example: 9th Street surviving on Olympic *and* on James M. Wood is
**one** entity that lost two stretches to two renamings, not two entities. It
needs no disambiguation at all.)

Every derived-without-authored disambiguation is listed in a generated report
so a human can consider writing a better one ("west downtown" beats "James M.
Wood to Chick Hearn"). Generated reports live under `generated/` with a header
saying they are overwritten every build.

### 6.6 Output requirements

Generated `generated/streets-data.js` keeps today's consumable shape — the map, the
checker and the report scripts read it unchanged — plus: each segment's
name-periods carry **both the form in force and the entity id**, so
spelling-set matching and entity queries work without loading the document
corpus.

Each segment also carries **`attested`** — true when any row on it comes from
a document other than the OSM base map. It is what the default colour scheme
(§8) asks about, and the generator is the only thing positioned to answer it.

**Carry every link through.** A generated segment's sources come from the
document registry (title, url, date) joined with the name's own origin
citations and `namedAfterLink`; nothing is retyped. This is worth stating
because the hand-authored file currently repeats itself badly: 329 source rows
across 140 entries resolve to just 148 distinct URLs — the Ord survey is
re-described by hand 31 times, the Wolfskill Orchard Tract map 8 — and the
generator's job is to make each document described once and cited everywhere.

## 7. What the generator does not own

`namedAfter`, `namedAfterLink`, `categories`, notes about a naming claim,
annotations, and every authored disambiguation. It computes structure; it
never invents meaning.

It does have to **carry** that meaning out, all of it. An entity's public
`note` reaches the segment: on a former name through its history line, and on
the current name as the segment's own note, joined with any annotation rows.
Where `namedAfter` is null the note is the only thing the project has to say
about the naming — Ceres Avenue linked the Roman harvest goddess and printed
not one word about why she might be on a subdivided orchard.

## 8. Map requirements (on generated output)

Color schemes, one active at a time, with the legend reflecting the active one:

1. **Default** — grey if the segment has no sighting but `osm`; blue if a
   document speaks about it. **Per segment, not per name**: the generator
   answers this with `attested` on each segment, and the map reads that field.
   Deciding it from the current name
   instead — is its entity a stub? — paints a whole numbered street blue on
   the strength of one `data/names.js` entry, so blue comes to mean "somebody has
   heard of this street" rather than "here is a document about this ground".

   **Amended 2026-08-31: `attested` counts POSITIVE rows only** (`state`,
   `unnamed`, `annotation`). An `absent` row is testimony of the
   opposite sign — "attested as existing" and "attested as not-yet-existing"
   must not look alike — so an absent-only segment stays grey, its finding
   surfaces in the popup via the generated `absentAsOf` field ("No street
   yet as of 1849"), and the rows wait for scheme 4.

   **Amended 2026-09-04: and not `change`,** which that list wrongly included
   and §6.2's table had always excluded. A renaming is a fact about NAMES: it
   says this name became that one, not that any particular pavement was there
   to carry it. The ground it truly applies to is ground some other document
   already put the name on — so where another row attests, a change row adds
   nothing, and where none does, it is not testimony about that ground at all.
   Counting it gave Boylston Street `attested: true` and `knownFraction: 0.98`
   along its whole modern length on the strength of one ordinance row, over
   pavement nothing says was ever built.

   This is conservative rather than final: a **qualified** change — one naming
   the stretch it applies to — does assert that stretch existed to be renamed.
   Rows have declared their kind since 2026-09-04 (`scope`, §5.6), but the
   generator still counts no change row, `scope: "extent"` included; letting
   those attest their stretch is listed in §12. Under-claiming was chosen over
   over-claiming deliberately (rule 4).

   **Blue is a saturation ramp, not one color.** The generator emits
   `knownFraction` per attested segment: the fraction of [1850,
   extract-date] whose state the derived timeline PINS — a documented name
   period (from its pinned start or earliest dated sighting, through its
   pinned end, the extract date, or its latest dated sighting when the end
   is "?"), or documented not-yet-existence (years up to an `absent`
   sighting, the frontier being monotone; years before the ground's first
   period when it begins with an exact planning act). The "?" gaps between
   names, un-dated early history, and years before a "by" date all count as
   unknown. Full `#2e6f9e` only at 1.0; the map ramps paler grey-blue as the
   number falls, keeps a floor that still reads as "documented" beside grey,
   and caps the ramp when `built` is unresearched (pavement is outside
   `knownFraction`, but a segment missing it should not read as settled).
   The popup states the number in years. When the rectangle rule (§6.2a)
   lands, its grade-3 (unexamined-bridge) years should count fractionally
   here, not fully — the two features want the same machinery.
2. **Name category** — single-select (radio, not checkboxes), normally folded
   under a caret. "Origin unknown" is a category here rather than its own base
   color; the current violet base color retires.
3. **Age: earliest document showing the segment existed.**
4. **Age: latest document showing it did not yet exist** — requires §4.4
   coverage extents. These two converge as research completes; the *gap*
   between them is a natural later view, since it maps how well-pinned each
   segment is.

   **Built 2026-09-22** as the "Colour by" menu on `index.html`. The generator
   emits, per segment, `earliest: { year, kind }` (the earliest `state` /
   `unnamed` row, planned or built; `kind` is `"exact"` for a `-on` row and
   `"by"` for a `-by` one) and `absentYear` (the latest `absent` row dated
   *before* `earliest`, so an absence after the ground is attested, which is
   a vacation or a disagreement rather than "not yet", does not count). Both
   schemes share one binned sepia ramp, oldest darkest (1849, 1850–69, then
   by decade to the 1890s, 1900–19, 1920 on), because the dated ground is
   bunched before 1900. Scheme 3 draws a `"by"` date dashed, since the street
   may be older than the year shown.

Search: typing matches against **all recorded forms**, historical included, so
"Zarago" finds the entity however a document spelled it. Matching segments
color three ways — currently bearing a matched form, formerly bearing one,
neither — and searching replaces the active scheme while typing, restoring it
when cleared.

**Selecting anything fits the map to it.** Picking an entity from the dropdown
or following a cross-link zooms and pans to the bounds of the highlighted
segments, with padding. Without this the feature is actively confusing:
highlights land off-screen with no indication of which way to scroll. Note
that a transferred name can highlight two widely separated places at once
(Figueroa's donor and receiving roadways), so fitting to the union may zoom
out further than expected — if that proves annoying in practice, the fix is a
match count with next/previous stepping, not abandoning the fit.

**Cross-links are saved searches.** Clicking `[[name:<id>]]` in a popup does
exactly what typing that form and picking that entity from the dropdown does:
returns to the base map with the search active, the three-color highlight
applied, and the view fitted. That keeps one mechanism rather than inventing a second navigation
path — but it must select the *entity*, not merely fill the text box, since
typing "Georgia" matches two entities and the link means one of them. The
dropdown therefore lists streets alongside names, so `[[street:<key>]]`
(highlight that roadway's segments) is the same gesture. Links never target a
generated segment id, which is not stable across builds.

## 9. Validation

The checker gains: every row's name id exists (or resolves through an alias);
every street and cross-street exists in geometry; extents parse and lie on the
named street; `change` rows only on documents that attest transitions;
respellings carry a `toForm`; every change row declares a `scope`, and only an
`extent` row carries `street`/`fromCross`/`toCross` (§5.6) — a `whole-name`
change nothing grounds is a warning; a `textual` document carries no
alignment, no pixel ring, no pixel extent and no trace (§4.1a), and every row
on one cites excerpts it carries in `says` (§5.7), with a warning for each
`PLACEHOLDER-` cited; annotations carry a source;
and **an ambiguity the generator cannot resolve into distinct labels is an
error** — which will fire retroactively on an old entry the day new coverage
introduces a collision. That is intended, and the check models the label the
generator actually derives (the street name) rather than a stand-in, so it can
fire at all.

Also: pixel-space extents and traces require the document to have an
`alignment` (§4.6), and `vanished` traces need at least two points.

**Three checks were specified here and are deliberately not implemented:**

- *Pixel extents within the image's bounds.* The checker would have to read the
  render's dimensions, which means decoding a PNG in the checker for a class of
  error the map tool cannot produce — it only writes pixels you clicked on.
- *An `absent` row overlapping a `state` row is a contradiction.* Overlap is
  not the right test. Two rows meeting at a single point, or overlapping by a
  metre where a cross-street snapped slightly differently, are not
  contradictions, and the threshold that separates those from a real conflict
  is a judgement the checker cannot make. The real defence is the sweep gate,
  which accounts for ground rather than comparing rows.
- *`sweptFully: true` requires every in-bounds segment accounted by some row.*
  This one is real, but it lives in the map tool, which is the only thing that
  holds the coverage geometry — see MAP-TOOL-SPEC.md. The checker enforces the
  half it can: every row `confirmed`.

## 10. Build

Generate into `generated/streets-data.js` and commit it: the git diff is the safety
net, showing exactly what a document or entity change did to the map. CI
regenerates and fails if the committed artifact differs, or it would silently
go stale. The file has a do-not-edit header and a checker rule to match
(`tools/check-data.js --require-generated`). Once generated segmentation stops
being surprising, the artifact can move to build-time-only. *(All in place
since 2026-09-19; the output is byte-deterministic, and the header carries no
build date, so the CI diff is exact.)*

**The switchover is a big bang, deliberately.** The generator does not merge
with, or fall back to, hand-authored entries: on the day it lands, every
street is generated. Two reasons. A passthrough path doubles the model
surface — two kinds of entry, two code paths, two things to check — and this
repo has evidence that partial migrations linger: the 2026-07 note saying
"migrate the remaining band-only segments as each gets touched, no big-bang
rewrite needed" is still outstanding. And the safety net is already in place:
`legacy/streets-data-2026-08.js` plus git history.

Big bang applies to the *switchover*, not the validation — see §11.

## 11. Acceptance test

**Regenerate 3rd Street and diff against `legacy/streets-data-2026-08.js`.**
It is the exemplar — seven segments, extents already reasoned out from the
Thomas, Wolfskill and Washington tract maps, including the Georgia St stretch
and the Arnold St stretch whose identification came from map alignment. If the
generator reproduces that segmentation and those timelines, the model works.
If it emits nine segments, or loses the Georgia stretch, the model is wrong
and we have learned it cheaply.

Validation is incremental even though the switchover isn't (§10). Prove the
model on 3rd Street first and iterate there, where a wrong answer is cheap;
then encode the rest of the corpus; then, before the switch, **diff the full
generated output against `legacy/` street by street and account for every
difference** — each one is either a demonstrable improvement (a claim the old
entry over-stated, a segment boundary the evidence actually supports) or a
bug. Unexplained differences block the switch.

First documents to encode, in order:

1. **`mr003-060-p1` / `mr003-060-p2`** — Thomas Tract (1875), already
   transcribed; sheet 1 touches Garey and Hewitt, sheet 2 touches 2nd and 3rd.
2. **`ord-4093`** — the 1897 ordinance's in-coverage rows, all `change` kind,
   `completeness: "exhaustive-in-scope"`. This is where the deferred 1897
   apply pass goes, rather than into hand-edits we would throw away.
3. The name entities those two touch — a handful, including both Georgias and
   the Figueroa lineage.

## 12. Deliberately deferred

- The **rectangle rule** (§6.2a) is specified and not implemented. §6.1's
  document-identity merge — the prerequisite, and pure bookkeeping where
  §6.2a changes what the map claims — is done (2026-08-31).

- **Richer derived disambiguation** (§6.5) is specified and not implemented.
  The derived label is the modern street name; the spec once described
  locality plus, for a dead form, a date range and successor
  (`Georgia Street (by 1875–1897; now 3rd Street, Alameda to Santa Fe)`). Worth
  keeping as a description because the *problem* is real: two entities sharing
  a form on one street render identically. `tools/check-model.js` now catches that
  case rather than letting it through, so this is a display improvement, not a
  correctness hole.

- **Rendering expansion in the search index** (§6.5) is specified and not
  implemented. Middle initials ("Cesar Chavez" / "Cesar E Chavez") are handled
  nowhere; ordinals and type abbreviations are folded by canonicalisation
  instead, which is equivalent as long as the browser canonicalises the query
  the same way.

- **`coverageExcept`'s stretch form** (§4.4) narrows the map tool's sweep gate
  but does not narrow the generator's hull: a stretch excluded there is still
  clipped to the polygon and still contributes. Fixing it means the coverage
  hull becoming a set of intervals rather than one, which reaches every caller,
  so it waits for a reason to do it properly. The whole-street form works as
  specified. Nine documents use the stretch form today.

- **A qualified change attesting its stretch** (§5.6, §6.2a). A `scope:
  "extent"` row asserts the street was there to be renamed, and should count
  toward `attested` per the document's `attests`. The generator still excludes
  every change row from `attested` (§8), which under-claims on exactly those
  rows — Central Avenue's two qualified stretches, for instance.

- Restructuring nameHistory dates from strings into `{ earliest, latest }`.
  The derived model wants it; it is a migration across every entry and should
  wait until the generator has proven itself.
- Rendering derived brackets as prose in popups.
- The bracket-width ("how well pinned") color scheme.
- ~~Whether a revived name resumes its old entity or begins a new one~~ —
  resumed: one entity, two periods (built 2026-09-17; the split is reported
  under "Revived names" in `generated/report.md`, since a row on the wrong
  street produces the same shape). Since 2026-11-17 this is no longer a
  special case: the timeline is a walk (§6.2) and a name may have any number
  of periods on one stretch.

## 13. Roadmap — wanted, not yet specified (2026-09-10; trimmed 2026-09-21)

§12 is what the spec describes and the code does not yet do. This section is
the other list: changes we want that the spec does not yet *describe*. Each is
sized and argued in **handbook/ROADMAP.md**, under the same number; an item
moves from there into the body of this spec when its design is settled, and out
of both when it ships.

1. **Fewer segments on the map, nothing lost.** Measured 2026-09-07: of 371
   segment boundaries, 23 marked a change of name; the rest marked where a
   document's coverage ends. Three steps — split the display unit from the
   evidence unit (a segment carries *stretches*), then §6.2a and its existence
   hull, then a `continues` mark for streets drawn off the sheet's edge.
2. **Proceedings.** A renaming is a sequence of petition, referral, adoption,
   veto, approval, repeal, reported by many documents proposing different
   things; most textual documents carry no rows because nothing in the model
   connects them. A first-class `proceedings/<id>.js` carrying the steps and
   the rows that took effect, hand-written first, a review tool (ROADMAP §2)
   after. Also holds the change-row questions still open (`basis` for a
   resolved extent, `ord-4093`'s `built-by`, `exhaustive-in-scope` as negative
   evidence, `annotation` rows and `attested`, cross-document excerpts,
   clippings). The generator's A → B → A → B limit, which held back the 1908
   Orange → Wilshire pair, was lifted 2026-11-17 (§6.2).
3. **Historic sheets on the public site**, drawn through their §4.6
   alignments and masked to their coverage; first step, a coverage-ring layer
   from a generated `documents.js`.
4. **The paper trail in the popup**, once 2 exists.
5. **Display modes:** the grid as of a year (three states — known present,
   known absent, unknown — plus vanished lines within their attested window);
   colour by earliest attestation (§8 schemes 3 and 4, built 2026-09-22).
6. **Search folds renderings** — built 2026-09-22: `index.html` matches the
   query on canonical tokens with the generator's own tables (`SEARCH_CANON`).
7. **Categories** — built 2026-09-15 (the vocabulary and tree live in
   `data/site-config.js`). Left: empty nodes, one judgment-call tag, and the
   rationale not recorded elsewhere (tree vs plant).
8. **A second neighbourhood, and the large serial sheets** — ADDING-A-
   NEIGHBORHOOD.md and SERIAL-SOURCES.md, plus what a one-affine tool does
   with a sheet that needs several.
9. **Smaller items:** the §6.2a bridging
   report, and two map-tool gaps (export notes for the next AI pass; `basis`
   not editable in review).
10. *(ROADMAP's suggested order.)*
11. **Left over from the switchover:** legacy cleanup, and what
    `tools/check-data.js` is for now.
12. **Smaller jobs from the 2026-12 review**, each self-contained: an About
    page and a phone layout for the public map, the Overpass download moved
    out of it, tests that slice code out of files, unapproved public prose, a
    plain page of every name, repository weight, CLAUDE.md's length, `.git` in
    Dropbox, and a few loose ends in the data.
