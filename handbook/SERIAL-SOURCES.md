# Serial sources: Sanborn atlases and city directories

Recorded tract maps are *origin* documents: they say who platted a street,
when, and often after whom. Sanborn fire-insurance atlases and city
directories are a different kind of evidence — *serial* sources, the same
ground re-recorded every few years — and they answer a different question:
what was this stretch called in year X, and between which two years did that
change?

The two kinds are complementary, and the serial ones should usually come
first. One Sanborn pair brackets a renaming across a whole neighborhood in a
single pass, and that is what tells you which streets have a question worth
spending a NavigateLA lookup and a tract map on. But a Sanborn sheet never
names a namesake — only the tract map, the ordinance, the newspaper, or a
biography does. Sweep with the serial sources; explain with the origin ones.

## What each source proves

- **Sanborn sheet** — the name in use on those few blocks at the sheet's
  edition/correction date. Contiguous coverage, so one sheet documents many
  streets at once. Silent on namesakes; blind to unbuilt streets.
- **City directory street section** — the name in use citywide in that year,
  usually with the street's extent stated in cross-streets. Annual, so the
  brackets are tight. Records usage, not law.
- **Recorded tract map** — the platted name, the recording date, the
  subdivider and the surveyor, on one subdivision's blocks (TRACT-RESEARCH.md).

All three feed the same loop: read a document once, fully, and apply it to
every street it touches — MAP-TOOL-GUIDE.md for the sheets, NAME-RESEARCH.md
for the namesakes.

## Sanborn fire insurance atlases

- Library of Congress collection (free, public domain, partial coverage):
  https://www.loc.gov/collections/sanborn-maps/
- LAPL's guide to the L.A. set, including its street index and the volume
  key map: https://www.lapl.org/collections-resources/research-guides/sanborn-atlases
- ProQuest Digital Sanborn Maps (1867–1970) — many more years than LOC has
  online, but it needs a library card, so it is a human-only path.

**L.A. city editions**, per LAPL's guide: 1888 (downtown only), 1894
(slightly wider), 1906 (updated through ~1930), 1950 (corrected), then
1960/1962/1963/1967/1970 for the city. LOC's online coverage is partial.

### The dating caveat that matters most

Bound Sanborn volumes were kept current by pasting correction slips over the
base sheets, for decades — LOC dates the volume checked in 2026-08 as
"1906 – Jun 1950." A sheet from such a volume is therefore a palimpsest, and
the edition date is **not** the date of every feature on it. Consequences:

- Prefer 1888 and 1894 as clean anchors; treat the 1906 volumes as
  "1906 or later" unless the sheet itself dates the correction.
- Cite the correction state, not just the edition:
  `{ title: "Sanborn fire insurance map, Los Angeles, vol. N, sheet NN (1906 edition, corrected to [date shown]) — labels this stretch \"Palm St\"", url: "https://www.loc.gov/item/…" }`
- When a name appears on what is visibly a pasted slip, say so — the slip's
  own date is the claim, not the volume's.

This is a genuinely different risk from a recorded map, which is frozen at
its recording date. It cuts the other way too: a paste-on is itself dated
evidence of a change, which is exactly what this project wants.

### Index first — the cheap pass

Every volume carries a street index and a key map to the edition. The index
is a name→sheet lookup, which means that read across editions it is a **name
gazetteer per year**: transcribing the index sheets of 1888, 1894, 1906 and
1950 yields an existence timeline for every street in the city from roughly a
dozen images, with no plat-reading at all.

Two reasons to do this before reading any sheets:

1. It is the prioritization tool — it says which names appear, disappear, or
   move between editions, i.e. which streets have a question at all.
2. It is text, not plat ink, so it sidesteps the stage-2 visual-grounding
   bottleneck (PIPELINE.md) almost entirely.

### Reading sheets

Same **downloads-first** rule as tract maps: get the images into the project
folder, then read them locally (`pdftoppm`/render, crop, zoom) rather than
squinting through a browser viewer.

