# tests/

The test suites. Run from the project root (`node tests/<name>.js`); each
script resolves the project root for itself, so the working directory doesn't
matter. None of them writes to project data. The browser suites drop a
screenshot (`review-mode.png`, `preview-colours.png`) in the working directory.

| suite | what it tests | run it after changing | needs |
|---|---|---|---|
| `test-doc-geometry.js` | the geometry core (`data/doc-geometry.js`), against the live MR066-035 alignment and real street geometry | `data/doc-geometry.js`, alignment maths | node |
| `test-review.js` | map-tool's review model, **extracted from `utilities/map-tool.html`**, not copied | `utilities/map-tool.html` (review mode) | node |
| `test-names-tool.js` | names-tool's surgical save: an exact round trip on the real `data/names.js`, plus promotion, rename and edit composed | `utilities/names-tool.html` | node |
| `test-timeline.js` | the generator's timeline (`timelineFor`, **cut out of `tools/generate.js`**, not copied): the order of names on one piece of ground, on made-up evidence. Revival, a renaming repealed and re-enacted, a sheet that still letters a name an ordinance ended, spelling periods | `tools/generate.js` (timelines) | node |
| `test-documents-tool.js` | the documents tool's file surgery (`data/doc-text.js`, required, not sliced out of the page): confirming one row changes one line and can be taken back byte for byte; a row in plain words; giving a change row its stretch and clearing it, an end that is a point or not known included; switching a row between the whole name and a stretch; adding a row at the end of the file (a renaming, or a name on a street with its stretch chosen afterwards) and removing one; marking an excerpt as bearing no row; finding the street names a sentence uses (`namesIn`) and whether the map knows a name held in a year (`heldIn`); which rows are flagged as having no stretch, an unknown end or an open end; and `data/street-ground.js` (crossings in order, the pavement between two of them, the map's stretches that carry a name) on a made-up grid. On made-up files, and on **every textual document in `documents/`**, where every `extent` row must resolve on the real streets | `data/doc-text.js`, `data/street-ground.js`, the generator's or checker's rule for where two streets meet, or the way a textual document file is written | node |
| `browser-test.js` | `utilities/map-tool.html` in a real browser: panels visible, buttons working, `TASK.md` naming every row kind. Reads no real document: every sheet it opens is a fixture | `utilities/map-tool.html` | Playwright (assistant's sandbox) |
| `names-browser-test.js` | `utilities/names-tool.html` in a real browser, on a throwaway copy of the project whose name files and documents are made up (`fixtures/names-tool/`) | `utilities/names-tool.html` | Playwright (sandbox) |
| `documents-browser-test.js` | `utilities/documents-tool.html` in a real browser, on a throwaway copy of the project with made-up documents (`fixtures/documents-tool/`): what is listed under each filter (the three row filters and the excerpt filter included, which also narrow what is shown) and what Find reaches, the clip and its tabs, each kind of row explained, Confirm writing the file through a stand-in for the folder handle, and the map in a row: what is drawn (read back off the Leaflet layers), the form's street and ends (a cross street, a point clicked on the map, not known), and the stretch it writes; and excerpts: a row added from one, a row removed, one marked as bearing no row or as waiting on the corpus; words in the Find box narrowing rows and excerpts; and the other streets a row's words name, drawn and underlined. Needs `npm install leaflet@1.9.4 --no-save`, as preview-test does | `utilities/documents-tool.html`, `data/doc-text.js`, `data/street-ground.js` | Playwright (sandbox) |
| `preview-test.js` | `index.html` over the generated data: reads the polyline colours back (all three colour schemes), and drives the search box and permalinks | `index.html`, `tools/generate.js` | Playwright + `npm install leaflet@1.9.4 --no-save` (sandbox) |

Kenny's machine has no Playwright, so the four browser suites run in an assistant's
sandbox, and since 2026-12-03 in GitHub Actions
(`.github/workflows/browser-tests.yml`). That workflow runs only when a push
changes the code these suites test, and it does not gate the deploy. **If a
suite starts reading a new file, or a tool starts loading one, add it to the
`paths` list at the top of that workflow**, or the suite will not run when
that file changes.
They need `utilities/project-info.json`, which is gitignored (the launchers
write it, and the CI job writes its own). Without it, four failures come from
the sandbox, not the code: browser-test's "every file the page asks for
exists" and "it names the folder to pick", and names-browser-test's two 404s.
To run them anywhere else: `npm install --no-save playwright leaflet@1.9.4`,
then `npx playwright install chromium`, or set `CHROMIUM_PATH` to a Chrome
that is already installed. preview-test refuses the basemap tiles, so no run
draws on the OpenStreetMap tile servers.

**Don't test against the live corpus.** A check that needs a particular
stretch, label or gap in `documents/` fails as soon as a sheet is added or
reviewed, even when the code is fine. Seven did, by 2026-09-20. Build the
situation synthetically, or state the rule and check it across the whole map
(preview-test's colour checks). browser-test does both:
- **plain function calls on made-up runs**: the "which run a row is about"
  and "answering a gap on awkward geometry" sections;
- **made-up sheets over made-up streets**, for everything that needs the page
  itself: the review model, the popup, its buttons, the sweep list.

The sheets live in **`tests/fixtures/`**, committed, and browser-test's server
hands them to the map tool as if they were in `documents/`: a request for
`documents/_x/…` is answered from `tests/fixtures/_x/` when that folder
exists. Nothing is written into the real `documents/`, and the suite passes
with `documents/` empty (checked 2026-09-20).

| fixture | what it's for |
|---|---|
| `_main-test` | the sheet the run opens first and keeps coming back to: popup, confirm, trace, split, Tab, the brief and its name candidates |
| `_gaps-test` | stretches no row speaks for: the sweep list, the gap card and its buttons, re-classifying and deleting rows |
| `_shapes-test` | branches and rings |
| `_bare-test` | a document file written the old broken way |
| `names-tool/` | for names-browser-test: a small `names.js` and `names-new.js` in the real files' shape (each entity notes which check it serves), and two sheets, one of them cited by an entity it does not letter |
| `documents-tool/` | for documents-browser-test: a made-up newspaper report with one row of each kind and two images, a document with nothing waiting, one with no rows, a sheet (which must not be listed), the name entities their rows use, and a made-up grid of five streets with the generated map that would go with it (`streets-geometry.js`, `streets-data.js`) |
| `streets.js` | every made-up street, in metres, with each sheet's place in that layout |
| `entities.js` | the made-up name entities the fixtures' rows use |

The streets and entities are added to the page at the start of the run. They
must never go into `data/streets-geometry.js` or `data/names.js`. The sheet
images are blank placeholders, and only their size matters. Scan pixels are
metres, so a row's `{px}` extent can be read straight off `streets.js`. Where
two made-up streets cross, give them a shared vertex, as OSM ways share a
node: the tool finds "where X meets Y" from the vertices, and a crossing
between vertices is 25 m off the line.

To test a new shape end to end, add a street to `streets.js` and a row to
whichever sheet it lies on. Opening a sheet takes the view to it, so a
fixture out in the bay is on screen as soon as it loads.

**Where real data is the point.** `test-documents-tool.js` walks every textual document in `documents/` on
purpose: its claim is that the documents tool can address any row of any real
file, so the real files are the test. It expects no particular document or row,
so adding, confirming or removing one cannot break it. `test-doc-geometry.js` reads the live
M.R. 66-35 alignment and the real street geometry on purpose. It checks that
the map tool puts real ground where it belongs (3rd × Bixel, the streets
inside that sheet), and it derives every expectation from the current
alignment, so re-aligning the sheet can't break it. `test-names-tool.js` round-trips
the real `names.js` because that file's hand formatting is what the surgical save
must preserve. **Checks on the corpus itself** (redundant sources, citations
of the wrong sheet) belong in `tools/check-model.js`, which runs on the real
data every time, not in a browser test.

Before trusting a new check, break the code it guards and watch it fail. Every
check in the synthetic sections was tried that way on 2026-09-20.

**Check that the pass count went up, not just that the suite is green.** A
suite that throws early, or an assertion that measures nothing, also looks
clean (see CLAUDE.md).

The data **checkers** (`check-model`, `check-data`, `check-legacy`; the first
two gate the deploy) are not here. They live in `tools/` with the other command-line
helpers.
