// tests/documents-browser-test.js — drives utilities/documents-tool.html in a real browser.
// Run: node tests/documents-browser-test.js   (needs playwright; see tests/README.md)
//
// tests/test-documents-tool.js covers the file surgery, which is the part that
// can damage data. This covers what can only be seen rendered: that the list
// shows the right documents, that a clip actually loads, that a row is
// explained in the words its scope calls for, that the filters pick out the
// documents and rows they say they do, that pressing Confirm
// writes the file the surgery says it should, and that the map under a row
// draws the stretches it says it draws and writes the stretch that was chosen.
//
// It works on a COPY of the project in a temp folder, and the documents and
// names in that copy are MADE UP (tests/fixtures/documents-tool/), so nothing
// here depends on what is in the real corpus and nothing can touch it.
//
// THE WRITE IS REAL as far as the page can tell. The browser's folder picker
// cannot be driven from a test, so the page is handed a stand-in for the
// folder handle that reads the served files and keeps what is written to it.
// Everything from Confirm to the last byte of the new file runs as it does
// for a person; only the browser's own permission prompt is not exercised.

const PROJECT = require("path").join(__dirname, ".."); // the project root: this script lives one folder down
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path"), os = require("os");
const T = require("../data/doc-text.js");

const ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "documents-tool-test-"));
for (const f of ["index.html", "utilities/documents-tool.html", "data/doc-text.js",
                 "data/site-config.js", "data/street-ground.js"]) {
  fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true });
  fs.cpSync(path.join(PROJECT, f), path.join(ROOT, f));
}
// The launchers write project-info.json; the test writes its own, so the
// folder name it expects on screen is one it chose.
fs.writeFileSync(path.join(ROOT, "utilities/project-info.json"),
  JSON.stringify({ folder: "fixture-project", path: ROOT, note: "written by documents-browser-test" }));
const FX = path.join(__dirname, "fixtures/documents-tool");
fs.cpSync(path.join(FX, "names.js"), path.join(ROOT, "data/names.js"));
fs.cpSync(path.join(FX, "names-new.js"), path.join(ROOT, "data/names-new.js"));
fs.cpSync(path.join(FX, "documents"), path.join(ROOT, "documents"), { recursive: true });
// The map section reads the street geometry and the generated map. Both are
// made up here too: a grid of five streets and what a map of them would say.
fs.mkdirSync(path.join(ROOT, "generated"));
fs.cpSync(path.join(FX, "streets-geometry.js"), path.join(ROOT, "data/streets-geometry.js"));
fs.cpSync(path.join(FX, "streets-data.js"), path.join(ROOT, "generated/streets-data.js"));
// Leaflet comes from a CDN on the page and from node_modules here, as in
// preview-test.js:  npm install leaflet@1.9.4 --no-save
let LEAFLET;
try { LEAFLET = path.join(path.dirname(require.resolve("leaflet/package.json")), "dist"); }
catch (e) {
  console.error("leaflet is not installed. From the project root:\n  npm install leaflet@1.9.4 --no-save");
  process.exit(1);
}
const BLANK_PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==", "base64");
// A folder with no .js yet (git keeps no empty folders, so it is made here)
// and a parked one: neither is a document.
fs.mkdirSync(path.join(ROOT, "documents/fx-bare"));
fs.mkdirSync(path.join(ROOT, "documents/_fx-parked"));
fs.writeFileSync(path.join(ROOT, "documents/_fx-parked/_fx-parked.js"),
  fs.readFileSync(path.join(FX, "documents/fx-report/fx-report.js"), "utf8").replace('id: "fx-report"', 'id: "_fx-parked"'));

const ORIGINAL = fs.readFileSync(path.join(FX, "documents/fx-report/fx-report.js"), "utf8");
const FILE = "documents/fx-report/fx-report.js";