Access, verified 2026-08: LOC **item pages** read fine through a fetch tool,
but the collection search, the JSON API (`?fo=json`) and the IIIF manifest
all return 403 to automated fetching. So acquisition is a browser or human
step — the same division of labour every recorded map already uses.
⚠ FAMILY-NAMES.md ("Method note worth keeping") reports a loc.gov item page's
`?fo=json` file list, and the ALTO XML behind it, **working 2026-09-14**;
CLAUDE.md says the Chronicling America API is retired — check before relying on
either reading.

For georeferencing, Sanborn is friendlier than an 1890s plat: north-up,
consistent scale, and a street network much closer to the modern graph, so
one alignment per sheet covers many streets and the classical-CV
auto-alignment idea (PIPELINE.md, reduction 2) has better odds here than
anywhere else in this project. Everything else is unchanged — above all the
rule that identification is by geometry, never by name.

### Annexed cities

Sanborn published Hollywood, Highland Park, San Pedro, Venice, Eagle Rock and
the rest as their **own** city volumes before annexation, so search LOC by
those city names, not "Los Angeles," as coverage grows. Annexation is also a
renaming event class in its own right: duplicate names with existing L.A.
streets had to be resolved at or after annexation, which makes the
pre- and post-annexation editions of an annexed city a natural bracket.

## City directories (LAPL ResCarta)

- https://rescarta.lapl.org/ResCarta-Web/jsp/RcWebBrowse.jsp

Holdings seen 2026-08: L.A. city directories **1873–1907** (some years in
several editions), plus a separate "Los Angeles Street – Reverse Directories"
sub-collection.

**Access:** ResCarta is a JavaScript app — its browse links are
`javascript:void(0)` and fetch tools see nothing usable. Browser (Claude in
Chrome) or human, the same class as NavigateLA and CDNC.

What they offer this project:

- A street/avenue guide section listing each street with its extent in
  cross-streets — extent language in exactly the form `from`/`to` wants.
- Annual granularity: a name that changes between the 1896 and 1898 editions
  is bracketed within a year or two, far finer than Sanborn's decade gaps.
- ~~A name-conversion table after a mass renaming.~~ **Tested 2026-08,
  negative:** the 1898 directory prints no list of the 1897 changes, and the
  1897 edition says it already incorporates the 326 council changes without
  tabulating them. Worth knowing as a general lesson about this source: the
  directories absorb a renaming silently, so they bracket a change but do not
  document it. (The ordinance itself is now identified as No. 4093 N.S.,
  Ordinance Book IV p. 337 — see
  `documents/ord-4093/omnibus-1897-renaming-council-minutes.md`.)
- The reverse/street directories add house numbering, which is how to tell
  renumbering apart from renaming.

**Caveat:** a directory records usage, not law. It can lag an ordinance by an
edition, or print both names during a transition. Strong for brackets, weak
as a date for the change itself — pair it with the ordinance trail rather
than substituting for it.

### The directory maps

A directory is not only a text source. Several editions were issued with a
folding **city map** bound in or sold alongside — for Los Angeles these are
usually *Maxwell's*, published with "Maxwell's Los Angeles City Directory and
Gazetteer of Southern California". They are ordinary drawn evidence: a dated
citywide street map, from the same year as a street list that gives extents in
cross-streets, which is an unusually good pairing.

Two consequences for this project:

- **A directory edition can become two documents**, not one — the street
  section (`form: "textual"`) and the map plate (`form: "drawn"`), sharing
  `title` and `url` and differing in `shortTitle`, per MODEL-SPEC §4.4a. The
  map tool handles the plate exactly like any other sheet; the street section
  waits on a tool for written evidence.
- **There is no single repository.** Copies are scattered across university
  and library digital collections, one edition at a time, and finding a given
  year is a search rather than a lookup. Known copies:
  - Penn State's map collection has a Maxwell's directory map of Los Angeles:
    https://digital.libraries.psu.edu/digital/collection/maps1/id/30379/
  - Calisphere/OAC has the 1897 map accompanying Maxwell's directory:
    https://calisphere.org/item/ark:/13030/hb7c60119v/
  - LAPL's map research guides are the best index of what exists:
    https://www.lapl.org/collections-resources/research-guides/maps-los-angeles

  Add copies here as they are found; the list is the closest thing to an
  index this project will have.

