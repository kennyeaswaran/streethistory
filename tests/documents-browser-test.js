// tests/documents-browser-test.js — drives utilities/documents-tool.html in a real browser.
// Run: node tests/documents-browser-test.js   (needs playwright; see tests/README.md)
//
// tests/test-documents-tool.js covers the file surgery, which is the part that
// can damage data. This covers what can only be seen rendered: that the list
// shows the right documents, that a clip actually loads, that a row is
// explained in the words its scope calls for, and that pressing Confirm
// writes the file the surgery says it should.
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
for (const f of ["index.html", "utilities/documents-tool.html", "data/doc-text.js"]) {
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
    const docs = await page.$$eval("#list .doc", ds => ds.map(d => d.dataset.id));
    ok("the textual document with rows waiting is listed", docs.includes("fx-report"), docs.join(", "));
    ok("…and nothing else: not the confirmed one, the sheet, the parked folder or the bare one",
       docs.length === 1, docs.join(", "));
    ok("it says how many rows are waiting", /3 waiting/.test(await text("#list")), await text("#list"));
    const counts = await text("#counts");
    ok("the header counts rows and documents", /3 rows waiting in 1 textual document/.test(counts), counts);
    ok("…and how many textual documents it read", /of 2 read/.test(counts), counts);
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

  console.log("confirming the last rows");
  {
    await page.click('#rows .rowcard[data-i="0"] button[data-act="confirm"]');
    await page.waitForFunction(() => /Confirmed row 1/.test(document.getElementById("status").innerText), null, { timeout: 5000 }).catch(() => {});
    await page.click('#rows .rowcard[data-i="2"] button[data-act="confirm"]');
    await page.waitForFunction(() => /Confirmed row 3/.test(document.getElementById("status").innerText), null, { timeout: 5000 }).catch(() => {});
    const doc = T.evalDocument(await written());
    ok("all three proposals are confirmed in the file, the fourth row untouched",
       doc.rows.slice(0, 3).every(r => r.confirmed === true && r.confirmedOn === today) && doc.rows[3].confirmed === undefined);
    ok("the document stays in the list, marked done, so it does not vanish mid-review",
       /all confirmed/.test(await text('#list .doc[data-id="fx-report"]')));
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
                              ["the ground", /The ground/], ["lines with no row", /Lines with no row/],
                              ["a reviewer's note", /Reviewer's note/], ["reject and edit", /Reject[\s\S]*Edit/],
                              ["search and filters", /Search and filters/], ["the effect on the map", /Effect on the map/],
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

  ok("no page errors", errors.length === 0, errors.slice(0, 3).join(" | "));
  const unexpected = missing.filter(u => !/documents\/fx-bare\/fx-bare\.js$/.test(u));
  ok("nothing 404ed but the folder that has no document file yet", unexpected.length === 0, unexpected.slice(0, 4).join(" | "));

  await browser.close();
  server.close();
  fs.rmSync(ROOT, { recursive: true, force: true });
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