const MIME = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".png": "image/png" };
// Directory listings matter: the tool finds documents/ and each document's
// images by reading the server's index, as the launcher's server gives it.
const server = http.createServer((req, res) => {
  const rel = decodeURIComponent(req.url.split("?")[0]);
  const f = path.join(ROOT, rel);
  if (!f.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  fs.stat(f, (e, st) => {
    if (e) { res.writeHead(404); return res.end(); }
    if (st.isDirectory()) {
      const items = fs.readdirSync(f, { withFileTypes: true })
        .map(d => `<li><a href="${d.name}${d.isDirectory() ? "/" : ""}">${d.name}</a></li>`).join("");
      res.writeHead(200, { "Content-Type": "text/html" });
      return res.end(`<html><body><ul>${items}</ul></body></html>`);
    }
    res.writeHead(200, { "Content-Type": MIME[path.extname(f)] || "text/plain" });
    res.end(fs.readFileSync(f));
  });
});

let pass = 0, fail = 0;
const ok = (n, c, d) => c ? (pass++, console.log("  ok  " + n))
                          : (fail++, console.error("  FAIL " + n + (d ? " — " + d : "")));

(async () => {
  await new Promise(r => server.listen(8125, r));
  const exe = process.env.CHROMIUM_PATH;
  const browser = await chromium.launch(exe ? { executablePath: exe } : {});
  const page = await browser.newPage({ viewport: { width: 1500, height: 950 } });
  // No request leaves the machine: Leaflet from node_modules, a blank tile
  // for every map tile.
  const offline = async (p, leaflet) => {
    await p.route(/tile\.openstreetmap\.org/, r => r.fulfill({ contentType: "image/png", body: BLANK_PNG }));
    await p.route("**/leaflet*.css", r => r.fulfill({ contentType: "text/css",
      body: fs.readFileSync(path.join(LEAFLET, "leaflet.css"), "utf8") }));
    await p.route("**/leaflet*.js", r => leaflet === false ? r.abort() : r.fulfill({ contentType: "text/javascript",
      body: fs.readFileSync(path.join(LEAFLET, "leaflet.js"), "utf8") }));
  };
  await offline(page);
  const errors = [], missing = [];
  page.on("pageerror", e => errors.push(String(e)));
  page.on("console", m => { if (m.type() === "error" && !/404/.test(m.text())) errors.push(m.text()); });
  page.on("response", r => { if (r.status() === 404) missing.push(r.url().replace(/\?.*$/, "")); });

  const today = await page.evaluate(() => { const d = new Date(), p = n => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; });
  const text = sel => page.innerText(sel);
  const cards = () => page.$$eval("#rows .rowcard", cs => cs.map(c => ({
    cls: c.className, text: c.innerText, confirm: !!c.querySelector('button[data-act="confirm"]'),
    unconfirm: !!c.querySelector('button[data-act="unconfirm"]') })));
  const written = () => page.evaluate(f => window.__written[f], FILE);
  // The map: open it on a row, and read back what was drawn from the layers
  // themselves (a canvas has no elements to look at).
  const openMap = async (i, p = page) => {
    await p.click(`#rows .rowcard[data-i="${i}"] button[data-act="map"]`);
    await p.waitForFunction(i => { const b = document.querySelector(`#rows .rowcard[data-i="${i}"] #groundBox`);
      return b && /as last generated/.test(b.querySelector("#gLegend").innerText); }, i, { timeout: 15000 }).catch(() => {});
  };
  const drawn = () => page.evaluate(() => {
    const pts = l => l.getLatLngs ? l.getLatLngs().flat(3).map(q => [q.lat, q.lng]) : [[l.getLatLng().lat, l.getLatLng().lng]];
    const of = grp => grp.getLayers().map(l => ({ role: l.options.role, dash: l.options.dashArray || null, pts: pts(l) }));
    return { row: of(gLayers), preview: of(gPreview), context: gContext.getLayers().map(l => l.getTooltip().getContent()) };
  });
  const lons = ls => { const v = ls.flatMap(l => l.pts.map(q => q[1])); return v.length ? [Math.min(...v), Math.max(...v)].join() : "none"; };
  const form = () => page.evaluate(() => { const q = s => document.querySelector("#groundBox " + s); return q("#gStreet") ? {
    title: q("#gChoose b").innerText, street: q("#gStreet").value, from: q("#gFrom").value, to: q("#gTo").value,
    options: [...q("#gFrom").options].map(o => o.textContent).join("|"), endsOff: q("#gFrom").disabled && q("#gTo").disabled,
    say: q("#gSay").innerText, writeOff: q('button[data-g="write"]').disabled, clear: !!q('button[data-g="clear"]') } : null; });
  const typeStreet = async name => { await page.fill("#gStreet", name); await page.dispatchEvent("#gStreet", "change"); };
  // The stand-in for the connected folder (see the header).
  const connect = () => page.evaluate(() => {
    window.__written = {};
    const dir = at => ({
      kind: "directory", name: at.split("/").pop() || "fixture-project",
      queryPermission: async () => "granted", requestPermission: async () => "granted",
      getDirectoryHandle: async n => dir(at ? at + "/" + n : n),
      getFileHandle: async n => {
        const p = (at ? at + "/" : "") + n;
        const read = async () => p in window.__written ? window.__written[p]
          : await (async () => { const r = await fetch(p + "?t=" + Date.now()); if (!r.ok) throw new DOMException("not found", "NotFoundError"); return r.text(); })();
        await read();
        return { kind: "file", name: n,
          getFile: async () => ({ text: read }),
          createWritable: async () => { let buf = ""; return { write: async t => { buf += t; }, close: async () => { window.__written[p] = buf; } }; } };
      }
    });
    projectDir = dir("");
  });

  await page.goto("http://localhost:8125/utilities/documents-tool.html");
  await page.waitForFunction(() => document.querySelectorAll("#list .doc").length > 0 || /No textual/.test(document.getElementById("list").innerText),
                             null, { timeout: 15000 });

  console.log("what is listed");
  {
    const listed = () => page.$$eval("#list .doc", ds => ds.map(d => d.dataset.id).join());
    const docs = await listed();
    ok("every textual document is listed, oldest first: waiting, confirmed, and with no rows at all",
       docs === "fx-done,fx-report,fx-history", docs);
    ok("…and not the sheet, the parked folder or the folder with no file", !/fx-sheet|parked|fx-bare/.test(docs), docs);
    ok("each says where it stands",
       /3 waiting/.test(await text('#list .doc[data-id="fx-report"]')) &&
       /1 row, none waiting/.test(await text('#list .doc[data-id="fx-done"]')) &&
       /no rows/.test(await text('#list .doc[data-id="fx-history"]')), await text("#list"));
    ok("the filter buttons count what each would show, and All is the one that is on",
       (await text("#chips")).replace(/\s+/g, " ") === "All 3 With rows 2 Waiting 1" &&
       await page.$eval('#chips button[data-f="all"]', b => b.classList.contains("on")), await text("#chips"));
    await page.click('#chips button[data-f="waiting"]');
    ok("Waiting shows only the documents with a row to confirm", await listed() === "fx-report", await listed());
    await page.click('#chips button[data-f="rows"]');
    ok("With rows leaves out the documents that have none", await listed() === "fx-done,fx-report", await listed());
    await page.click('#chips button[data-f="all"]');
    await page.fill("#find", "quince");
    ok("Find reaches the words of an excerpt", await listed() === "fx-history", await listed());
    await page.fill("#find", "ELM STREET");
    ok("…and a street a row names, by the name and not only the id", await listed() === "fx-report", await listed());
    await page.fill("#find", "fx-olde");
    ok("…and an id a row cites", await listed() === "fx-report", await listed());
    await page.fill("#find", "zzz");
    ok("…and says so when nothing matches", await listed() === "" && /No textual document matches/.test(await text("#list")), await text("#list"));
    await page.fill("#find", "");
    ok("clearing it brings them all back", await listed() === "fx-done,fx-report,fx-history");
    const counts = await text("#counts");
    ok("the header counts rows and documents", /3 rows waiting in 1 textual document/.test(counts), counts);
    ok("…and how many textual documents it read", /of 3 read/.test(counts), counts);
    ok("…and points the sheet's rows at the map tool", /1 sheet has unconfirmed rows.*map tool/.test(counts), counts);
    ok("it names the folder to connect", /fixture-project/.test(await text("#dirState")), await text("#dirState"));
    ok("every list entry sits in a group, where a proceeding will go",
       await page.$$eval("#list .doc", ds => ds.every(d => d.parentElement.classList.contains("grp"))));
  }

  console.log("opening a document");
  await page.click('#list .doc[data-id="fx-report"]');
  await page.waitForFunction(() => { const i = document.getElementById("clip"); return i && i.complete && i.naturalWidth > 0; },
                             null, { timeout: 10000 });
  {
    ok("its title, date and type are shown",
       /Fixture Herald/.test(await text("#docHead")) && /by 1890-01-02/.test(await text("#docHead")) &&
       /news report/.test(await text("#docHead")), await text("#docHead"));
    ok("the clip loaded", await page.evaluate(() => document.getElementById("clip").naturalWidth) === 300);
    ok("the source page is linked", await page.getAttribute("#srcLink", "href") === "http://fixture.invalid/herald-1890-01-02");
    await page.waitForFunction(() => document.querySelectorAll("#imgTabs button").length === 2, null, { timeout: 5000 }).catch(() => {});
    const tabs = await page.$$eval("#imgTabs button", bs => bs.map(b => b.textContent));
    ok("a second image in the folder gets a tab, the document's own scan first",
       tabs.join() === "fx-report-clip.png,fx-report-clip2.png", tabs.join());
    await page.click('#imgTabs button[data-i="1"]');
    await page.waitForFunction(() => { const i = document.getElementById("clip"); return i && i.complete && i.naturalWidth === 200; }, null, { timeout: 5000 }).catch(() => {});
    ok("…and switching to it shows it", await page.evaluate(() => document.getElementById("clip").naturalWidth) === 200);
    await page.click('#imgTabs button[data-i="0"]');
    await page.waitForFunction(() => document.getElementById("clip").naturalWidth === 300, null, { timeout: 5000 }).catch(() => {});
    await page.click("#zOne");
    ok("Actual size shows the clip at its own width", await page.evaluate(() => document.getElementById("clip").clientWidth) === 300);
    await page.click("#zIn");
    ok("+ makes it larger", await page.evaluate(() => document.getElementById("clip").clientWidth) === 375);
    await page.click("#zFit");
    ok("Fit width fills the box", await page.evaluate(() =>
       Math.abs(document.getElementById("clip").clientWidth - document.getElementById("clipBox").clientWidth) < 20));
    // …on this page. With <base href="../"> a bare "#doc=" lands on the project
    // root, and the first version of this tool did exactly that.
    ok("the address remembers the document, on this page",
       /\/utilities\/documents-tool\.html#doc=fx-report$/.test(page.url()), page.url());
  }

  console.log("the rows, in plain words");
  {
    const cs = await cards();
    ok("every row of the document has a card", cs.length === 4, String(cs.length));
    ok("a whole-name change names both streets, through an alias, and says every stretch",
       /Old Street becomes New Street, on every stretch/.test(cs[0].text), cs[0].text.slice(0, 200));
    ok("…with the name's latest spelling, not its first", !/Nue Street/.test(cs[0].text));
    ok("…and quotes both excerpts it cites",
       /adopted an ordinance changing the names/.test(cs[0].text) && /Old street to New street/.test(cs[0].text));
    ok("…and shows the excerpt's own note", /A note on the excerpt/.test(cs[0].text));
    ok("…and the note in the file", /Note in the file: Adopted Jan\. 1, 1890/.test(cs[0].text));
    ok("a change on a stretch shows the wording beside the modern streets",
       /The document says\s+“Elm street, from First to Second, to Oak street”/.test(cs[1].text) &&
       /The row puts it on\s+today's Oak Street, from 1st Street to 2nd Street/.test(cs[1].text), cs[1].text.slice(0, 300));
    ok("…and reads a name from names-new.js", /Elm Street becomes Oak Street/.test(cs[1].text));
    ok("an unresolved change says nothing is drawn", /Nothing is drawn/.test(cs[2].text));
    ok("…and its ground check is marked as not needed",
       await page.$eval('#rows .rowcard[data-i="2"] ol.checks li:nth-child(3)', li => li.classList.contains("na")));
    ok("…while the other two checks stand for every row",
       await page.$$eval("#rows .rowcard ol.checks", ols => ols.every(o =>
         !o.children[0].classList.contains("na") && !o.children[1].classList.contains("na"))));
    ok("an excerpt the file does not have is said to be missing", /Not quoted yet/.test(cs[2].text));
    ok("a name with no entity is flagged", /fx-nowhere\s*\(no such name entity\)/.test(cs[2].text), cs[2].text.slice(0, 200));
    ok("the three proposals can be confirmed", cs.slice(0, 3).every(c => c.confirm && /waiting/.test(c.cls)));
    ok("the row written directly has no Confirm button and says why",
       !cs[3].confirm && /written directly, never a proposal/i.test(cs[3].text));
    await page.click("#allExcerpts summary");
    const ex = await text("#excerptList");
    ok("every excerpt is listed, with the rows that cite it",
       /excerpt the-list · cited by row 1, 2, 3/i.test(ex) && /excerpt unused · cited by no row/i.test(ex), ex.slice(0, 300));
  }

  console.log("picking out rows by their stretch");
  const listedNow = () => page.$$eval("#list .doc", ds => ds.map(d => d.dataset.id).join());
  const rowsShown = () => page.$$eval("#rows .rowcard", cs => cs.map(c => c.dataset.i).join());
  const rowChips = async () => (await text("#rowChips")).replace(/\s+/g, " ");
  {
    ok("the three row filters count rows, across every document", await rowChips() === "No stretch 1 Unknown end 0 Open end 0", await rowChips());
    const flags = await page.$$eval("#rows .rowcard", cs => cs.map(c => (c.querySelector(".rh .flag") || {}).textContent || "").join("|"));
    ok("a change with no stretch says so in its heading, and no other row does", flags === "||no stretch chosen|", flags);
    await page.click('#rowChips button[data-f="missing"]');
    ok("No stretch lists the documents with such a row, and says how many each has",
       await listedNow() === "fx-report" && /1 with no stretch/.test(await text("#list")), await text("#list"));
    ok("…and the open document shows only that row, and says so",
       await rowsShown() === "2" && /Showing 1 of 4 rows: those with no stretch/.test(await text("#rowsNote")), await rowsShown());
    await page.click('#rows button[data-act="allrows"]');
    ok("Show all rows brings the others back", await rowsShown() === "0,1,2,3" && /Only the 1 with no stretch/.test(await text("#rowsNote")));
    await page.click('#rows button[data-act="somerows"]');
    ok("…and can be undone", await rowsShown() === "2");
    await page.click('#rowChips button[data-f="open"]');
    ok("a filter with nothing to show says so, and the open document shows all its rows",
       await listedNow() === "" && /No stretch runs to a street’s own end/.test(await text("#list")) && await rowsShown() === "0,1,2,3", await text("#list"));
    await page.click('#chips button[data-f="all"]');
    ok("All puts the list back", await listedNow() === "fx-done,fx-report,fx-history" && !(await page.$("#rowsNote")));
  }

  console.log("on the map: where a row lands");
  {
    const labels = await page.$$eval('#rows .rowcard button[data-act="map"]', bs => bs.map(b => b.textContent));
    ok("every row has a map button, and the unresolved one offers to choose its stretch",
       labels.join("|") === "Show on the map|Show on the map|Choose its stretch on the map|Show on the map", labels.join("|"));
    ok("nothing of the map is on the page until asked for",
       await page.evaluate(() => !document.getElementById("groundBox") && typeof STREET_GEOMETRY === "undefined" && !window.L));

    await openMap(1);                                     // Elm -> Oak on Oak Street, 1st to 2nd
    ok("the map opens inside the card that asked, on a canvas that has a size",
       await page.evaluate(() => { const c = document.querySelector('#rows .rowcard[data-i="1"] #groundBox #gmap canvas'); return !!c && c.width > 100 && c.height > 100; }));
    ok("its button now hides it", await page.$eval('#rows .rowcard[data-i="1"] button[data-act="map"]', b => b.textContent) === "Hide the map");
    let d = await drawn();
    ok("every street of the grid is drawn underneath, with its name to hover",
       d.context.slice().sort().join() === "1st Street,2nd Street,3rd Street,New Street,Oak Street", d.context.join());
    const own = d.row.filter(l => l.role === "own");
    ok("the row's own stretch is drawn between its two cross streets", own.length === 1 && lons(own) === "-118.295,-118.285", lons(own));
    ok("…with a marker at each end", d.row.filter(l => l.role === "end").length === 2);
    ok("the stretch of the map that carries the old name is drawn", lons(d.row.filter(l => l.role === "old")) === "-118.3,-118.285",
       lons(d.row.filter(l => l.role === "old")));
    ok("…and its vanished trace, dotted", d.row.some(l => l.role === "old-vanished" && l.dash && l.pts[0][0] === 34.047));
    ok("both stretches that carry the new name are drawn", d.row.filter(l => l.role === "new").length === 2);
    let leg = await text("#gLegend");
    ok("between the map and the form are the document's own words, and nothing else",
       await page.evaluate(() => [...document.getElementById("groundBox").children].map(c => c.id).join()) === "gmap,gText,gChoose,gLegend,gStreetList" &&
       /^EXCERPT THE-LIST\s+Old street to New street; Elm street, from First to Second, to Oak street;/i.test(await text("#gText")), await text("#gText"));
    ok("…with the row's own wording marked in them",
       await page.$eval("#gText mark", m => m.textContent) === "Elm street, from First to Second, to Oak street");
    ok("an excerpt every row cites is left out of there, unless it is all the row cites", await page.evaluate(() => {
      const doc = { excerpts: [{ id: "cert", text: "CERTIFIED" }, { id: "a", text: "ALPHA clause" }, { id: "b", text: "BETA clause" }],
                    rows: [{ says: ["a", "cert"], wording: "not in any excerpt" }, { says: ["b", "cert"] }, { says: ["cert"] }] };
      const t = i => groundText(doc.rows[i], doc, { own: null });
      return /ALPHA/.test(t(0)) && !/CERTIFIED|BETA/.test(t(0)) && /the document says.*not in any excerpt/.test(t(0)) &&
             /BETA/.test(t(1)) && !/CERTIFIED/.test(t(1)) && /CERTIFIED/.test(t(2)); }));
    ok("the key to the colours is under the form, the same for every row",
       /this row’s stretch\s+the old name on the map\s+the new name on the map\s+another street its words name.*a vanished street/.test(leg), leg);
    ok("…where the old name is, and the sheet its vanished trace came from",
       /Elm Street \(the old name\) is on the map along Oak Street\. Drawn as a vanished street \(dotted\) from fx-sheet\./.test(leg), leg);
    ok("…and where the new name is", /Oak Street \(the new name\) is on the map along Oak Street \(2 stretches\)\./.test(leg), leg);
    let f = await form();
    ok("a change on a stretch can have it changed: the form starts from the row",
       f && f.title === "Change the stretch" && f.street === "Oak Street" && f.from === "1st Street" && f.to === "2nd Street", JSON.stringify(f));
    ok("…offers its own end, the streets that cross it west to east, a point, and not known",
       f.options === "the street’s own west end|1st Street|2nd Street|3rd Street|a point on the street (click the map)|not known yet", f.options);
    ok("…and will not write the stretch the row already has", f.writeOff && /what the row has now/.test(f.say) && f.clear, f.say);

    await openMap(0);                                     // Old -> New, the whole name, cited through an alias
    ok("opening another row's map moves the one map there",
       await page.evaluate(() => document.querySelectorAll("#groundBox").length === 1 && !!document.querySelector('#rows .rowcard[data-i="0"] #groundBox')) &&
       await page.$eval('#rows .rowcard[data-i="1"] button[data-act="map"]', b => b.textContent) === "Show on the map");
    d = await drawn(); leg = await text("#gLegend");
    ok("a whole-name row has no stretch of its own, and says where it applies",
       !d.row.some(l => l.role === "own") && /The whole name\..*wherever the old name held/.test(leg), leg);
    ok("the old name is found through its alias", d.row.some(l => l.role === "old" && l.pts[0][0] === 34.06) &&
       /Old Street \(the old name\) is on the map along New Street\./.test(leg), leg);
    ok("…and there is no stretch to choose", await form() === null);

    await page.click('#rows .rowcard[data-i="0"] button[data-act="map"]');
    ok("Hide the map takes it off the page", await page.evaluate(() => !document.getElementById("groundBox")));

    await openMap(2);                                     // Elm -> a name with no entity, unresolved
    d = await drawn(); leg = await text("#gLegend"); f = await form();
    ok("an unresolved row says it has no stretch yet", /No stretch yet\./.test(leg) && !d.row.some(l => l.role === "own"), leg);
    ok("a name the map does not carry is said to be on no stretch", /fx-nowhere \(the new name\) is on no stretch of the map\./.test(leg), leg);
    ok("its form is empty: nothing is guessed", f && f.title === "Choose the stretch" && f.street === "" && f.endsOff && f.writeOff && !f.clear, JSON.stringify(f));
    await typeStreet("oak st");
    f = await form(); d = await drawn();
    ok("a street typed loosely is found as the map spells it", f.street === "Oak Street" && !f.endsOff, JSON.stringify(f));
    ok("…previewed dashed, end to end", d.preview.length === 1 && d.preview[0].dash && lons(d.preview) === "-118.3,-118.27", lons(d.preview));
    ok("…with a warning that this is the whole street", /whole of today’s Oak Street/.test(f.say) && !f.writeOff, f.say);
    await page.selectOption("#gFrom", "3rd Street");
    await page.selectOption("#gTo", "1st Street");
    f = await form(); d = await drawn();
    ok("two ends picked backwards are put west first", /Would write: Oak Street from 1st Street to 3rd Street/.test(f.say) && !/whole of/.test(f.say), f.say);
    ok("…and the preview follows", lons(d.preview) === "-118.295,-118.275", lons(d.preview));
    await page.selectOption("#gTo", "3rd Street");
    f = await form();
    ok("the same street at both ends is refused in words", f.writeOff && /same place/.test(f.say), f.say);
    await page.evaluate(() => gContext.getLayers().find(l => l.getTooltip().getContent() === "New Street").fire("click"));
    f = await form();
    ok("clicking a street on the map chooses it, with its ends cleared", f.street === "New Street" && f.from === "" && f.to === "", JSON.stringify(f));
    await typeStreet("Nowhere Road");
    f = await form(); d = await drawn();
    ok("a street that is not on the map is refused in words", f.writeOff && f.endsOff && /“Nowhere Road” is not a street on today’s map/.test(f.say) && d.preview.length === 0, f.say);

    // Where the map gives the new name to one street today, the form may start
    // on it. That is a suggestion: it is not previewed and cannot be written
    // until the reviewer picks something.
    const start = await page.evaluate(() => ["fx-new", "fx-oak", "fx-elm", "fx-nowhere"].map(to => {
      const row = { kind: "change", scope: "extent-unresolved", from: "fx-old", to };
      const s = startingPick(row, groundOf(row)); return s.street + (s.suggested ? "?" : ""); }).join("|"));
    ok("the form starts on the one street that has the new name today, and on none otherwise",
       start === "New Street?|Oak Street?||", start);
    await page.evaluate(() => { pick = { street: "New Street", from: "", to: "", suggested: true }; renderChooser(rowOpen()); });
    f = await form(); d = await drawn();
    ok("a suggested street is not previewed and cannot be written as it stands",
       f.street === "New Street" && f.writeOff && d.preview.length === 0 && /Check that against the document/.test(f.say), f.say);

    await typeStreet("Oak Street");
    await page.click('#groundBox button[data-g="write"]');
    await page.waitForFunction(() => /not connected/.test(document.getElementById("status").innerText), null, { timeout: 5000 }).catch(() => {});
    ok("with no folder connected, writing a stretch refuses like confirming does",
       /Nothing was written.*not connected/.test(await text("#status")) && !(await form()).writeOff, await text("#status"));
    await page.click('#rows .rowcard[data-i="2"] button[data-act="map"]');
    await page.evaluate(() => { document.getElementById("status").innerHTML = ""; });
  }

  console.log("on the map: the other streets a row's words name");
  {
    // An 1885 ordinance: "Old street, from First to Second streets, is hereby changed to New street."
    await page.click('#list .doc[data-id="fx-done"]');
    await page.waitForFunction(() => document.querySelectorAll("#rows .rowcard").length === 1, null, { timeout: 5000 }).catch(() => {});
    await openMap(0);
    const d = await drawn(), words = await text("#gText");
    const then = d.row.filter(l => l.role === "cross-then"), once = d.row.filter(l => l.role === "cross");
    ok("a street the words name, known under that name in the document's year, is drawn boldly",
       then.length === 1 && lons(then) === "-118.295,-118.295", JSON.stringify(d.row.map(l => l.role)));
    ok("…and one only known under it later is drawn faintly", once.length === 1 && lons(once) === "-118.285,-118.285");
    const under = cls => page.$$eval("#gText .nx." + cls, ss => ss.map(x => x.textContent).join());
    ok("each street name in the words is underlined: the old name, the new one, and the two others",
       await under("old") === "Old" && await under("new") === "New" && await under("cx") === "First,Second,1st Street,2nd Street",
       [await under("old"), await under("new"), await under("cx")].join(" | "));
    ok("the words say where each other street is today, and which was under its name then",
       /Also named there: 1st Street is on today’s 1st Street \(under that name in 1885\); 2nd Street is on today’s 2nd Street\./.test(words), words);
    ok("a street only named in passing is not what the map is fitted to",
       await page.evaluate(() => Math.abs(gmap.getCenter().lat - 34.06) < 0.001), String(await page.evaluate(() => gmap.getCenter().lat)));
    await page.click('#list .doc[data-id="fx-report"]');
    await page.waitForFunction(() => { const i = document.getElementById("clip"); return document.querySelectorAll("#rows .rowcard").length === 4 && i && i.complete && i.naturalWidth > 0; },
                               null, { timeout: 10000 }).catch(() => {});
  }

  console.log("words in the Find box narrow the rows too");
  {
    const exNow = () => page.$$eval("#excerptList blockquote.ex", bs => bs.map(b => b.dataset.x).join());
    await page.fill("#find", "fx-nowhere");
    ok("only the rows that have the words are shown, and it says so",
       await rowsShown() === "2" && /Showing 1 of 4 rows: those that have “fx-nowhere”/.test(await text("#rowsNote")), await rowsShown());
    await page.fill("#find", "ORDINANCE CHANGING");
    ok("the words may be in an excerpt the row cites", await rowsShown() === "0,3", await rowsShown());
    await page.click('#rowChips button[data-f="missing"]');
    await page.fill("#find", "Elm street, from");
    ok("with a row filter on as well, a row must pass both",
       await rowsShown() === "2" && /those with no stretch and that have “Elm street, from”/.test(await text("#rowsNote")), await text("#rowsNote"));
    await page.click('#chips button[data-f="all"]');
    ok("…and without it, every row citing that excerpt", await rowsShown() === "0,1,2");
    await page.fill("#find", "no row cites");
    ok("words that are in an excerpt and in no row show no row, and say where to look",
       await rowsShown() === "" && /No row has “no row cites”/.test(await text("#rowsNote")), await text("#rowsNote"));
    ok("…and that excerpt comes first, alone",
       await exNow() === "unused" && await page.$eval("#allExcerpts", d => d.open) &&
       await page.evaluate(() => document.getElementById("allExcerpts").getBoundingClientRect().top < document.getElementById("rows").getBoundingClientRect().top), await exNow());
    await page.click('#rows button[data-act="allrows"]');
    ok("Show all rows still brings them back", await rowsShown() === "0,1,2,3");
    await page.fill("#find", "fixture herald");
    ok("words that are only in the document's title leave its rows alone", await rowsShown() === "0,1,2,3" && !(await page.$("#rowsNote")));
    await page.fill("#find", "");
    ok("an empty box shows everything", await rowsShown() === "0,1,2,3" && await exNow() === "lede,the-list,unused" && !(await page.$("#rowsNote")));
    await page.$eval("#allExcerpts", d => { d.open = false; });
  }

  console.log("confirming with no folder connected");
  {
    await page.click('#rows .rowcard[data-i="0"] button[data-act="confirm"]');
    await page.waitForFunction(() => /not connected/.test(document.getElementById("status").innerText), null, { timeout: 5000 }).catch(() => {});
    ok("it refuses and says to connect the folder", /Nothing was written.*not connected/.test(await text("#status")), await text("#status"));
    ok("the row is still waiting, and its button works again",
       (await cards())[0].confirm && !(await page.$eval('#rows .rowcard[data-i="0"] button[data-act="confirm"]', b => b.disabled)));
  }

  console.log("confirming a row");
  await connect();
  {
    await page.click('#rows .rowcard[data-i="0"] button[data-act="confirm"]');
    await page.waitForFunction(f => window.__written && window.__written[f], FILE, { timeout: 5000 }).catch(() => {});
    const out = await written();
    ok("the document's file was written", typeof out === "string" && out.length > 0);
    ok("…and it is exactly the one-row edit, dated today", out === T.setConfirmed(ORIGINAL, 0, true, today));
    ok("…which changed one line of the file",
       out && out.split("\n").filter((l, i) => l !== ORIGINAL.split("\n")[i]).length === 1);
    const cs = await cards();
    ok("the card says confirmed, with the date", /confirmed/.test(cs[0].cls) && new RegExp("confirmed " + today, "i").test(cs[0].text), cs[0].text.slice(0, 80));
    ok("…and offers to take it back", cs[0].unconfirm && !cs[0].confirm);
    ok("the list now says two waiting", /2 waiting/.test(await text("#list")));
    ok("the header count follows", /2 rows waiting in 1 textual document/.test(await text("#counts")), await text("#counts"));
    ok("it says what it wrote and what to run next",
       /Confirmed row 1.*documents\/fx-report\/fx-report\.js.*check-and-generate/.test(await text("#status")), await text("#status"));
  }

  console.log("taking it back");
  {
    await page.click('#rows .rowcard[data-i="0"] button[data-act="unconfirm"]');
    await page.waitForFunction(() => /Took back/.test(document.getElementById("status").innerText), null, { timeout: 5000 }).catch(() => {});
    ok("the file is byte for byte what it was", await written() === ORIGINAL);
    ok("the row is waiting again", (await cards())[0].confirm && /3 waiting/.test(await text("#list")));
  }

  console.log("the file changed on disk since it was loaded");
  {
    // Somebody edits the row the reviewer is looking at. Confirming would
    // vouch for words they have not read.
    const changed = ORIGINAL.replace('wording: "Elm street, from First to Second, to Oak street"',
                                     'wording: "Elm street, from Third to Fourth, to Oak street"');
    await page.evaluate(([f, t]) => { window.__written[f] = t; }, [FILE, changed]);
    await page.click('#rows .rowcard[data-i="1"] button[data-act="confirm"]');
    await page.waitForFunction(() => /changed on disk/.test(document.getElementById("status").innerText), null, { timeout: 5000 }).catch(() => {});
    ok("it refuses, and says the row changed", /changed on disk.*nothing was written/i.test(await text("#status")), await text("#status"));
    ok("nothing was written over the other edit", await written() === changed);
    const cs = await cards();
    ok("the card now shows the row as it is on disk", /from Third to Fourth/.test(cs[1].text) && cs[1].confirm);
    // A change ELSEWHERE in the file is not a reason to refuse: the row read is the row confirmed.
    const elsewhere = changed.replace("An excerpt no row cites.", "An excerpt no row cites, reworded.");
    await page.evaluate(([f, t]) => { window.__written[f] = t; }, [FILE, elsewhere]);
    await page.click('#rows .rowcard[data-i="1"] button[data-act="confirm"]');
    await page.waitForFunction(() => /Confirmed row 2/.test(document.getElementById("status").innerText), null, { timeout: 5000 }).catch(() => {});
    ok("a change elsewhere in the file is kept, and the row is confirmed on top of it",
       await written() === T.setConfirmed(elsewhere, 1, true, today));
  }

  console.log("on the map: giving a row its stretch");
  {
    const before = await written();
    await openMap(2);
    await typeStreet("Oak Street");
    await page.selectOption("#gFrom", "3rd Street");
    await page.selectOption("#gTo", "1st Street");
    await page.click('#groundBox button[data-g="write"]');
    await page.waitForFunction(() => /Wrote the stretch/.test(document.getElementById("status").innerText), null, { timeout: 5000 }).catch(() => {});
    const out = await written(), want = { street: "Oak Street", fromCross: "1st Street", toCross: "3rd Street" };
    ok("the stretch is written into that row, exactly as the surgery says", out === T.setStretch(before, 2, want));
    // The scope line changes and one line is added under it; every other line is the one it was.
    const A = before.split("\n"), B = out.split("\n"), at = B.findIndex((l, i) => l !== A[i]);
    ok("…as one changed line and one added, and nothing else",
       /scope: "extent",/.test(B[at]) && /street: "Oak Street", fromCross: "1st Street", toCross: "3rd Street",/.test(B[at + 1]) &&
       B.slice(at + 2).join("\n") === A.slice(at + 1).join("\n"), B.slice(at, at + 2).join(" / "));
    const r = T.evalDocument(out).rows[2];
    ok("the row is now a change on that stretch, still a proposal",
       r.scope === "extent" && r.street === "Oak Street" && r.fromCross === "1st Street" && r.toCross === "3rd Street" && r.confirmed === false);
    ok("it says what it wrote", /Wrote the stretch of row 3 \(Oak Street from 1st Street to 3rd Street\).*fx-report\.js.*proposal/.test(await text("#status")), await text("#status"));
    await page.waitForFunction(() => { const b = document.querySelector('#rows .rowcard[data-i="2"] #groundBox');
      return b && /Change the stretch/.test(b.innerText); }, null, { timeout: 5000 }).catch(() => {});
    const cs = await cards(), d = await drawn(), f = await form();
    ok("the card now says where the row puts it", /The row puts it on\s+today's Oak Street, from 1st Street to 3rd Street/.test(cs[2].text), cs[2].text.slice(0, 300));
    ok("the map stays open on it and draws the new stretch", lons(d.row.filter(l => l.role === "own")) === "-118.295,-118.275" && d.preview.length === 0);
    ok("…and the form now changes or clears it", f.title === "Change the stretch" && f.clear && f.writeOff, JSON.stringify(f));

    await page.click('#groundBox button[data-g="clear"]');
    await page.waitForFunction(() => /Cleared the stretch/.test(document.getElementById("status").innerText), null, { timeout: 5000 }).catch(() => {});
    ok("clearing it puts the file back byte for byte", await written() === before);
    ok("…and the card says nothing is drawn again", /Nothing is drawn/.test((await cards())[2].text));

    // AN END NOT KNOWN: what is known is recorded, and the row still draws nothing.
    const flagOf = i => page.$eval(`#rows .rowcard[data-i="${i}"] .rh`, h => (h.querySelector(".flag") || {}).textContent || "");
    const writeLabel = () => page.$eval('#groundBox button[data-g="write"]', b => b.textContent);
    await typeStreet("Oak Street");
    await page.selectOption("#gFrom", "1st Street");
    await page.selectOption("#gTo", "@unknown");
    let f2 = await form(), d2 = await drawn();
    ok("an end can be left as not known, and the form says the row will still draw nothing",
       /Would record: Oak Street from 1st Street to an end not yet known\. The row will still draw nothing/.test(f2.say) && !f2.writeOff &&
       await writeLabel() === "Record what is known in the row", f2.say);
    ok("…with the end that is known marked on the map, and no line",
       d2.preview.length === 1 && d2.preview[0].role === "preview-end" && lons(d2.preview) === "-118.295,-118.295", JSON.stringify(d2.preview));
    await page.click('#groundBox button[data-g="write"]');
    await page.waitForFunction(() => /Recorded what is known/.test(document.getElementById("status").innerText), null, { timeout: 5000 }).catch(() => {});
    const half = await written();
    ok("what is known is written into the row, which stays unresolved",
       half === T.setStretch(before, 2, { street: "Oak Street", fromCross: "1st Street", toCross: { unknown: true } }) &&
       T.evalDocument(half).rows[2].scope === "extent-unresolved" && half.includes("toCross: { unknown: true }"));
    ok("it says the row still draws nothing", /Recorded what is known of the stretch of row 3 .*still draws nothing/.test(await text("#status")), await text("#status"));
    await page.waitForFunction(() => /Partly known/.test((document.querySelector("#groundBox #gLegend") || {}).innerText || ""), null, { timeout: 5000 }).catch(() => {});
    ok("the card says what is known and that nothing is drawn, and is flagged",
       /Nothing is drawn until both ends are known\. So far: today's Oak Street, from 1st Street to an end not yet known/.test((await cards())[2].text) &&
       await flagOf(2) === "an end not known", await flagOf(2));
    ok("…and it is counted as a row with an unknown end, no longer as one with no stretch",
       await rowChips() === "No stretch 0 Unknown end 1 Open end 0", await rowChips());
    await page.click('#rowChips button[data-f="partial"]');
    ok("Unknown end picks it out", await listedNow() === "fx-report" && await rowsShown() === "2" &&
       /1 with an end not known/.test(await text("#list")) && /those with an end not known/.test(await text("#rowsNote")), await text("#list"));
    await page.click('#chips button[data-f="all"]');
    d2 = await drawn(); f2 = await form();
    ok("the map marks the end that is known, draws no stretch, and says why",
       d2.row.filter(l => l.role === "end").length === 1 && !d2.row.some(l => l.role === "own") &&
       /Partly known\. The row records Oak Street from 1st Street to an end not yet known/.test(await text("#gLegend")), await text("#gLegend"));
    ok("…and the form comes back as it was left", f2.title === "Change the stretch" && f2.from === "1st Street" && f2.to === "@unknown" && f2.clear, JSON.stringify(f2));

    // A POINT ON THE STREET: clicked on the map, put onto the street, never typed.
    await page.selectOption("#gTo", "@point");
    f2 = await form();
    ok("choosing a point asks for a click on the map, and nothing can be written until it comes",
       /Click the map where the east end is/.test(f2.say) && f2.writeOff, f2.say);
    await page.evaluate(() => gContext.getLayers().find(l => l.getTooltip().getContent() === "New Street").fire("click"));
    ok("…and a click on another street while it waits does not change the street", (await form()).street === "Oak Street");
    await page.evaluate(() => gmap.fire("click", { latlng: L.latLng(34.0504, -118.2801) }));
    f2 = await form(); d2 = await drawn();
    ok("a click beside the street puts the point ON the street",
       /Would write: Oak Street from 1st Street to a point on it/.test(f2.say) && !f2.writeOff &&
       d2.preview.some(l => l.role === "preview-point" && l.pts[0][0] === 34.05 && l.pts[0][1] === -118.2801), f2.say + " " + JSON.stringify(d2.preview.map(l => [l.role, l.pts[0]])));
    ok("…and the stretch is previewed as far as it", lons(d2.preview.filter(l => l.role === "preview")) === "-118.295,-118.2801", lons(d2.preview.filter(l => l.role === "preview")));
    await page.fill("#gNote-to", "the bend");
    ok("what the point is can be said in words, and the box keeps the cursor",
       /to a point on it \(the bend\)/.test((await form()).say) && await page.evaluate(() => document.activeElement.id) === "gNote-to", (await form()).say);
    await page.click('#groundBox button[data-g="write"]');
    await page.waitForFunction(() => /Wrote the stretch of row 3/.test(document.getElementById("status").innerText), null, { timeout: 5000 }).catch(() => {});
    const pointed = await written();
    ok("the point is written as the model writes a point, and the row is a stretch now",
       pointed === T.setStretch(half, 2, { street: "Oak Street", fromCross: "1st Street", toCross: { ll: [34.05, -118.2801], note: "the bend" } }) &&
       pointed.includes('toCross: { ll: [34.05, -118.2801], note: "the bend" }') && T.evalDocument(pointed).rows[2].scope === "extent");
    await page.waitForFunction(() => /a point on the street/.test((document.querySelector('#rows .rowcard[data-i="2"]') || {}).innerText || ""), null, { timeout: 5000 }).catch(() => {});
    d2 = await drawn(); f2 = await form();
    ok("the card says it in words, the map draws it, and the form reopens with the point and its note",
       /from 1st Street to a point on the street \(the bend\)/.test((await cards())[2].text) &&
       lons(d2.row.filter(l => l.role === "own")) === "-118.295,-118.2801" && d2.row.some(l => l.role === "point") &&
       f2.to === "@point" && await page.$eval("#gNote-to", i => i.value) === "the bend" && await flagOf(2) === "", JSON.stringify(f2));
    await page.click('#groundBox button[data-g="place-to"]');
    await page.evaluate(() => gmap.fire("click", { latlng: L.latLng(34.05, -118.2777) }));
    ok("Place it again moves the point and keeps its note",
       /Would write: Oak Street from 1st Street to a point on it \(the bend\)/.test((await form()).say) &&
       (await drawn()).preview.some(l => l.role === "preview-point" && l.pts[0][1] === -118.2777));
    await page.click('#groundBox button[data-g="clear"]');
    await page.waitForFunction(() => /Cleared the stretch/.test(document.getElementById("status").innerText), null, { timeout: 5000 }).catch(() => {});
    ok("(cleared: the file is what it was)", await written() === before);

    // Under the No stretch filter, a row that is given its stretch no longer
    // matches. It must not vanish, with the map open in it, the moment it is written.
    await page.click('#rowChips button[data-f="missing"]');
    ok("(under No stretch, the one row is showing, its map still open)",
       await rowsShown() === "2" && await page.evaluate(() => !!document.querySelector('#rows .rowcard[data-i="2"] #groundBox')));
    await typeStreet("Oak Street");
    await page.selectOption("#gFrom", "1st Street");
    await page.selectOption("#gTo", "2nd Street");
    await page.click('#groundBox button[data-g="write"]');
    await page.waitForFunction(() => /from 1st Street to 2nd Street\)/.test(document.getElementById("status").innerText), null, { timeout: 5000 }).catch(() => {});
    ok("a row given its stretch under that filter stays where it was, map and all",
       await rowsShown() === "2" && await page.evaluate(() => !!document.querySelector('#rows .rowcard[data-i="2"] #groundBox')) &&
       T.evalDocument(await written()).rows[2].scope === "extent", await rowsShown());
    ok("…while the count drops, and the list says the document has none now",
       /No stretch 0/.test(await rowChips()) && await listedNow() === "fx-report" && /none with no stretch now/.test(await text("#list")), await text("#list"));
    await page.click('#groundBox button[data-g="clear"]');
    await page.waitForFunction(() => /Cleared the stretch/.test(document.getElementById("status").innerText), null, { timeout: 5000 }).catch(() => {});
    ok("(cleared again: the file is what it was)", await written() === before && /No stretch 1/.test(await rowChips()));
    await page.click('#chips button[data-f="all"]');

    // Row 2 is confirmed by now. Changing where it lands makes it a proposal again.
    ok("(row 2 is confirmed at this point)", T.evalDocument(before).rows[1].confirmed === true);
    await openMap(1);
    await page.selectOption("#gFrom", "");                // the street's own west end
    await page.click('#groundBox button[data-g="write"]');
    await page.waitForFunction(() => /Wrote the stretch of row 2/.test(document.getElementById("status").innerText), null, { timeout: 5000 }).catch(() => {});
    const r2 = T.evalDocument(await written()).rows[1];
    ok("changing a confirmed row's stretch takes its confirmation away",
       r2.fromCross === null && r2.toCross === "2nd Street" && r2.confirmed === false && r2.confirmedOn === undefined, JSON.stringify(r2));
    ok("…and the card is waiting again", (await cards())[1].confirm && /3 waiting/.test(await text("#list")), await text("#list"));
    ok("a stretch that runs to the street's own end is counted, and flagged on its card",
       /Open end 1/.test(await rowChips()) &&
       await page.$eval('#rows .rowcard[data-i="1"] .rh .flag', f => f.textContent) === "runs to the street’s own end", await rowChips());
    await page.click('#rowChips button[data-f="open"]');
    ok("…and An open end picks it out", await listedNow() === "fx-report" && await rowsShown() === "1" &&
       /1 with an open end/.test(await text("#list")), await rowsShown());
    await page.click('#chips button[data-f="all"]');
    await page.selectOption("#gFrom", "1st Street");
    await page.click('#groundBox button[data-g="write"]');
    await page.waitForFunction(() => /from 1st Street to 2nd Street\)/.test(document.getElementById("status").innerText), null, { timeout: 5000 }).catch(() => {});
    await page.click('#rows .rowcard[data-i="1"] button[data-act="map"]');
    await page.click('#rows .rowcard[data-i="1"] button[data-act="confirm"]');
    await page.waitForFunction(() => /Confirmed row 2/.test(document.getElementById("status").innerText), null, { timeout: 5000 }).catch(() => {});
    ok("put back and confirmed again, the file is what it was", await written() === before);

    // THE WHOLE NAME, OR A STRETCH: the row may have read the document's scope wrong.
    const status = re => page.waitForFunction(s => new RegExp(s).test(document.getElementById("status").innerText), re, { timeout: 5000 }).catch(() => {});
    await openMap(0);                                     // Old -> New, a whole-name change, waiting
    ok("a whole-name row says what it is, and offers to become a change on a stretch",
       /renames the whole name/.test(await text("#gChoose")) && !!(await page.$('#groundBox button[data-g="part"]')) && await form() === null, await text("#gChoose"));
    await page.click('#groundBox button[data-g="part"]');
    await status("Made row 1 a change on part of a street");
    ok("it becomes a change on a stretch, with nothing chosen, exactly as the surgery says",
       await written() === T.setWholeName(before, 0, false) && T.evalDocument(await written()).rows[0].scope === "extent-unresolved");
    await page.waitForFunction(() => !!document.querySelector("#groundBox #gStreet"), null, { timeout: 5000 }).catch(() => {});
    ok("…and the form to choose its stretch is there, with the way back under it",
       (await form()).title === "Choose the stretch" && !!(await page.$('#groundBox button[data-g="whole"]')) &&
       await flagOf(0) === "no stretch chosen" && /No stretch 2/.test(await rowChips()), await rowChips());
    await page.click('#groundBox button[data-g="whole"]');
    await status("Made row 1 a change of the whole name");
    ok("made a whole-name change again, the file is byte for byte what it was", await written() === before);

    await openMap(1);                                     // Elm -> Oak on a stretch, confirmed
    await page.click('#groundBox button[data-g="whole"]');
    await status("Made row 2 a change of the whole name");
    const w2 = T.evalDocument(await written()).rows[1];
    ok("a confirmed change on a stretch can be made a whole-name change: the stretch goes, and it is a proposal again",
       w2.scope === "whole-name" && !("street" in w2) && !("fromCross" in w2) && w2.confirmed === false && w2.confirmedOn === undefined &&
       /The stretch it had is gone/.test(await text("#status")), JSON.stringify(w2));
    ok("…and the card reads as a whole-name change", /Elm Street becomes Oak Street, on every stretch/.test((await cards())[1].text));
    // back to what it was: a stretch again, the same one, confirmed
    await page.click('#groundBox button[data-g="part"]');
    await status("Made row 2 a change on part of a street");
    await typeStreet("Oak Street");
    await page.selectOption("#gFrom", "1st Street");
    await page.selectOption("#gTo", "2nd Street");
    await page.click('#groundBox button[data-g="write"]');
    await status("Wrote the stretch of row 2");
    await page.click('#rows .rowcard[data-i="1"] button[data-act="map"]');
    await page.click('#rows .rowcard[data-i="1"] button[data-act="confirm"]');
    await status("Confirmed row 2");
    ok("put back by hand in the tool, the document says what it said before",
       T.stable(T.evalDocument(await written())) === T.stable(T.evalDocument(before)));

    // EXCERPTS: the ones no row cites, a row made from one, a row removed, and one marked as bearing none.
    const exChip = async () => (await text("#exChips")).replace(/\s+/g, " ");
    const exShown = () => page.$$eval("#excerptList blockquote.ex", bs => bs.map(b => b.dataset.x + ":" + b.className.replace("ex ", "")).join());
    const xsay = () => text("#excerptList .xsay");
    const here = await written();
    ok("the excerpt filter counts the excerpts no row cites, across every document", /^No row yet 2 /.test(await exChip()), await exChip());
    await page.click('#exChips button[data-f="unused"]');
    ok("…lists the documents that have one, and says how many",
       await listedNow() === "fx-report,fx-history" && /1 excerpt with no row/.test(await text('#list .doc[data-id="fx-report"]')), await text("#list"));
    ok("…and puts the open document's unused excerpts first, open, and only those",
       await exShown() === "unused:unused" && await page.$eval("#allExcerpts", d => d.open) &&
       /The 3 excerpts of this document: 1 with no row yet/.test(await text("#allExcerpts summary")) &&
       await page.evaluate(() => document.getElementById("allExcerpts").getBoundingClientRect().top < document.getElementById("rows").getBoundingClientRect().top),
       await exShown());
    await page.click('#excerptList button[data-x="allex"]');
    ok("Show all brings the cited ones back, each saying which rows cite it",
       await exShown() === "lede:cited,the-list:cited,unused:unused" && /cited by row 1, 4/i.test(await text('#excerptList blockquote[data-x="lede"]')), await exShown());

    await page.click('#excerptList blockquote[data-x="unused"] button[data-x="add"]');
    await page.fill('#excerptList input[data-n="from"]', "Nowhere Street");
    await page.fill('#excerptList input[data-n="to"]', "oak street");
    await page.click('#excerptList button[data-x="create"]');
    ok("a street that has no name in the corpus is refused, with what to do about it",
       /“Nowhere Street” is not a name in the corpus.*names tool/.test(await xsay()) && await written() === here, await xsay());
    await page.fill('#excerptList input[data-n="from"]', "Elm Street [fx-elm]");
    await page.fill('#excerptList input[data-n="wording"]', "words that are not there");
    await page.click('#excerptList button[data-x="create"]');
    ok("words that are not in the excerpt are refused as its wording", /not in the excerpt/.test(await xsay()) && await written() === here, await xsay());
    await page.fill('#excerptList input[data-n="wording"]', "no row cites");
    await page.selectOption('#excerptList select[data-n="scope"]', "extent-unresolved");
    await page.click('#excerptList button[data-x="create"]');
    await status("Added row 5");
    const added = await written();
    ok("the row is added at the end of the file, exactly as the surgery says: a name typed, a name picked, a stretch to come",
       added === T.addRow(here, { from: "fx-elm", to: "fx-oak", scope: "extent-unresolved", says: ["unused"], wording: "no row cites" }));
    ok("it says what it added", /Added row 5 of fx-report.*cites excerpt unused.*waiting to be confirmed.*stretch is still to be chosen/.test(await text("#status")), await text("#status"));
    let cs5 = await cards();
    ok("the new row has a card like any other, waiting, flagged as having no stretch",
       cs5.length === 5 && /waiting/.test(cs5[4].cls) && cs5[4].confirm && /Elm Street becomes Oak Street/.test(cs5[4].text) &&
       /An excerpt no row cites/.test(cs5[4].text) && await flagOf(4) === "no stretch chosen", cs5[4] && cs5[4].text.slice(0, 200));
    ok("the excerpt now says a row cites it, the form is gone, and the count drops",
       /cited by row 5/i.test(await text('#excerptList blockquote[data-x="unused"]')) && !(await page.$("#excerptList .addrow")) &&
       /^No row yet 1 /.test(await exChip()), await exChip());

    const removable = () => page.$$eval("#rows .rowcard", cs => cs.map(c => !!c.querySelector('button[data-act="remove"]')).join());
    ok("only a row still waiting can be removed: not a confirmed one, nor one written directly", await removable() === "true,false,true,false,true", await removable());
    await page.click('#rows .rowcard[data-i="4"] button[data-act="remove"]');
    ok("Remove asks first, and has written nothing yet",
       /Remove row 5 from the file\?/.test((await cards())[4].text) && await written() === added);
    await page.click('#rows .rowcard[data-i="4"] button[data-act="remove-no"]');
    ok("Keep it leaves the row alone", await removable() === "true,false,true,false,true" && await written() === added);
    await page.click('#rows .rowcard[data-i="4"] button[data-act="remove"]');
    await page.click('#rows .rowcard[data-i="4"] button[data-act="remove-yes"]');
    await status("Removed row 5");
    ok("Remove it takes the row out, and the file is byte for byte what it was", await written() === here && (await cards()).length === 4);
    ok("…and its excerpt is waiting for a row again", /cited by no row/i.test(await text('#excerptList blockquote[data-x="unused"]')) && /^No row yet 2 /.test(await exChip()));

    await page.selectOption('#excerptList blockquote[data-x="unused"] select[data-x="mark"]', "context");
    await status("Marked excerpt");
    ok("an excerpt can be marked as one that will have no row, with the reason",
       await written() === T.setExcerptMark(here, "unused", "context") && (await written()).includes('{ id: "unused", noRow: "context",'));
    ok("it says so, offers the way back, and no longer counts",
       /no row will come of this: it is context/i.test(await text('#excerptList blockquote[data-x="unused"]')) &&
       !!(await page.$('#excerptList blockquote[data-x="unused"] button[data-x="unmark"]')) &&
       !(await page.$('#excerptList blockquote[data-x="unused"] button[data-x="add"]')) && /^No row yet 1 /.test(await exChip()), await exChip());
    await page.click('#excerptList button[data-x="someex"]');
    ok("…and stays in view under the filter until a filter button is pressed", await exShown() === "unused:marked", await exShown());
    await page.click('#excerptList blockquote[data-x="unused"] button[data-x="unmark"]');
    await status("Took the mark off");
    ok("taking the mark off puts the file back byte for byte", await written() === here && /^No row yet 2 /.test(await exChip()));

    // A document that is not an ordinance or a newspaper report cannot carry a renaming.
    const HIST = "documents/fx-history/fx-history.js", histOriginal = fs.readFileSync(path.join(FX, HIST), "utf8");
    await page.click('#list .doc[data-id="fx-history"]');
    await page.waitForFunction(() => !!document.querySelector('#excerptList blockquote[data-x="p-12"]'), null, { timeout: 5000 }).catch(() => {});
    // A NAME ON A STREET. A history cannot carry a renaming, and it can say a street had a name.
    const hist = () => page.evaluate(f => window.__written[f], HIST);
    await page.click('#excerptList blockquote[data-x="p-12"] button[data-x="add"]');
    ok("on a document that cannot carry a renaming, the form offers only a name on a street",
       await page.$eval('#excerptList select[data-n="kind"]', k => k.value === "state" && k.options[0].disabled) &&
       !(await page.$('#excerptList input[data-n="from"]')) && !!(await page.$('#excerptList input[data-n="asWritten"]')));
    await page.fill('#excerptList input[data-n="name"]', "New Street [fx-new]");
    await page.click('#excerptList button[data-x="create"]');
    ok("the name as the excerpt writes it is asked for", /as the excerpt writes it is missing/.test(await xsay()), await xsay());
    await page.fill('#excerptList input[data-n="asWritten"]', "Quince avenue");
    await page.click('#excerptList button[data-x="create"]');
    ok("…and must be in the excerpt, as a quotation", /“Quince avenue” is not in the excerpt/.test(await xsay()) && (await hist()) === undefined, await xsay());
    await page.fill('#excerptList input[data-n="asWritten"]', "Quince street");
    await page.selectOption('#excerptList select[data-n="attests"]', "planned-by");
    await page.click('#excerptList button[data-x="create"]');
    await status("Added row 1");
    const h1 = await hist();
    ok("the row is added as the surgery says: the name, as written, what it shows, and no street",
       h1 === T.addRow(histOriginal, { kind: "state", name: "fx-new", asWritten: "Quince street", attests: "planned-by", says: ["p-12"] }) &&
       h1.includes('{ kind: "state", name: "fx-new", asWritten: "Quince street",'));
    ok("its card says it has no street yet, and it cannot be confirmed",
       /New Street is the name of a street, and the row does not yet say which/.test((await cards())[0].text) && await flagOf(0) === "no stretch chosen" &&
       await page.$eval('#rows .rowcard[data-i="0"] button[data-act="confirm"]', b => b.disabled && /Choose its stretch/.test(b.title)) &&
       await page.$eval('#rows .rowcard[data-i="0"] button[data-act="map"]', b => b.textContent) === "Choose its stretch on the map", (await cards())[0].text.slice(0, 160));
    await openMap(0);
    let fs2 = await form();
    ok("its map has the form to choose the stretch, with no way to leave an end unknown, and says there is no street yet",
       fs2 && fs2.title === "Choose the stretch" && !/not known yet/.test(fs2.options) && /No street yet\./.test(await text("#gLegend")) &&
       !(await page.$('#groundBox button[data-g="whole"]')), JSON.stringify(fs2));
    ok("…starting, as a suggestion only, on the one street that has the name today",
       fs2.street === "New Street" && fs2.writeOff && /Check that against the document/.test(fs2.say), fs2.say);
    await typeStreet("Oak Street");
    await page.selectOption("#gFrom", "1st Street");
    await page.selectOption("#gTo", "2nd Street");
    await page.click('#groundBox button[data-g="write"]');
    await status("Wrote the stretch of row 1");
    const h2 = await hist();
    ok("the stretch is written with the ends a name on a street has, from and to",
       h2 === T.setStretch(h1, 0, { street: "Oak Street", fromCross: "1st Street", toCross: "2nd Street" }) &&
       h2.includes('street: "Oak Street", from: "1st Street", to: "2nd Street",'));
    await page.waitForFunction(() => /Change the stretch/.test((document.querySelector("#groundBox") || {}).innerText || ""), null, { timeout: 5000 }).catch(() => {});
    ok("the card says where the row puts it, the map draws it, and now it can be confirmed",
       /The row puts it on\s+today's Oak Street, from 1st Street to 2nd Street/.test((await cards())[0].text) && await flagOf(0) === "" &&
       lons((await drawn()).row.filter(l => l.role === "own")) === "-118.295,-118.285" &&
       !(await page.$eval('#rows .rowcard[data-i="0"] button[data-act="confirm"]', b => b.disabled)), (await cards())[0].text.slice(0, 200));
    await page.click('#rows .rowcard[data-i="0"] button[data-act="remove"]');
    await page.click('#rows .rowcard[data-i="0"] button[data-act="remove-yes"]');
    await status("Removed row 1");
    ok("removed again, the history's file is byte for byte what it was", (await hist()) === histOriginal && (await cards()).length === 0);
    await page.selectOption('#excerptList blockquote[data-x="p-12"] select[data-x="mark"]', "not-in-corpus");
    await status("Marked excerpt");
    ok("its excerpt can still be marked, in its own file: here, as waiting on the corpus",
       await page.evaluate(f => window.__written[f], HIST) === T.setExcerptMark(histOriginal, "p-12", "not-in-corpus") && await written() === here);
    ok("…and a document with nothing left to deal with says so in the list",
       /every excerpt dealt with now/.test(await text('#list .doc[data-id="fx-history"]')), await text("#list"));
    ok("an excerpt waiting on the corpus is counted apart, and says it is not final",
       await exChip() === "No row yet 1 Not in corpus 1" &&
       /not yet: its streets are not in the corpus/i.test(await text('#excerptList blockquote[data-x="p-12"]')) &&
       await page.$eval('#excerptList blockquote[data-x="p-12"]', b => b.classList.contains("pending") && b.offsetParent !== null), await exChip());
    await page.click('#exChips button[data-f="later"]');
    ok("Not in corpus lists the documents with one to come back to, and shows it",
       await listedNow() === "fx-history" && /1 excerpt waiting on the corpus/.test(await text("#list")) && await exShown() === "p-12:pending", await text("#list"));
    await page.click('#exChips button[data-f="unused"]');
    await page.click('#excerptList blockquote[data-x="p-12"] button[data-x="unmark"]');
    await status("Took the mark off");
    ok("(unmarked again)", await page.evaluate(f => window.__written[f], HIST) === histOriginal);
    await page.click('#chips button[data-f="all"]');
    await page.click('#list .doc[data-id="fx-report"]');
    await page.waitForFunction(() => document.querySelectorAll("#rows .rowcard").length === 4, null, { timeout: 5000 }).catch(() => {});
  }

  console.log("confirming the last rows");
  {
    await page.click('#rows .rowcard[data-i="0"] button[data-act="confirm"]');
    await page.waitForFunction(() => /Confirmed row 1/.test(document.getElementById("status").innerText), null, { timeout: 5000 }).catch(() => {});
    await page.click('#rows .rowcard[data-i="2"] button[data-act="confirm"]');
    await page.waitForFunction(() => /Confirmed row 3/.test(document.getElementById("status").innerText), null, { timeout: 5000 }).catch(() => {});
    const doc = T.evalDocument(await written());
    ok("all three proposals are confirmed in the file, the fourth row untouched",
       doc.rows.slice(0, 3).every(r => r.confirmed === true && r.confirmedOn === today) && doc.rows[3].confirmed === undefined);
    ok("the list says the document has nothing waiting now",
       /4 rows, none waiting/.test(await text('#list .doc[data-id="fx-report"]')), await text('#list .doc[data-id="fx-report"]'));
    await page.click('#chips button[data-f="waiting"]');
    ok("under Waiting it stays for the session, so it does not vanish mid-review",
       await page.$$eval("#list .doc", ds => ds.map(d => d.dataset.id).join()) === "fx-report" && /Waiting 1/.test(await text("#chips")), await text("#chips"));
    await page.click('#chips button[data-f="all"]');
    ok("the header says nothing is waiting", /0 rows waiting in 0 textual documents/.test(await text("#counts")), await text("#counts"));
  }

  console.log("room for what is planned");
  {
    const shown = () => page.$$eval(".later", els => els.filter(e => e.offsetParent !== null).length);
    ok("the planned features take no space until asked for", await shown() === 0, String(await shown()));
    await page.check("#plannedBox");
    const n = await shown();
    ok("ticking Show planned reveals where each will go", n >= 10, String(n));
    const all = await page.$$eval(".later", els => els.map(e => e.innerText).join(" | "));
    for (const [what, re] of [["proceedings", /proceeding/i], ["stage and effective date", /Stage and effective date/],
                              ["the sheets behind each name", /The sheets\./], ["lines with no row", /Lines with no row/],
                              ["a reviewer's note", /Reviewer's note/], ["editing a row", /Edit/],
                              ["the effect on the map", /Effect on the map/],
                              ["adding an excerpt or a row", /Add an excerpt/],
                              ["a transcription beside the images", /The transcription/]])
      ok(`there is a place for ${what}`, re.test(all));
    ok("the planned buttons do nothing yet", await page.$$eval("button.later", bs => bs.length > 0 && bs.every(b => b.disabled)));
    await page.uncheck("#plannedBox");
    ok("…and unticking hides them again", await shown() === 0);
  }

  console.log("coming back to a document");
  {
    await page.reload();
    await page.waitForFunction(() => document.querySelectorAll("#rows .rowcard").length === 4, null, { timeout: 15000 }).catch(() => {});
    ok("the address reopens the document, and the page reads the file as served",
       (await cards()).length === 4 && (await cards())[0].confirm);
  }

  console.log("with no map library (no network)");
  {
    const page2 = await browser.newPage({ viewport: { width: 1500, height: 950 } });
    const errors2 = [];
    page2.on("pageerror", e => errors2.push(String(e)));
    await offline(page2, false);
    await page2.goto("http://localhost:8125/utilities/documents-tool.html#doc=fx-report");
    await page2.waitForFunction(() => document.querySelectorAll("#rows .rowcard").length === 4, null, { timeout: 15000 }).catch(() => {});
    await openMap(1, page2);
    ok("the map says it could not be loaded", /could not be loaded/.test(await page2.innerText("#gmap")), await page2.innerText("#gmap"));
    ok("…and the words under it are all still there",
       /Elm street, from First to Second/.test(await page2.innerText("#gText")) &&
       /Elm Street \(the old name\) is on the map along Oak Street\./.test(await page2.innerText("#gLegend")));
    await page2.selectOption("#gTo", "3rd Street");
    ok("…and so is the form", /Would write: Oak Street from 1st Street to 3rd Street/.test(await page2.innerText("#gSay")));
    ok("…except that a point cannot be chosen, there being no map to click",
       await page2.$eval('#gTo option[value="@point"]', o => o.disabled) && !(await page2.$eval('#gTo option[value="@unknown"]', o => o.disabled)));
    ok("no page errors without it", errors2.length === 0, errors2.slice(0, 3).join(" | "));
    await page2.close();
  }

  ok("no page errors", errors.length === 0, errors.slice(0, 3).join(" | "));
  const unexpected = missing.filter(u => !/documents\/fx-bare\/fx-bare\.js$/.test(u));
  ok("nothing 404ed but the folder that has no document file yet", unexpected.length === 0, unexpected.slice(0, 4).join(" | "));

  await browser.close();
  server.close();
  fs.rmSync(ROOT, { recursive: true, force: true });
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