## Not yet tried: other citywide maps and series

Added 2026-11-17 from a web search for sources this project has never opened.
Every entry was confirmed to exist at the place given on that date, except
where it says otherwise. None has been read, aligned or cited yet, so what
each "attests" below is what that kind of document can attest, not a finding.
Library-only sources of the same sort are in IN-PERSON.md §6.

### Maps that letter street names across the whole city at one date

These are name sightings like a Sanborn sheet's, and each is one large sheet
or a bound set of plates, so each is also a test of ROADMAP §8 (a sheet too
big for one alignment).

- **Baist's Real Estate Atlas of Surveys of Los Angeles** — 1905 (26 plates),
  1910 (34), 1914 (44), 1921 (49), 1923 (49), per David Rumsey's catalogue
  note; a dealer has also described a 1913 printing. Block-by-block plates
  much like Sanborn's, with tract names and an index to tracts. The 1921
  edition is scanned twice: David Rumsey (List No. 6812) and LAPL's Map
  Collection (https://calisphere.org/item/4de1accab8820a3abbc3e9863590180f).
  LAPL's scans are also on Wikimedia Commons, as files named *Baist's real
  estate atlas of surveys of Los Angeles, California, 1921 (31285).jpg* and
  onward, which matters because Calisphere item pages are robots-blocked.
  Editions other than 1921 were found only as library catalogue records (the
  Osher Map Library holds 1910 and 1921). **Dating caveat, the same kind as
  Sanborn's:** Rumsey's note says the 1921 copy has updates pasted in whose
  dates are unknown, so a name on a plate is "by the copy's last paste-in",
  not "by 1921", until the plate is checked for slips.
- **The citywide wall maps.** LAPL's guide *Representative Maps in Los Angeles
  History and Growth* (https://lapl.org/node/11185) lists the standard ladder
  with its aperture-card numbers: Hansen 1857, Stevenson 1876, Wildy 1877
  (county; "difficult to read"), Stevenson 1881 (county), Stevenson 1884
  (held: `documents/stevenson-1884-hi-res`), Rowan 1888 (county), Grider 1895
  (city), Wright 1898 (county), Rueger 1902 (Greater Los Angeles), Whitlock
  1906 (city), then Bridwell 1929, Saunders 1930, Clason 1931, Hosking 1934
  and Metsker 1942. With the Violé 1904 map (IN-PERSON.md §1) these are a
  dated rung every few years from 1876 to 1906. Only the 1884 has been
  located as a scan; the others need finding one at a time, starting from that
  guide. UCLA holds a 1900 tracing of the Stevenson 1876 city map (the Olmsted
  zanja map).
- **WPA Land Use Survey maps for the City of Los Angeles, 1933–1939** — 345
  hand-coloured sheets in ten books, drawn for the Department of City
  Planning; USC Digital Library (https://calisphere.org/collections/27356/,
  and digitallibrary.usc.edu). Book 8 is "Downtown Los Angeles and Hyde Park
  to Watts District". Lot-level, street names lettered, the whole city in one
  six-year window: the natural 1930s rung, and the one that reaches past the
  last Baist.
- **Street guides** — LAPL's History department keeps a file of them
  (research guide "Maps of Los Angeles"): Gillespie's guide 1925 and 1929,
  Renie 1931, a 1923 guide published by the Lyon moving company, and Thomas
  Brothers from 1946. Not found online. A guide is a street list plus maps,
  so it is the directory pairing above, forty years later.
- **USGS 1:24,000 quadrangles, 1920s** — *Los Angeles* (1928), *Hollywood*
  (1926), *Glendale* (1928). They letter only the principal streets. Free as
  GeoPDF from the USGS store and through the USGS topoView viewer; USC has the
  same sheets as *Historical California Topographical Maps, 1894–1968*.

### Sources that date pavement, not names

These show that a roadway existed. They would enter the model as `unnamed`
rows (MODEL-SPEC §5.2a), feeding planned/built and never a timeline.

- **Bird's-eye views**, Library of Congress panoramic maps; item pages fetch
  normally. Glover 1877 (https://www.loc.gov/item/75693093/, looking south)
  and the Brooklyn Land and Building Co. view of the same year from the east
  (https://www.loc.gov/item/75693092); Pierce / Semi-Tropic Homestead Co. 1894
  (https://www.loc.gov/item/75693096/); Birdseye View Publishing Co. 1909
  (https://www.loc.gov/item/2005632465/). LOC also has *Los Angeles as it
  appeared in 1871*, but it was issued in 1929, so it is a reconstruction and
  not an 1871 document. Perspective drawings, "not drawn to scale" in LOC's
  own notes: they cannot be aligned, so the most they give is "a street is
  drawn here", and only where the drawing is unambiguous.
- **USGS 15-minute *Los Angeles* quadrangle**, 1:62,500, 1894 and 1900
  editions (https://store.usgs.gov/product/847195 for 1900). Surveyed, so it
  aligns; streets are unlabelled lines.
- **Aerial photographs.** UC Santa Barbara holds the Fairchild collection and
  the FrameFinder index (https://guides.library.ucsb.edu/geospatial/airphotos);
  flight C-1930, flown 16 Dec. 1931 at 1:7,200, covers central Los Angeles
  (index: https://mil.library.ucsb.edu/ap_indexes/c1930/C_1930.pdf). UCLA
  Geography's Spence and Fairchild archives are obliques, 1918–1971
  (https://www.geog.ucla.edu/air-photos). Verticals align like a map. Useful
  for the freeway-era changes no tract map records.

### Around the Plaza

- **A. G. Ruxton, map of the old portion of the city surrounding the Plaza,
  12 March 1873** — manuscript, in the Huntington's Solano-Reeve collection,
  scanned in the Huntington Digital Library
  (https://calisphere.org/item/bdf40c1ec680656fd9d346a188fde147). It is the
  ground of four entities waiting in `data/names-new.js`: `bath-street-plaza`,
  `wine-street-plaza`, `calle-de-los-negros`, `marchessault-street`.

### Outside the city limits

For when coverage reaches unincorporated ground or another city.

- **Los Angeles County Assessor's Road Maps, 1860–1897** — 372 manuscript
  maps of county roads, at the Huntington and scanned in its digital library
  (finding aid: https://oac.cdlib.org/findaid/ark:/13030/kt9779s45s/).
- **Los Angeles County Board of Supervisors road records, 1873–1902** — the
  road books that established county roads; Huntington, finding aid only
  (https://www.oac.cdlib.org/findaid/ark:/13030/c81n85ss/).
- **County of Los Angeles Land Use Survey maps, 1936–1939** — the county
  counterpart of the WPA city survey, 17 atlases at the Huntington
  (https://oac.cdlib.org/findaid/ark:/13030/c8668gh0).

### Named but not located

- **A Dakin fire-insurance atlas of Los Angeles.** Dakin Publishing Co. of San
  Francisco was Sanborn's western competitor from about 1885, and LAPL's map
  librarian names "the Sanborns, Baist or Dakin" together as the atlases for
  tracing the city's growth. No Los Angeles Dakin volume, date or scan was
  found in this search. Ask LAPL's map librarian before looking further.
- **Census population schedules** (1880, 1900–1950) carry the street name in
  the margin of each sheet, so they are dated sightings of names in use. Not
  looked into for this project; `stevemorse.org` (WebFetch only, CLAUDE.md)
  maps a street to its enumeration district.

## Conventions (proposed; not yet exercised)

- One folder per sheet, as for every document: `documents/sanborn-1894-v1-s12/`
  and `documents/directory-1897/`. A Sanborn sheet is `form: "drawn"` and goes
  through the map tool like a plat. A directory's street section is
  `form: "textual"` and has no tool yet. Where a sheet carries text worth
  having verbatim — an index page, a long street table, correction-slip dates
  — it gets a Part A transcription beside the document file
  (`handbook/TRANSCRIPTION-TEMPLATE.md`).
- `tools/check-data.js`'s `PRIMARY` regex recognises `loc.gov` and
  `rescarta.lapl.org` (since 2026-11-16). A source from another host in the
  list above (USC, the Huntington, Wikimedia Commons, David Rumsey) needs
  adding there when the first document cites it, so the primary-anchor count
  stays honest.
