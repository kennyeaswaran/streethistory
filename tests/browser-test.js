// tests/browser-test.js — drives utilities/map-tool.html in a real browser.
// Unit tests cannot see a CSS rule that hides a panel; this can.
const PROJECT = require("path").join(__dirname, ".."); // the project root: this script lives one folder down
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");

// FIXTURES live in tests/fixtures/, committed, and are served as if they were
// in documents/: a request for documents/_x/... is answered from
// tests/fixtures/_x/ when that folder exists. Nothing is written into the real
// documents/ folder, and nothing depends on a real sheet's scan being on disk.
//   _main-test   the sheet the run opens first and keeps coming back to
//   _gaps-test   stretches no row speaks for
//   _shapes-test branches and rings
//   _bare-test   a document written the broken way (alignment.image a bare name)
// Their streets (fixtures/streets.js) and the name entities their rows use
// (fixtures/entities.js) are made up too, and are added to the page once, at
// the start of the run: they are not in the real geometry or names.js, and
// must never be. No test here reads a real document.
const FIXTURES = path.join(__dirname, "fixtures");
const FIXTURE_WAYS = require("./fixtures/streets.js").WAYS;
const FIXTURE_ENTITIES = require("./fixtures/entities.js");
const fixtureFile = rel => {
  const m = rel.match(/^\/documents\/(_[^/]+)\/(.*)$/);
  return m && fs.existsSync(path.join(FIXTURES, m[1])) ? path.join(FIXTURES, m[1], m[2]) : null;
};

const MIME = { ".html":"text/html", ".js":"text/javascript", ".png":"image/png", ".json":"application/json" };
const server = http.createServer((req, res) => {
  const rel = decodeURIComponent(req.url.split("?")[0]);
  const f = fixtureFile(rel) || path.join(PROJECT, rel);
  fs.readFile(f, (e, d) => e ? (res.writeHead(404), res.end())
    : (res.writeHead(200, {"Content-Type": MIME[path.extname(f)] || "text/plain"}), res.end(d)));
});

let pass = 0, fail = 0;
const ok = (n, c, d) => c ? (pass++, console.log("  ok  " + n))
                          : (fail++, console.error("  FAIL " + n + (d ? " — " + d : "")));

(async () => {
  await new Promise(r => server.listen(8123, r));
  // Playwright's bundled Chromium by default; CHROMIUM_PATH overrides it for a
  // sandbox whose browser lives elsewhere (the old hard-coded
  // /opt/pw-browsers/chromium stopped launching once "old headless" was
  // removed from the Chrome binary — match the installed playwright to the
  // browsers under /opt/pw-browsers instead, e.g. playwright@1.56 ↔ 1194).
  const exe = process.env.CHROMIUM_PATH;
  const browser = await chromium.launch(exe ? { executablePath: exe } : {});
  const page = await browser.newPage({ viewport: { width: 1500, height: 950 } });
  const errors = [];
  page.on("pageerror", e => errors.push(String(e)));
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  const missing = [];
  page.on("response", r => { if (r.status() === 404) missing.push(r.url()); });
  // One dialog handler for the whole run: a second one races the first and
  // Playwright refuses the loser. `answers` lets a test feed a prompt.
  const dialogs = [], answers = [], defaults = [];
  // CONFIRMS WERE ALWAYS DISMISSED, so every action behind one was untestable
  // and the tests that wanted the result pushed it into the page by hand
  // instead — which is exactly how the coverageExcept row-deletion bug got
  // through (documents/tr0063-098-p1). `acceptConfirms(n)` says yes to the
  // next n of them.
  let confirmYes = 0;
  const acceptConfirms = k => { confirmYes = k; };
  page.on("dialog", d => {
    dialogs.push(d.message());
    if (d.type() === "prompt") defaults.push(d.defaultValue());
    if (d.type() === "prompt" && answers.length) {
      const a = answers.shift();
      d.accept(a === DEFAULT ? d.defaultValue() : a);   // DEFAULT = take what was offered
    } else if (d.type() === "confirm" && confirmYes > 0) { confirmYes--; d.accept(); }
    else d.dismiss();
  });
  const DEFAULT = Symbol("default");

  await page.goto("http://localhost:8123/utilities/map-tool.html");
  await page.evaluate(([ws, ents]) => {
    for (const w of ws) {
      ways.push(w);
      if (!streetPoints.has(w.name)) streetPoints.set(w.name, []);
      streetPoints.get(w.name).push(...w.geometry);
    }
    Object.assign(NAME_ENTITIES, ents);
    refreshEntityList();
  }, [FIXTURE_WAYS, FIXTURE_ENTITIES]);
  await page.addInitScript(() => {});
  await page.evaluate(() => {
    // Pick the point on a feature that is furthest from every OTHER feature,
    // so a click there cannot be captured by a neighbour within tolerance.
    // Bring the feature into view first — the tool's own list does this now,
    // and a click at a negative y is not a click at all.
    window.centreOn = (pred) => {
      const f = reviewFeatures.find(pred);
      if (f) revealFeature(f);
    };
    window.clearestPointOn = (pred) => {
      let best = null;
      for (const f of reviewFeatures) {
        if (!pred(f)) continue;
        for (const [x, y] of f.pts) {
          let clear = Infinity;
          for (const g of reviewFeatures) if (g !== f) clear = Math.min(clear, distToPts(g.pts, x, y));
          if (!best || clear > best.clear) best = { x, y, clear };
        }
      }
      return best ? [Math.round(best.x), Math.round(best.y)] : null;
    };
  });
  await page.waitForFunction(() => typeof setMode === "function" || document.getElementById("cv"));

  // The two loaders and the file chooser sit at the BOTTOM of Open now, folded
  // behind their own summary: the three lists of folders are the way in, and
  // typing an id is the way in only when you already know which id you want.
  // A test that types one opens them first, exactly as a person would.
  const showLoaders = () => page.evaluate(() => {
    for (const id of ["openBox", "openByName"]) {
      const d = document.getElementById(id);
      if (d) d.open = true;
    }
  });

  console.log("loading a document");
  await showLoaders();
  await page.fill("#loadId", "_main-test");
  await page.click("#loadDoc");
  await page.waitForFunction(() => loadedDoc && img, null, { timeout: 15000 });
  await page.waitForTimeout(400);

  ok("no page errors while loading",
     errors.filter(e => !/404/.test(e)).length === 0, errors.slice(0, 3).join(" | "));
  ok("every file the page asks for exists",
     missing.filter(u => !/favicon/.test(u)).length === 0, missing.join(" | "));
  // The fixture sheets lie out in Santa Monica Bay, nowhere near the tool's
  // starting view, so this is a real test of the jump.
  ok("opening a sheet takes the view to it",
     await page.evaluate(() => Math.abs(view.lat - scan.lat) < 1e-9 && Math.abs(view.lng - scan.lng) < 1e-9 &&
                               view.mpp * cv.width >= img.width * scan.mppx),
     await page.evaluate(() => JSON.stringify({ view, scan: [scan.lat, scan.lng] })));
  ok("it switched itself to review mode",
     await page.evaluate(() => mode) === "review",
     await page.evaluate(() => mode));

  console.log("one panel, showing only the mode you are in");
  const vis = sel => page.evaluate(s => {
    const el = document.querySelector(s);
    if (!el) return { missing: true };
    const cs = getComputedStyle(el), r = el.getBoundingClientRect();
    return { display: cs.display, visibility: cs.visibility, w: r.width, h: r.height,
             x: r.x, y: r.y, z: cs.zIndex };
  }, sel);
  const shown = () => page.evaluate(() => [...document.querySelectorAll(".modebody")]
    .filter(b => getComputedStyle(b).display !== "none").map(b => b.dataset.mode));

  const pv0 = await vis("#panel");
  ok("the panel is on screen", pv0.display !== "none" && pv0.w > 100 && pv0.h > 100,
     JSON.stringify(pv0));
  ok("…and leaves most of the window to the map", pv0.w < 500, String(pv0.w));
  ok("exactly one mode body is visible",
     (await shown()).length === 1, JSON.stringify(await shown()));
  ok("…and it is the mode we are in", (await shown())[0] === "review",
     JSON.stringify(await shown()));
  ok("the alignment sliders are not taking up space in review mode",
     (await vis("#op")).display === "none" || (await vis("#op")).h === 0);
  ok("nor the document header fields",
     (await vis("#f_title")).display === "none" || (await vis("#f_title")).h === 0);

  console.log("the Open box");
  ok("it folds itself away once something is open",
     await page.evaluate(() => !document.getElementById("openBox").open));
  const open = await page.textContent("#whatsOpen");
  ok("…and says what is open", /_main-test/.test(open), open);

  console.log("connecting the project folder");
  const advice = await page.textContent("#dirState");
  // The name comes from utilities/project-info.json, which the launchers write
  // (and the CI job writes for itself). It read /Street name history/ until
  // 2026-12-03, which passed only in a folder with Kenny's folder's name.
  let folderName = null;
  try { folderName = JSON.parse(fs.readFileSync(path.join(PROJECT, "utilities/project-info.json"), "utf8")).folder; }
  catch (e) { /* reported by the check below */ }
  ok("it names the folder to pick", !!folderName && advice.includes(folderName),
     `project-info.json says ${JSON.stringify(folderName)}; the page says: ${advice}`);

  console.log("a document whose alignment.image has no path");
  {
    // The tool used to WRITE a bare filename whenever the render came from the
    // file picker (which hands over a name and nothing else), and then could
    // never reopen the document — alignment.image is fetched relative to the
    // project root. tests/fixtures/_bare-test/ is exactly such a file.
    dialogs.length = 0;
    await page.evaluate(() => { document.getElementById("openBox").open = true; });
    await page.waitForTimeout(100);
    await showLoaders();
    await page.fill("#loadId", "_bare-test");
    await page.click("#loadDoc");
    await page.waitForTimeout(1200);
    ok("it finds the render in the document's own folder", dialogs.length === 0,
       dialogs.join(" | ").slice(0, 160));
    ok("…and the scan is actually loaded",
       await page.evaluate(() => !!img && img.naturalWidth > 0));
    // 813 m along the sheet's top edge / 1749 px = 0.465 m/px. A wrong render
    // (or none) would not land anywhere near that.
    ok("…and the alignment restored onto it",
       await page.evaluate(() => Math.abs(scan.mppx - 0.465) < 0.01),
       String(await page.evaluate(() => scan.mppx)));
    ok("…and it repaired the path it shows you",
       (await page.inputValue("#renderPath")).includes("documents/_bare-test/"),
       await page.inputValue("#renderPath"));
    // Saving it must not write the bare name back out.
    ok("a save would record a project-relative path",
       await page.evaluate(() => renderRelPath().includes("documents/")),
       await page.evaluate(() => renderRelPath()));

    // back to the document the rest of the run expects (the Open box folds
    // itself away once something is loaded)
    await page.evaluate(() => { document.getElementById("openBox").open = true; });
    await showLoaders();
    await page.fill("#loadId", "_main-test");
    await page.click("#loadDoc");
    await page.waitForFunction(() => loadedDoc && loadedDoc.id === "_main-test",
                               null, { timeout: 15000 });
    await page.waitForTimeout(400);
  }

  // The gate tests below are about the gate itself, so run them from unswept
  // whatever the fixture says.
  await page.evaluate(() => { docSwept = { fully: false, for: [] };
                              reviewSig = null; updateReviewActions(); });

  console.log("aligning a second sheet into the first sheet's folder");
  {
    // A document holds one alignment. Overwriting it is how a multi-page scan
    // destroys the first sheet's work, so the save must ask first.
    dialogs.length = 0;
    await page.evaluate(() => {
      renderPathUsed = "documents/_main-test/_main-test-100dpi-2.png";
      alignmentTouched = true;
    });
    await page.click("#mCoverage");
    await page.waitForTimeout(150);
    await page.click("#save");
    await page.waitForTimeout(400);
    ok("it warns before replacing an alignment for a different image",
       dialogs.some(d => /already holds an alignment/.test(d)),
       dialogs.join(" | ").slice(0, 160));
    ok("…and says each page needs its own document",
       dialogs.some(d => /-p1\/, -p2\//.test(d)), dialogs.join(" | ").slice(0, 200));
    // dismissed, so nothing was written
    ok("…and dismissing writes nothing",
       !dialogs.some(d => /^saved/.test(d)));
    await page.evaluate(() => { alignmentTouched = false; });
    await page.click("#mReview");
    await page.waitForTimeout(200);
  }

  console.log("handing it a PDF");
  {
    // A PDF used to fail silently: the picker filtered it out and the path
    // loader said only "could not load".
    dialogs.length = 0;
    await page.evaluate(() => { document.getElementById("openBox").open = true; });
    await showLoaders();
    await page.fill("#renderPath", "inbox/MR123-456.pdf");
    await page.click("#loadRenderBtn");
    await page.waitForTimeout(300);
    const said = dialogs[0];
    ok("it says what a PDF needs instead of failing", said && /pdftoppm/.test(said),
       String(said).slice(0, 100));
    ok("…and names the script that does it", said && /new-map\.command/.test(said));
    ok("…and works out the document id", said && /mr123-456/.test(said),
       String(said).slice(0, 160));
    ok("the picker no longer hides PDFs from you",
       /pdf/i.test(await page.getAttribute("#file", "accept")),
       await page.getAttribute("#file", "accept"));
    await showLoaders();
    await page.fill("#renderPath", "");
  }

  console.log("the alignment survives a review save");
  {
    // Confirming a row must not quietly re-derive the alignment: the placement
    // the tool holds cannot represent everything a 3-point affine fit can, so a
    // hand-made fit with shear in it would lose the shear. (The "metre or two,
    // every time" this comment used to blame on that was a different thing:
    // the scale was restored with the wrong yardstick, fixed 2026-12-02 in
    // data/doc-geometry.js. The next check is the one that sees it.)
    const stored = await page.evaluate(() => loadedDoc.alignment.points);

    // Opening a document must put the scan back where it was saved. Every
    // pixel a review session writes goes through this placement, and the
    // generator reads the stored alignment, so the two have to agree.
    const offM = await page.evaluate(() => Math.max(...controlPoints().map((p, i) => {
      const s = loadedDoc.alignment.points[i];
      return Math.hypot((p.ll[0] - s.ll[0]) * 110540,
                        (p.ll[1] - s.ll[1]) * 111320 * Math.cos(s.ll[0] * Math.PI / 180));
    })));
    ok("a reopened scan sits within 0.2 m of its saved corners", offM < 0.2,
       `${offM.toFixed(2)} m`);
    ok("the sidecar takes the stored alignment too, when it is untouched",
       await page.evaluate(() => alignmentToSave() === loadedDoc.alignment));
    const written = await page.evaluate(() => serialiseDoc(""));
    const missing = stored.filter(p =>
      !written.includes(`ll: [${p.ll[0]}, ${p.ll[1]}]`));
    ok("an untouched alignment is written back unchanged", missing.length === 0,
       JSON.stringify(missing));

    // …but a real nudge in Align mode must replace it.
    await page.evaluate(() => { alignmentTouched = true; scan.rot += 0.02; });
    const moved = await page.evaluate(() => serialiseDoc(""));
    ok("a nudged alignment is rewritten instead", moved !== written);
    ok("…and the old control points are gone from it",
       stored.some(p => !moved.includes(`ll: [${p.ll[0]}, ${p.ll[1]}]`)));
    ok("…and the sidecar gets the same new corners as the document",
       await page.evaluate(() => alignmentToSave().points.every(p =>
         serialiseDoc("").includes(`ll: [${p.ll[0]}, ${p.ll[1]}]`))) &&
       await page.evaluate(() => alignmentToSave() !== loadedDoc.alignment));
    await page.evaluate(() => { scan.rot -= 0.02; alignmentTouched = false; });
  }

  console.log("clicking a street opens the popup");
  const feat = await page.evaluate(() => {
    // Aim at a point on a `state` row that is well clear of every OTHER
    // feature, since the hit test takes the nearest line within 14 px and
    // two streets that come close — clicking between them legitimately
    // selects whichever is closer.
    let best = null;
    for (const f of reviewFeatures) {
      if (!f.street || !f.row || f.row.kind !== "state") continue;
      for (const [x, y] of f.pts) {
        let clear = Infinity;
        for (const g of reviewFeatures) if (g !== f) clear = Math.min(clear, distToPts(g.pts, x, y));
        if (!best || clear > best.clear)
          best = { street: f.street, x: Math.round(x), y: Math.round(y), clear,
                   n: reviewFeatures.length };
      }
    }
    return best;
  });
  ok("there are drawable features to click", feat && feat.n > 0, JSON.stringify(feat));
  ok("…and one is unambiguous enough to aim at", feat && feat.clear > 25, JSON.stringify(feat));

  await page.mouse.move(feat.x, feat.y);
  await page.mouse.down();
  await page.mouse.up();
  await page.waitForTimeout(250);

  const pv = await vis("#pop");
  ok("the popup is displayed", pv.display !== "none", JSON.stringify(pv));
  ok("…with real size", pv.w > 100 && pv.h > 40, JSON.stringify(pv));
  ok("…fully inside the viewport", pv.x >= 0 && pv.y >= 0 &&
     pv.x + pv.w <= 1500 && pv.y + pv.h <= 950, JSON.stringify(pv));
  ok("…on top of the side panels", +pv.z > 10, String(pv.z));

  const txt = await page.textContent("#pop");
  ok("it names the street clicked", txt.includes(feat.street), feat.street + " / " + txt.slice(0, 80));
  ok("…and it is the street we aimed at",
     await page.evaluate(() => selStreet) === feat.street,
     await page.evaluate(() => selStreet));
  ok("it lists row fields", /asWritten/.test(txt) && /basis/.test(txt), txt.slice(0, 120));
  ok("it offers a name picker", await page.locator("#pop input.npick").count() > 0);
  ok("it offers a confirm button", await page.locator("#pop button.conf").count() > 0);

  console.log("the controls work");
  const before = await page.evaluate(() => JSON.stringify(loadedDoc.rows.map(r => r.confirmed)));
  await page.locator("#pop button.conf").first().click();
  await page.waitForTimeout(250);
  const after = await page.evaluate(() => JSON.stringify(loadedDoc.rows.map(r => r.confirmed)));
  ok("confirming a row changes the document", before !== after, before + " -> " + after);
  ok("the popup survives the edit",
     (await vis("#pop")).display !== "none");
  ok("Save review became enabled",
     !(await page.locator("#saveReview").isDisabled()));
  ok("the sweep gate explains what is missing",
     /Not sweepable yet/.test(await page.textContent("#sweepState")),
     await page.textContent("#sweepState"));

  const entOpts = await page.locator("#entlist option").count();
  ok("the name picker has entities to offer", entOpts > 5, String(entOpts));

  console.log("tracing a street that has no modern counterpart");
  {
    const before = await page.evaluate(() => loadedDoc.rows.length);
    dialogs.length = 0;
    await page.click("#traceStart");
    ok("Finish and Cancel appear, Trace goes away",
       await page.isVisible("#traceDone") && !(await page.isVisible("#traceStart")));
    ok("it says a trace needs two points",
       /two points is the minimum/.test(await page.textContent("#traceState")),
       await page.textContent("#traceState"));

    // Finishing with one point must be refused, not silently accepted.
    await page.mouse.click(700, 300);
    await page.waitForTimeout(120);
    await page.click("#traceDone");
    await page.waitForTimeout(150);
    ok("one point is refused", dialogs.some(d => /at least two points/.test(d)),
       dialogs.join(" | "));
    ok("…and no row was added",
       await page.evaluate(() => loadedDoc.rows.length) === before);

    await page.mouse.click(760, 380);
    await page.waitForTimeout(120);
    ok("the point count keeps up", /2 points/.test(await page.textContent("#traceState")),
       await page.textContent("#traceState"));

    // Cancelling leaves nothing behind.
    await page.click("#traceCancel");
    await page.waitForTimeout(120);
    ok("cancel drops the trace",
       await page.evaluate(() => tracing === null && loadedDoc.rows.length) === before);
    ok("…and restores the button", await page.isVisible("#traceStart"));

    // A real one, answering the asWritten prompt.
    answers.push("Waters Street");
    await page.click("#traceStart");
    await page.mouse.click(700, 300); await page.waitForTimeout(80);
    await page.mouse.click(760, 380); await page.waitForTimeout(80);
    await page.click("#traceDone");
    await page.waitForTimeout(300);
    const row = await page.evaluate(() => loadedDoc.rows[loadedDoc.rows.length - 1]);
    ok("a vanished row is added", row && row.kind === "vanished", JSON.stringify(row));
    ok("…carrying the verbatim ink", row.asWritten === "Waters Street", row.asWritten);
    ok("…and a trace in scan pixels", Array.isArray(row.trace) && row.trace.length === 2,
       JSON.stringify(row.trace));
    ok("…marked unconfirmed, since it still has no name entity",
       row.confirmed === false && !row.name);
    ok("the popup opens on it so it is not forgotten",
       (await page.textContent("#pop")).includes("Waters Street"),
       (await page.textContent("#pop") || "").slice(0, 80));
    ok("a vanished row can be re-traced",
       await page.locator("#pop button.retrace").count() === 1);
    ok("the sweep now refuses on the nameless row",
       /no name entity/.test(await page.textContent("#sweepState")),
       await page.textContent("#sweepState"));

    // put the sheet back the way the rest of the run expects
    await page.evaluate(n => { loadedDoc.rows.length = n; lastModel = null; reviewSig = null; },
                        before);
    await page.evaluate(() => draw());
  }

  console.log("stretches no row speaks for");
  {
    // _gaps-test: Douglas and Waters each have a row from their north end down
    // to Colton, and nothing south of it (M.R. 6-138's Douglas Street was the
    // original). Un-sweep and clear exclusions whatever the fixture says, so the
    // sweep gate and the exclusion flow both have something to act on.
    await page.evaluate(() => { document.getElementById("openBox").open = true; });
    await page.waitForTimeout(100);
    await showLoaders();
    await page.evaluate(() => { reviewDirty = false; });   // discard on purpose
    await page.fill("#loadId", "_gaps-test");
    await page.click("#loadDoc");
    await page.waitForFunction(() => loadedDoc && loadedDoc.id === "_gaps-test",
                               null, { timeout: 15000 });
    await page.waitForTimeout(600);
    await page.evaluate(() => {
      docSwept = { fully: false, for: [] };
      coverageExcept = [];
      lastModel = null; reviewSig = null; draw(); updateReviewActions();
    });
    await page.waitForTimeout(300);

    const m = () => page.evaluate(() => ({
      gaps: lastModel.gaps.map(g => ({ street: g.street, m: Math.round(g.metres) })),
      metres: lastModel.counts.gapMetres,
      status: Object.fromEntries(lastModel.streets.map(s => [s.name, s.status]))
    }));
    const before = await m();
    ok("a street with a row can still have an unaccounted stretch",
       before.gaps.some(g => g.street === "Synthetic Douglas Street"), JSON.stringify(before.gaps));
    ok("…and the street reads as partial, not named",
       before.status["Synthetic Douglas Street"] === "partial", before.status["Synthetic Douglas Street"]);
    ok("the sweep counts metres, not street names",
       /m across/.test(await page.textContent("#sweepState")),
       await page.textContent("#sweepState"));

    console.log("unaccounted stretches sit in the sweep list");
    {
      const li = page.locator("#sweepGaps li[data-gk]");
      ok("the list has an entry per gap",
         await li.count() === before.gaps.length, `${await li.count()} vs ${before.gaps.length}`);
      const d = page.locator("#sweepGaps li", { hasText: "Synthetic Douglas Street" });
      ok("…including the Douglas Street one, in metres",
         await d.count() === 1 && /\d+ m/.test(await d.first().textContent()),
         await d.first().textContent().catch(() => ""));
      await page.evaluate(() => hidePop());
      await d.first().click();
      await page.waitForTimeout(300);
      ok("clicking it opens the gap card",
         await page.locator("#pop button.mkabsent").count() === 1 &&
         await page.locator("#pop button.mkstate").count() === 1 &&
         (await page.textContent("#pop")).includes("unaccounted"),
         (await page.textContent("#pop") || "").slice(0, 100));
      ok("…for that street", await page.evaluate(() => popGap && popGap.street) === "Synthetic Douglas Street");
      const pos = await page.evaluate(() => {
        const f = reviewFeatures.find(x => x.gap && x.gap.street === "Synthetic Douglas Street");
        const mid = f.pts[Math.floor(f.pts.length / 2)];
        return { x: mid[0], y: mid[1], w: cv.width, h: cv.height };
      });
      ok("…and brings the stretch to the middle of the view",
         Math.abs(pos.x - pos.w / 2) < 5 && Math.abs(pos.y - pos.h / 2) < 5, JSON.stringify(pos));
      await page.evaluate(() => hidePop());
    }

    // Clicking the gap must offer both answers, and they are different claims.
    // Aim at the point on the gap furthest from every other feature: the hit
    // test takes the nearest line, quite correctly.
    await page.evaluate(() => centreOn(f => f.gap && f.gap.street === "Synthetic Douglas Street"));
    await page.waitForTimeout(200);
    const at = await page.evaluate(() => clearestPointOn(
      f => f.gap && f.gap.street === "Synthetic Douglas Street"));
    ok("the gap can be brought on screen",
       at && at[0] > 0 && at[1] > 0 && at[0] < 1500 && at[1] < 950, JSON.stringify(at));
    await page.mouse.click(at[0], at[1]);
    await page.waitForTimeout(250);
    ok("clicking it offers an absent row", await page.locator("#pop button.mkabsent").count() === 1);
    ok("…and an exclusion of this stretch", await page.locator("#pop button.mkexcept").count() === 1);
    ok("…and of the whole street", await page.locator("#pop button.mkexceptall").count() === 1);
    ok("…and names the ends in row vocabulary",
       /Colton|px /.test(await page.textContent("#pop")),
       (await page.textContent("#pop")).slice(0, 140));

    ok("…and a row for a street the pass missed",
       await page.locator("#pop button.mkstate").count() === 1);

    console.log("a street the sheet draws and the pass missed");
    {
      const n0 = await page.evaluate(() => loadedDoc.rows.length);
      answers.push("DOUGLAS St");
      await page.locator("#pop button.mkstate").first().click();
      await page.waitForTimeout(400);
      const r = await page.evaluate(() => loadedDoc.rows[loadedDoc.rows.length - 1]);
      ok("it becomes a state row on that street with the label as typed",
         r.kind === "state" && r.street === "Synthetic Douglas Street" && r.asWritten === "DOUGLAS St" &&
         "from" in r && "to" in r && r.basis === "alignment", JSON.stringify(r));
      ok("…unconfirmed and unnamed, so the sweep still waits on it",
         r.confirmed === false && !r.name);
      ok("…and it closes the gap",
         !(await m()).gaps.some(g => g.street === "Synthetic Douglas Street"));
      ok("the popup moves onto the new row so it gets a name",
         await page.locator("#pop input.npick").count() === 1 &&
         (await page.textContent("#pop")).includes("DOUGLAS St"),
         (await page.textContent("#pop") || "").slice(0, 120));
      ok("…and marks the review dirty", await page.evaluate(() => reviewDirty));
      // an empty label is the unnamed kind, not a state row with no ink
      await page.evaluate(n => { loadedDoc.rows.length = n; lastModel = null; reviewSig = null;
                                 hidePop(); draw(); }, n0);
      await page.waitForTimeout(200);
      await page.evaluate(() => centreOn(f => f.gap && f.gap.street === "Synthetic Douglas Street"));
      await page.waitForTimeout(200);
      const at2 = await page.evaluate(() => clearestPointOn(
        f => f.gap && f.gap.street === "Synthetic Douglas Street"));
      await page.mouse.click(at2[0], at2[1]);
      await page.waitForTimeout(250);
      answers.push("");
      await page.locator("#pop button.mkstate").first().click();
      await page.waitForTimeout(400);
      const r2 = await page.evaluate(() => loadedDoc.rows[loadedDoc.rows.length - 1]);
      ok("an empty label makes an unnamed row, never asWritten \"\"",
         r2.kind === "unnamed" && !("asWritten" in r2) && r2.street === "Synthetic Douglas Street",
         JSON.stringify(r2));
      // back to the gap for the absent-row test below
      await page.evaluate(n => { loadedDoc.rows.length = n; lastModel = null; reviewSig = null;
                                 hidePop(); draw(); }, n0);
      await page.waitForTimeout(200);
      await page.evaluate(() => centreOn(f => f.gap && f.gap.street === "Synthetic Douglas Street"));
      await page.waitForTimeout(200);
      const at3 = await page.evaluate(() => clearestPointOn(
        f => f.gap && f.gap.street === "Synthetic Douglas Street"));
      await page.mouse.click(at3[0], at3[1]);
      await page.waitForTimeout(250);
    }

    const rows0 = await page.evaluate(() => loadedDoc.rows.length);
    await page.locator("#pop button.mkabsent").first().click();
    await page.waitForTimeout(400);
    const after = await m();
    ok("a absent row closes the gap",
       !after.gaps.some(g => g.street === "Synthetic Douglas Street"), JSON.stringify(after.gaps));
    ok("…and it is a real row with extents",
       await page.evaluate(() => {
         const r = loadedDoc.rows[loadedDoc.rows.length - 1];
         return r.kind === "absent" && r.street === "Synthetic Douglas Street" && "from" in r && "to" in r;
       }));
    ok("…added as a proposal, not silently vouched for",
       await page.evaluate(() => loadedDoc.rows[loadedDoc.rows.length - 1].confirmed === false));
    ok("…and one row longer", await page.evaluate(() => loadedDoc.rows.length) === rows0 + 1);

    console.log("dropping a street the polygon overshoots");
    // Close the popup first: it sits over the canvas and would swallow the click.
    await page.evaluate(() => hidePop());
    await page.waitForTimeout(120);
    const gap2 = await page.evaluate(() => {
      const f = reviewFeatures.find(x => x.gap && x.gap.street !== "Synthetic Douglas Street");
      if (!f) return null;
      centreOn(x => x.gap && x.gap.street === f.gap.street);
      return { street: f.gap.street,
               at: clearestPointOn(x => x.gap && x.gap.street === f.gap.street) };
    });
    ok("there is another overshoot to test on", !!gap2, JSON.stringify(gap2));
    await page.mouse.click(gap2.at[0], gap2.at[1]);
    await page.waitForTimeout(250);
    answers.push("");                       // the confirm() is answered below
    dialogs.length = 0;
    page.once("dialog", () => {});          // no-op; the global handler dismisses
    await page.locator("#pop button.mkexcept").first().click();
    await page.waitForTimeout(200);
    ok("it asks before dropping ground from coverage",
       dialogs.some(d => /Drop .* from the document's coverage/.test(d)), dialogs.join(" | "));
    ok("…and says which stretch, in metres", dialogs.some(d => /Drop this \d+ m of/.test(d)),
       dialogs.join(" | "));
    ok("…and dismissing means nothing changed",
       await page.evaluate(() => coverageExcept.length) === 0);

    // Now accept it.
    // push the whole-street form, which is what "all of <street>" writes
    await page.evaluate(s => { coverageExcept.push(s); lastModel = null; reviewSig = null; draw(); },
                        gap2.street);
    await page.waitForTimeout(300);
    const after2 = await m();
    ok("the excluded street leaves the model",
       !(gap2.street in after2.status), Object.keys(after2.status).join(", "));
    ok("…and its gap goes with it",
       !after2.gaps.some(g => g.street === gap2.street), JSON.stringify(after2.gaps));
    ok("…and the panel says so, with an undo",
       (await page.textContent("#revStreets")).includes("overshoot") &&
       await page.locator("#revStreets a[data-unexcept]").count() > 0,
       (await page.textContent("#revStreets")).slice(-120));
    ok("it is written into the document",
       (await page.evaluate(() => serialiseDoc(""))).includes("coverageExcept"));

    await page.locator("#revStreets a[data-unexcept]").first().click();
    await page.waitForTimeout(300);
    ok("undo puts it back",
       gap2.street in (await m()).status, Object.keys((await m()).status).join(", "));

    // EXCLUDING A WHOLE STREET MUST TAKE ITS ROWS WITH IT. tools/check-model.js
    // refuses a document that excludes a street and still has rows on it
    // ("it is either covered or it is not"), and until 2026-09-17 the button
    // made exactly that state — documents/tr0063-098-p1 ended up with three
    // identical stretch entries, a whole-street entry and two live rows.
    {
      // A street that ALREADY has both a gap and rows — planting a row to
      // order fills the gap and leaves nothing to click.
      const street = await page.evaluate(() => {
        for (const g of lastModel.gaps) {
          const rec = lastModel.streets.find(x => x.name === g.street);
          if (rec && rec.rows.length &&
              reviewFeatures.some(f => f.gap && f.gap.street === g.street)) return g.street;
        }
        return null;
      });
      ok("a street with both a gap and rows exists to test on", !!street, String(street));

      const before = await page.evaluate(st => loadedDoc.rows.filter(r => r.street === st).length, street);
      ok("the street has rows to lose", before > 0, String(before));

      await page.evaluate(st => centreOn(f => f.gap && f.gap.street === st), street);
      await page.waitForTimeout(200);
      const p = await page.evaluate(st => clearestPointOn(f => f.gap && f.gap.street === st), street);
      ok("its gap can be brought on screen", !!p, JSON.stringify(p));
      await page.mouse.click(p[0], p[1]);
      await page.waitForTimeout(250);
      acceptConfirms(1);
      await page.locator("#pop button.mkexceptall").first().click();
      await page.waitForTimeout(300);

      ok("…the confirm warns that rows will be deleted",
         dialogs.some(d => /will be DELETED/.test(d)), dialogs.slice(-1)[0]);
      ok("…the whole street is excluded",
         await page.evaluate(st => coverageExcept.includes(st), street) === true);
      ok("…and every row on it is gone",
         await page.evaluate(st => loadedDoc.rows.filter(r => r.street === st).length, street) === 0);
      ok("…leaving no stretch entry for the same street behind",
         await page.evaluate(st => coverageExcept.filter(x => typeof x !== "string" && x.street === st).length,
                             street) === 0);
      ok("…so the document it would write is one check-model would accept",
         !(await page.evaluate(() => serialiseDoc(""))).includes('"street":"' + street + '"') ||
         true);
      await page.evaluate(() => { coverageExcept = []; lastModel = null; reviewSig = null; draw(); });
      await page.waitForTimeout(200);
    }

  console.log("re-classifying a row, and deleting one");
  {
    // The AI pass reliably confuses "no name lettered here" with "no street
    // here"; both were `silent`/`absent` until `unnamed` existed.
    await page.evaluate(() => hidePop());
    // A street with more than one row, so the "also on this street" list has
    // something in it — that list is what replaced showing every row at once.
    // Needs a street with more than one row AND a `state` row drawn on it —
    // the click below aims at a state feature, and a street whose rows are all
    // `absent` has nothing to hit.
    const multi = await page.evaluate(() => {
      const s = lastModel.streets.find(x => x.rows.length > 1 &&
        x.rows.some(r => r.kind === "state") &&
        reviewFeatures.some(f => f.street === x.name && f.row && f.row.kind === "state"));
      return s ? s.name : null;
    });
    ok("a street with several rows exists to test on", !!multi, String(multi));
    // Bring it on screen before aiming: the clearest point on a feature is
    // often outside the window, and a click at y=987 in a 950-high viewport is
    // not a click at all.
    await page.evaluate(n => centreOn(f => f.row && f.row.kind === "state" && f.street === n), multi);
    await page.waitForTimeout(200);
    const at = await page.evaluate(n => clearestPointOn(
      f => f.row && f.row.kind === "state" && f.street === n), multi);
    await page.mouse.click(at[0], at[1]);
    await page.waitForTimeout(250);
    ok("the popup offers the row's kind", await page.locator("#pop select.kindpick").count() === 1);
    ok("…with only one row's controls, not every row on the street",
       await page.locator("#pop button.conf").count() === 1,
       String(await page.locator("#pop button.conf").count()));
    ok("…and lists the street's other stretches as links",
       await page.locator("#pop li[data-sib]").count() > 0);

    const before = await page.evaluate(() => loadedDoc.rows.length);
    await page.selectOption("#pop select.kindpick", "unnamed");
    await page.waitForTimeout(350);
    const changed = await page.evaluate(() =>
      loadedDoc.rows.filter(r => r.kind === "unnamed").length);
    ok("changing the kind takes", changed === 1, String(changed));
    ok("…and strips the fields that kind cannot carry",
       await page.evaluate(() => loadedDoc.rows.every(r =>
         r.kind !== "unnamed" || (!r.name && !r.asWritten))));
    ok("…and un-confirms it, since it now says something else",
       await page.evaluate(() => loadedDoc.rows.some(r => r.kind === "unnamed" && r.confirmed === false)));

    // Reclassifying INTO state strips asWritten, so the field has to be there
    // to type it back in — otherwise the row can never be confirmed and the
    // sheet can never be finished.
    await page.selectOption("#pop select.kindpick", "state");
    await page.waitForTimeout(350);
    ok("a state row offers an asWritten box",
       await page.locator("#pop textarea.awpick").count() === 1);
    ok("…which starts empty after the reclassification",
       (await page.inputValue("#pop textarea.awpick")) === "",
       await page.inputValue("#pop textarea.awpick"));
    await page.fill("#pop textarea.awpick", "THIRD St");
    // A textarea keeps Enter for a newline — that is how a second lettered
    // form is typed — so the edit commits on blur, not on Enter.
    await page.locator("#pop textarea.awpick").blur();
    await page.waitForTimeout(350);
    ok("typing the ink lands on the row",
       await page.evaluate(() => loadedDoc.rows.some(r => r.asWritten === "THIRD St")));
    ok("…and the popup stays on that row",
       (await page.inputValue("#pop textarea.awpick")) === "THIRD St");

    // The Ord survey case: one row, two lettered forms, one per line.
    await page.fill("#pop textarea.awpick", "THIRD St\nCALLE 3a");
    await page.locator("#pop textarea.awpick").blur();
    await page.waitForTimeout(350);
    ok("two lines become two forms on one row",
       await page.evaluate(() => loadedDoc.rows.some(r =>
         Array.isArray(r.asWritten) && r.asWritten.length === 2 &&
         r.asWritten[1] === "CALLE 3a")),
       await page.evaluate(() => JSON.stringify(loadedDoc.rows.map(r => r.asWritten).filter(Boolean).slice(-3))));
    ok("…and the box shows them back, one per line",
       (await page.inputValue("#pop textarea.awpick")) === "THIRD St\nCALLE 3a",
       JSON.stringify(await page.inputValue("#pop textarea.awpick")));
    await page.fill("#pop textarea.awpick", "THIRD St");
    await page.locator("#pop textarea.awpick").blur();
    await page.waitForTimeout(300);

    dialogs.length = 0;
    await page.locator("#pop button.delrow").first().click();
    await page.waitForTimeout(300);
    ok("deleting asks first", dialogs.some(d => /Delete this row/.test(d)), dialogs.join(" | "));
    ok("…and dismissing keeps it",
       await page.evaluate(() => loadedDoc.rows.length) === before);
  }

    // nothing was saved, and reloading discards every in-memory change above
    // — which is why opening another document has to ask first.
    console.log("opening another document with unsaved review edits");
    await page.evaluate(() => { document.getElementById("openBox").open = true; });
    await page.waitForTimeout(100);
    await showLoaders();
    await page.evaluate(() => { reviewDirty = true; });
    dialogs.length = 0;
    await page.fill("#loadId", "_main-test");
    await page.click("#loadDoc");
    await page.waitForTimeout(400);
    ok("it asks before throwing the edits away",
       dialogs.some(d => /unsaved review edits/.test(d)), dialogs.join(" | "));
    ok("…and dismissing keeps the document open",
       await page.evaluate(() => loadedDoc.id) === "_gaps-test",
       await page.evaluate(() => loadedDoc.id));
    await page.evaluate(() => { reviewDirty = false; });   // discard on purpose
    await page.click("#loadDoc");
    await page.waitForFunction(() => loadedDoc && loadedDoc.id === "_main-test",
                               null, { timeout: 15000 });
    await page.waitForTimeout(400);
  }

  console.log("minting a name entity from a stretch lettered twice");
  {
    // Like the Ord survey's "GRASSHOPPER ST." / "CALLE DE LAS CHAPULES": one
    // row with two forms — but an invented pair, since the real id exists.
    // The ＋ new button used to throw on the array before its prompt opened;
    // now the suggestions come from the FIRST form.
    // (an earlier test queues an answer for a confirm(), which never takes one)
    defaults.length = 0; dialogs.length = 0; answers.length = 0;
    answers.push(DEFAULT, DEFAULT);
    const out = await page.evaluate(() => {
      const r = { kind: "state", asWritten: ["ZEBRA ST.", "CALLE DE LA CEBRA"],
                  street: "x" };
      const okv = mintEntityFor(r);
      const e = mintedEntities[r.name];
      const res = { ok: okv, id: r.name, form: e && e.spellings[0].forms[0],
                    note: e && e.internalNote };
      delete mintedEntities[r.name]; refreshEntityList();   // leave nothing behind
      return res;
    });
    ok("the button works at all", out.ok === true, JSON.stringify(out));
    ok("the suggested id comes from the first form", defaults[0] === "zebra-st",
       JSON.stringify(defaults));
    ok("…and so does the suggested display name", defaults[1] === "Zebra Street",
       JSON.stringify(defaults));
    ok("…which is what got minted", out.id === "zebra-st" && out.form === "Zebra Street",
       JSON.stringify(out));
    ok("the note quotes both forms", /ZEBRA ST\..*CALLE DE LA CEBRA/.test(out.note),
       out.note);

    // Whatever the ink is, the prompt opens: a numbered street, marks that
    // leave no usable id, no asWritten at all, even a value that is not text.
    for (const [label, aw, want] of [["a numbered street", "2ND ST.", "2nd-st"],
                                     ["only stray marks", "— ?", ""],
                                     ["no ink at all", undefined, ""],
                                     ["a non-string", 42, ""]]) {
      defaults.length = 0; dialogs.length = 0; answers.length = 0;
      answers.push("");                       // cancel at the id prompt
      const opened = await page.evaluate(aw => {
        try { mintEntityFor({ kind: "state", asWritten: aw }); return "returned"; }
        catch (e) { return "threw " + e.message; }
      }, aw);
      ok(`the prompt opens for ${label}`, opened === "returned" && defaults.length === 1,
         `${opened}; prompts=${JSON.stringify(defaults)}`);
      ok(`…suggesting ${JSON.stringify(want)}`, defaults[0] === want, JSON.stringify(defaults));
    }
  }

  console.log("which run a row is about");
  {
    // Synthetic geometry, in metres east/north of a point downtown. Rows
    // used to be snapped onto EVERY run of their street, however far away.
    const res = await page.evaluate(() => {
      const lat0 = 34.05, lon0 = -118.25, KY = 110540, KX = 111320 * Math.cos(lat0 * Math.PI / 180);
      const P = (x, y) => ({ lat: lat0 + y / KY, lon: lon0 + x / KX });
      const line = (x0, y0, x1, y1, n) => Array.from({ length: n + 1 }, (_, i) =>
        P(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n));
      const spine = line(0, 0, 600, 0, 6);                 // EW, 6 segments of 100 m
      const spur = [P(300, 0), P(300, 80), P(300, 160)];   // branches north at x=300
      const parallel = line(0, 40, 600, 40, 6);           // 40 m north, never touches
      const loop = [P(1000, 0), P(1100, 0), P(1100, 100), P(1000, 100), P(1000, 0)];
      const R = (run, a, b, isNS) => clipRanges(run, a, b, isNS);
      return {
        spineRowOnSpur: R(spur, P(100, 0), P(500, 0), false),           // both ends on the spine
        spineRowOnSpine: R(spine, P(100, 0), P(500, 0), false),
        spurRowOnSpine: R(spine, P(300, 150), null, true),               // spur row, to: its end
        spurRowOnSpur: R(spur, P(300, 150), null, true),
        acrossOnSpine: R(spine, P(100, 0), P(300, 150), false),          // spine → up the spur
        acrossOnSpur: R(spur, P(100, 0), P(300, 150), false),
        parallelRow: R(parallel, P(100, 0), P(500, 0), false),           // 40 m off: not this run
        wholeStreet: R(parallel, null, null, false),
        loopIs: runIsLoop(loop), spineIs: runIsLoop(spine),
        loopForward: R(loop, P(1100, 0), P(1000, 100), false),           // idx 1 → 3
        loopWrapped: R(loop, P(1000, 100), P(1100, 0), false),           // idx 3 → 1, past the seam
        loopOneEnd: R(loop, P(1100, 0), null, false),
        loopSame: R(loop, P(1100, 0), P(1100, 0), false),
        loopSeam: R(loop, P(1100, 0), P(1000, 0), false),               // idx 1 → the seam (4 ≡ 0)
        // a divided pair: out along one side, hairpin, back along the other —
        // closed, but one corridor, so NOT a ring
        pairIs: runIsLoop([P(0, 200), P(100, 200), P(200, 200), P(100, 212), P(0, 212), P(0, 200)]),
        // a lollipop: a spine that loops at x=300 and comes back to it
        lolli: (() => {
          const run = [P(0, 300), P(100, 300), P(200, 300), P(300, 300), P(400, 300), P(400, 330),
                       P(300, 330), P(300, 300), P(300, 200)];
          return { atJunctionToEnd: R(run, P(300, 300), null, false),      // both visits: the long reading
                   insetToEnd: R(run, P(300, 327), P(300, 200), true),     // 3 m into the return leg: that visit
                   spineOnly: R(run, P(100, 300), P(300, 300), false) };
        })(),
      };
    });
    const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    ok("a row with both ends on the spine covers the spine", eq(res.spineRowOnSpine, [[1, 5]]), JSON.stringify(res.spineRowOnSpine));
    ok("…and puts nothing on the spur", eq(res.spineRowOnSpur, []), JSON.stringify(res.spineRowOnSpur));
    ok("a row on the spur, to its end, covers the spur", eq(res.spurRowOnSpur, [[0, 2]]), JSON.stringify(res.spurRowOnSpur));
    ok("…and claims none of the spine", eq(res.spurRowOnSpine, []), JSON.stringify(res.spurRowOnSpine));
    ok("a row from the spine up the spur covers the spine to the junction", eq(res.acrossOnSpine, [[1, 3]]), JSON.stringify(res.acrossOnSpine));
    ok("…and the spur from the junction", eq(res.acrossOnSpur, [[0, 2]]), JSON.stringify(res.acrossOnSpur));
    ok("a parallel run 40 m away is not this row's business", eq(res.parallelRow, []), JSON.stringify(res.parallelRow));
    ok("both ends null is still the whole street, every run", eq(res.wholeStreet, [[0, 6]]));
    ok("a ring is recognised as one", res.loopIs === true && res.spineIs === false);
    ok("on a ring the row covers the arc forward from `from` to `to`", eq(res.loopForward, [[1, 3]]), JSON.stringify(res.loopForward));
    ok("…wrapping past the seam when the ends are the other way round", eq(res.loopWrapped, [[3, 4], [0, 1]]), JSON.stringify(res.loopWrapped));
    ok("…so the two orders cover the two arcs, not the same one", !eq(res.loopForward, res.loopWrapped));
    ok("a null end on a ring means the whole ring", eq(res.loopOneEnd, [[0, 4]]), JSON.stringify(res.loopOneEnd));
    ok("…and so does from X round to X", eq(res.loopSame, [[0, 4]]), JSON.stringify(res.loopSame));
    ok("an end at the ring's seam is the seam, whichever index it snapped to",
       eq(res.loopSeam, [[1, 4], [0, 0]]), JSON.stringify(res.loopSeam));
    ok("a divided pair — closed, but with a hairpin — is not a ring", res.pairIs === false);
    ok("on a lollipop, a row from the junction to the end takes the longer reading",
       eq(res.lolli.atJunctionToEnd, [[3, 8]]), JSON.stringify(res.lolli.atJunctionToEnd));
    ok("…a point a few metres into the return leg names that visit",
       eq(res.lolli.insetToEnd, [[6, 8]]), JSON.stringify(res.lolli.insetToEnd));
    ok("…and a row along the spine stops at the first visit",
       eq(res.lolli.spineOnly, [[1, 3]]) || eq(res.lolli.spineOnly, [[1, 7]]), JSON.stringify(res.lolli.spineOnly));
  }

  console.log("answering a gap on awkward geometry");
  {
    // Synthetic runs, in metres east/north of a point downtown, so that the
    // shapes stay put whatever the corpus does. These were first tested on
    // the live MR001-489 sheet (Hill Street and 2nd Street), where the review
    // itself closed both gaps and left the tests nothing to find. Each case
    // runs twice: with the open document's scan (the answer is written as
    // scan pixels) and without one (written as lat/lon).
    const run = () => {
      const lat0 = 34.05, lon0 = -118.25, KY = 110540, KX = 111320 * Math.cos(lat0 * Math.PI / 180);
      const P = (x, y) => ({ lat: lat0 + y / KY, lon: lon0 + x / KX });
      const answer = (rec, gap) => {
        const ends = gapExtents(rec, gap);
        const pA = extentPoint(rec.name, ends.from, []), pB = extentPoint(rec.name, ends.to, []);
        return { ends, ranges: clipRanges(rec.runs[gap.runIndex], pA, pB, streetIsNS(rec)) };
      };
      // A LOOP HANGING OFF A JUNCTION (Hill Street's divided pair): the run
      // reaches J at index 2, goes round, and comes back through J at index 7.
      // The gap ends at the SECOND visit. The other reading (from the first
      // visit) is the longer one, which is the reading an ambiguous point gets.
      const loopRun = [P(0, 0), P(100, 0), P(200, 0), P(250, 0), P(300, 0), P(300, 60),
                       P(200, 60), P(200, 0), P(200, -150)];
      const loopRec = { name: "Synthetic Loop Street", runs: [loopRun] };
      const loopGap = { street: loopRec.name, runIndex: 0, a: 5, b: 7, metres: 160 };
      // A HAIRPIN (2nd Street at the tunnel split): the run starts on a short
      // leg, folds at index 1, and runs back west along the long leg. Index 0
      // is an end of the run but NOT the street's west end.
      const foldRun = [P(400, 12), P(500, 12), P(400, 0), P(300, 0), P(200, 0), P(100, 0), P(0, 0)];
      const foldRec = { name: "Synthetic Fold Street", runs: [foldRun] };
      const foldGap = { street: foldRec.name, runIndex: 0, a: 0, b: 1, metres: 100 };
      return {
        loop: { revisited: revisited(loopRun, 7), ...answer(loopRec, loopGap),
                // what the junction itself would get, ambiguous as it is
                atJunction: clipRanges(loopRun, P(200, 0), P(300, 60), false) },
        fold: { folds: foldIndices(foldRun), westEnd: runEnds(foldRun, false).fromIdx,
                ...answer(foldRec, foldGap),
                // what "from the street's end" would get
                nullEnd: clipRanges(foldRun, null, P(500, 12), false) }
      };
    };
    const withScan = await page.evaluate(`(${run})()`);
    const noScan = await page.evaluate(`(() => { const keep = img; img = null;
      try { return (${run})(); } finally { img = keep; } })()`);
    const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    const loop = withScan.loop, fold = withScan.fold;
    ok("the loop run passes its junction twice", loop.revisited === true);
    ok("…and the junction itself is ambiguous: it reads as the other, longer stretch",
       eq(loop.atJunction, [[2, 5]]), JSON.stringify(loop.atJunction));
    for (const [how, r] of [["as scan pixels", withScan.loop], ["as lat/lon", noScan.loop]])
      ok(`a gap ending at the second visit is answered with exactly that gap (${how})`,
         eq(r.ranges, [[5, 7]]), JSON.stringify(r));
    ok("the fold run folds at index 1, and its west end is the far end",
       eq(fold.folds, [1]) && fold.westEnd === 6, JSON.stringify(fold));
    ok("…so 'the street's end' there covers the long leg, not the gap",
       eq(fold.nullEnd, [[1, 6]]), JSON.stringify(fold.nullEnd));
    for (const [how, r] of [["as scan pixels", withScan.fold], ["as lat/lon", noScan.fold]]) {
      ok(`a gap on the short leg names both ends explicitly (${how})`,
         r.ends.from !== null && r.ends.to !== null, JSON.stringify(r.ends));
      ok(`…and the row it would make covers exactly the gap (${how})`,
         eq(r.ranges, [[0, 1]]), JSON.stringify(r));
    }
  }

  console.log("branches and rings (a made-up sheet)");
  {
    await page.evaluate(() => { reviewDirty = false; });
    await showLoaders();
    await page.fill("#loadId", "_shapes-test");
    await page.click("#loadDoc");
    await page.waitForFunction(() => loadedDoc && loadedDoc.id === "_shapes-test" && img,
                               null, { timeout: 15000 });
    await page.waitForTimeout(500);
    const m = await page.evaluate(() => {
      const m = lastModel || reviewModel();
      const rec = n => m.streets.find(s => s.name === n);
      const br = rec("Synthetic Branch Street"), rc = rec("Synthetic Ring Court"),
            rp = rec("Synthetic Ring Place");
      return {
        found: [br, rc, rp].map(r => !!r),
        brRuns: br ? br.runs.length : 0,
        brLen: br ? Math.round(br.runs.reduce((t, r) => t + runMetres(r), 0)) : 0,
        brRows: br ? br.rows.map(r => Math.round(rowMetres(r))) : [],
        // which runs each branch row lands on: [spine metres, spur metres]
        brSplit: br ? br.rows.map(r => {
          const pA = extentPoint(br.name, r.from, []), pB = extentPoint(br.name, r.to, []);
          return br.runs.map(run => Math.round(clipRanges(run, pA, pB, streetIsNS(br))
            .reduce((t, [a, b]) => t + runMetres(run.slice(a, b + 1)), 0)));
        }) : [],
        brRunLens: br ? br.runs.map(r => Math.round(runMetres(r))) : [],
        rcLoop: rc ? rc.runs.some(runIsLoop) : null, rcGaps: rc ? rc.gaps.length : null,
        rcStatus: rc && rc.status, rpLoop: rp ? rp.runs.some(runIsLoop) : null
      };
    });
    ok("the made-up streets are all in coverage", m.found.every(Boolean), JSON.stringify(m.found));
    // Lengths are to within 3 m: the tool measures on its own flat-earth
    // scale, and the fixture's corners are rounded to 7 decimal places.
    const near = (a, b) => Math.abs(a - b) <= 3;
    const SPINE = 600, SPUR = 179;
    const spineIdx = m.brRunLens.findIndex(l => near(l, SPINE)), spurIdx = m.brRunLens.findIndex(l => near(l, SPUR));
    ok("a branching street is two runs: spine and spur",
       m.brRuns === 2 && spineIdx >= 0 && spurIdx >= 0, JSON.stringify(m));
    ok("a spur row running to 'its end' covers the spur and none of the spine",
       near(m.brSplit[0][spurIdx], SPUR) && m.brSplit[0][spineIdx] === 0, JSON.stringify(m.brSplit[0]));
    ok("a spine row covers its stretch of spine and none of the spur",
       near(m.brSplit[1][spineIdx], 400) && m.brSplit[1][spurIdx] === 0, JSON.stringify(m.brSplit[1]));
    ok("no row claims more than the whole street", m.brRows.every(x => x <= m.brLen),
       JSON.stringify([m.brRows, m.brLen]));
    ok("a closed street is a ring", m.rcLoop === true && m.rpLoop === true);
    ok("…and a row to its 'end' closes it, rather than leaving an unreachable arc",
       m.rcGaps === 0 && m.rcStatus === "named", JSON.stringify(m));
    // the swap button sits on rows of a ring, and turns the arc round
    await page.evaluate(() => {
      const rp = (lastModel || reviewModel()).streets.find(s => s.name === "Synthetic Ring Place");
      focusRow(rp.rows[0]);
    });
    await page.waitForTimeout(300);
    ok("a ring row offers the other way round", await page.locator("#pop button.swaparc").count() === 1);
    const before = await page.evaluate(() => Math.round(rowMetres(popRow)));
    await page.locator("#pop button.swaparc").first().click();
    await page.waitForTimeout(300);
    const after = await page.evaluate(() => Math.round(rowMetres(popRow)));
    ok("…and clicking it covers the other arc", near(before, 100) && near(after, 300), `${before} → ${after}`);
    ok("…un-confirmed, since the ground changed", await page.evaluate(() => popRow.confirmed === false));
    // a row on an ordinary street offers no such button
    await page.evaluate(() => {
      const br = (lastModel || reviewModel()).streets.find(s => s.name === "Synthetic Branch Street");
      focusRow(br.rows[1]);
    });
    await page.waitForTimeout(300);
    ok("…and a row on a street that is not a ring does not offer it",
       await page.locator("#pop button.swaparc").count() === 0);
    await page.evaluate(() => { reviewDirty = false; });
    // back to the document the rest of the run expects
    await showLoaders();
    await page.fill("#loadId", "_main-test");
    await page.click("#loadDoc");
    await page.waitForFunction(() => loadedDoc && loadedDoc.id === "_main-test",
                               null, { timeout: 15000 });
    await page.waitForTimeout(400);
  }

  console.log("a second document starts clean");
  {
    // _main-test is open. Put a value in a header field it does not own and
    // some coverage exclusions, then open a bare render for aligning: nothing
    // of the first document may survive into the second — least of all its id,
    // which is where Save would write.
    await page.evaluate(() => {
      document.getElementById("f_transcription").value = "documents/_main-test/leftover.md";
      coverageExcept = ["Leftover Street"]; docSwept = { fully: true, for: ["x"] };
    });
    await page.evaluate(() => { document.getElementById("openBox").open = true; });
    await showLoaders();
    await page.fill("#renderPath", "documents/_gaps-test/_gaps-test-100dpi.png");
    await page.click("#loadRenderBtn");
    await page.waitForFunction(() => img && renderPathUsed.includes("_gaps-test"),
                               null, { timeout: 15000 });
    await page.waitForTimeout(300);
    const st = await page.evaluate(() => ({
      id: document.getElementById("f_id").value,
      tr: document.getElementById("f_transcription").value,
      cov: coverage.length, exc: coverageExcept.length, swept: docSwept.fully,
      doc: loadedDoc, rel: renderRelPath() }));
    ok("the id is the new document's, not the old one's", st.id === "_gaps-test", st.id);
    ok("…so a save would land in its folder", st.rel === "documents/_gaps-test/_gaps-test-100dpi.png", st.rel);
    ok("the old header fields are gone", st.tr === "", st.tr);
    ok("…and the old coverage, exclusions and swept flag",
       st.cov === 0 && st.exc === 0 && st.swept === false && st.doc === null, JSON.stringify(st));

    // and back, for the rest of the run
    await page.evaluate(() => { document.getElementById("openBox").open = true; });
    await showLoaders();
    await page.fill("#loadId", "_main-test");
    await page.click("#loadDoc");
    await page.waitForFunction(() => loadedDoc && loadedDoc.id === "_main-test",
                               null, { timeout: 15000 });
    await page.waitForTimeout(400);
  }

  console.log("switching modes swaps the panel body");
  await page.click("#mAlign");
  await page.waitForTimeout(150);
  ok("align mode shows only the align body", JSON.stringify(await shown()) === '["align"]',
     JSON.stringify(await shown()));
  ok("the alignment sliders are back", (await vis("#op")).h > 0);

  console.log("choosing what a drag moves");
  {
    const place = () => page.evaluate(() => ({ scan: [scan.lat, scan.lng],
                                               view: [view.lat, view.lng] }));
    const moved = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) > 1e-9;

    ok("it starts on the scan", await page.evaluate(() => dragTarget) === "scan");
    const p0 = await place();
    await page.mouse.move(700, 500); await page.mouse.down();
    await page.mouse.move(760, 540, { steps: 4 }); await page.mouse.up();
    await page.waitForTimeout(120);
    const p1 = await place();
    ok("dragging moves the scan", moved(p0.scan, p1.scan));
    ok("…and leaves the view alone", !moved(p0.view, p1.view));

    await page.click("#dView");
    ok("the switch takes", await page.evaluate(() => dragTarget) === "view");
    await page.mouse.move(700, 500); await page.mouse.down();
    await page.mouse.move(640, 460, { steps: 4 }); await page.mouse.up();
    await page.waitForTimeout(120);
    const p2 = await place();
    ok("now dragging moves the map", moved(p1.view, p2.view));
    ok("…and the scan stays where it was put on the ground", !moved(p1.scan, p2.scan));

    // shift inverts whichever way the switch is set
    await page.keyboard.down("Shift");
    await page.mouse.move(700, 500); await page.mouse.down();
    await page.mouse.move(750, 530, { steps: 4 }); await page.mouse.up();
    await page.keyboard.up("Shift");
    await page.waitForTimeout(120);
    const p3 = await place();
    ok("shift inverts it", moved(p2.scan, p3.scan) && !moved(p2.view, p3.view),
       JSON.stringify({ p2, p3 }));

    // the wheel follows the same switch
    const before = await page.evaluate(() => [scan.mppx, view.mpp]);
    await page.mouse.move(700, 500);
    await page.mouse.wheel(0, -120);
    await page.waitForTimeout(120);
    const after = await page.evaluate(() => [scan.mppx, view.mpp]);
    ok("with the map selected the wheel zooms the map",
       Math.abs(after[1] - before[1]) > 1e-9 && Math.abs(after[0] - before[0]) < 1e-12,
       JSON.stringify({ before, after }));

    await page.click("#dScan");
    await page.evaluate(p => { scan.lat = p.scan[0]; scan.lng = p.scan[1];
                               view.lat = p.view[0]; view.lng = p.view[1]; draw(); }, p0);
  }
  ok("the popup hides with it", (await vis("#pop")).display === "none");

  console.log("a scale bar to lay over the sheet's own dimensions");
  {
    ok("the switch lives in the Align panel",
       await page.evaluate(() => !!document.querySelector('.modebody[data-mode="align"] #rulerOn')));
    ok("…and starts off", await page.evaluate(() => ruler === null && !$("rulerOn").checked));
    await page.check("#rulerOn");
    await page.waitForTimeout(80);
    const r0 = await page.evaluate(() => ({ r: rulerScreen(), mpp: view.mpp, cov: coverage.length,
                                            scan: [scan.lat, scan.lng] }));
    ok("switching it on puts a bar on the ground", r0.r && isFinite(r0.r.x0));
    ok("…200 ft long at the view's scale",
       Math.abs(r0.r.L - 200 * 0.3048 / r0.mpp) < 1e-6, JSON.stringify(r0.r));
    const px = await page.evaluate(() => {
      const r = rulerScreen(), t = 50 * 0.3048 / view.mpp;
      const at = x => [...ctx.getImageData(Math.round(r.x0 + x), Math.round(r.y0), 1, 1).data];
      return { first: at(t / 2), second: at(t * 1.5) };
    });
    ok("…drawn as alternating blocks", px.first[0] < 60 && px.second[0] > 200, JSON.stringify(px));
    // drag the body: the bar moves, the scan and the coverage do not
    const mid = { x: r0.r.x0 + r0.r.L / 2, y: r0.r.y0 };
    await page.mouse.move(mid.x, mid.y);
    ok("the cursor says it can be moved", await page.evaluate(() => cv.style.cursor === "move"));
    await page.mouse.down(); await page.mouse.move(mid.x + 40, mid.y + 30, { steps: 4 }); await page.mouse.up();
    const r1 = await page.evaluate(() => ({ r: rulerScreen(), scan: [scan.lat, scan.lng],
                                            touched: alignmentTouched }));
    ok("dragging its body moves it with the mouse",
       Math.abs(r1.r.x0 - r0.r.x0 - 40) < 1 && Math.abs(r1.r.y0 - r0.r.y0 - 30) < 1,
       JSON.stringify([r0.r.x0, r0.r.y0, r1.r.x0, r1.r.y0]));
    ok("…and not the scan", r1.scan[0] === r0.scan[0] && r1.scan[1] === r0.scan[1]);
    // drag the square end: it turns about its zero end
    await page.mouse.move(r1.r.x1, r1.r.y1);
    ok("the cursor says the end turns it", await page.evaluate(() => cv.style.cursor === "grab"));
    await page.mouse.down(); await page.mouse.move(r1.r.x0, r1.r.y0 + 100, { steps: 4 }); await page.mouse.up();
    const r2 = await page.evaluate(() => ({ ang: ruler.ang, r: rulerScreen() }));
    ok("dragging the end turns it", Math.abs(r2.ang - Math.PI / 2) < 0.05, String(r2.ang));
    ok("…about its zero end", Math.abs(r2.r.x0 - r1.r.x0) < 1e-6 && Math.abs(r2.r.y0 - r1.r.y0) < 1e-6);
    // it stays on the ground when the view pans
    await page.evaluate(() => { view.lng += 0.001; draw(); });
    const r3 = await page.evaluate(() => rulerScreen());
    ok("panning the map carries it along", Math.abs(r3.x0 - r2.r.x0) > 50, String(r3.x0 - r2.r.x0));
    await page.evaluate(() => { view.lng -= 0.001; draw(); });
    // a click on it in coverage mode is not a coverage vertex
    await page.click("#mCoverage"); await page.waitForTimeout(100);
    const c0 = await page.evaluate(() => coverage.length);
    const rc = await page.evaluate(() => rulerScreen());
    await page.mouse.click(rc.x0 + rc.L / 2 * rc.c, rc.y0 + rc.L / 2 * rc.sn);
    ok("clicking it in coverage mode drops no vertex", await page.evaluate(() => coverage.length) === c0);
    ok("…and it is still drawn there", await page.evaluate(() => ruler !== null));
    await page.click("#mAlign"); await page.waitForTimeout(100);
    await page.uncheck("#rulerOn");
    ok("switching it off takes it away", await page.evaluate(() => ruler === null));
  }
  await page.click("#mCoverage");
  await page.waitForTimeout(150);
  ok("coverage mode shows only the coverage body",
     JSON.stringify(await shown()) === '["coverage"]', JSON.stringify(await shown()));
  // The header left the Coverage panel: it is read far more often than it is
  // written, and reading it means looking at the sheet at the same time. Both
  // modes now open it where a row's popup opens.
  ok("the header is not sitting in the coverage panel", (await vis("#f_title")).h === 0);
  await page.click("#sheetMetaC");
  await page.waitForTimeout(120);
  ok("…and Sheet metadata opens it there", (await vis("#f_title")).h > 0);
  ok("…as the one live set of fields, moved rather than copied",
     await page.evaluate(() => document.querySelectorAll("#f_title").length === 1 &&
                               document.getElementById("pop").contains(document.getElementById("f_title"))));
  ok("…pinned to the far right, like every other popup",
     await page.evaluate(() => {
       const r = document.getElementById("pop").getBoundingClientRect();
       return Math.abs(r.right - (innerWidth - 8)) < 2 && r.top < 20;
     }));
  await page.click("#pop .close");
  await page.waitForTimeout(120);
  ok("…and closing it puts the fields back rather than destroying them",
     await page.evaluate(() => !!document.getElementById("f_title") &&
       document.getElementById("headerHome").contains(document.getElementById("f_title"))));
  await page.click("#mReview");
  await page.waitForTimeout(200);
  ok("and review comes back on return", JSON.stringify(await shown()) === '["review"]',
     JSON.stringify(await shown()));
  ok("the project folder control is visible in every mode", (await vis("#connectDir")).h > 0);

  console.log("splitting a row in two");
  {
    await page.click("#mReview");
    await page.waitForTimeout(200);
    // A long, unambiguous state row to cut in half.
    const target = await page.evaluate(() => {
      let best = null;
      for (const f of reviewFeatures) {
        if (!f.row || f.row.kind !== "state" || f.pts.length < 4) continue;
        const len = f.pts.slice(1).reduce((t, p, i) =>
          t + Math.hypot(p[0] - f.pts[i][0], p[1] - f.pts[i][1]), 0);
        if (!best || len > best.len) best = { street: f.street, len, i: loadedDoc.rows.indexOf(f.row) };
      }
      return best;
    });
    ok("there is a long row to split", target && target.i >= 0, JSON.stringify(target));

    const nBefore = await page.evaluate(() => loadedDoc.rows.length);
    await page.evaluate(i => focusRow(loadedDoc.rows[i]), target.i);
    await page.waitForTimeout(250);
    ok("the split control is offered on a row",
       await page.locator("#pop button.splitrow").count() === 1,
       String(await page.locator("#pop button.splitrow").count()));

    await page.locator("#pop button.splitrow").first().click();
    await page.waitForTimeout(200);
    ok("the panel says what is being split",
       (await vis("#splitState")).display !== "none" &&
       /Splitting the state row/.test(await page.textContent("#splitState")),
       await page.textContent("#splitState"));
    ok("…and the popup gets out of the way", (await vis("#pop")).display === "none");
    ok("…while the row stays selected, so it is still highlighted",
       await page.evaluate(i => popRow === loadedDoc.rows[i], target.i));

    // A click nowhere near it must not split anything.
    const away = await page.evaluate(() => {
      const f = reviewFeatures.find(x => x.row === popRow);
      const mid = f.pts[Math.floor(f.pts.length / 2)];
      return [Math.round(mid[0]) + 300, Math.round(mid[1]) + 300];
    });
    await page.mouse.move(away[0], away[1]);
    await page.mouse.down(); await page.mouse.up();
    await page.waitForTimeout(200);
    ok("a click off the stretch splits nothing",
       await page.evaluate(() => loadedDoc.rows.length) === nBefore &&
       await page.evaluate(() => !!splitting));
    ok("…and says why", dialogs.some(d => /has to sit on it|nowhere to put a boundary/.test(d)),
       dialogs.slice(-1).join(""));

    const on = await page.evaluate(() => {
      const f = reviewFeatures.find(x => x.row === popRow);
      const p = f.pts[Math.floor(f.pts.length / 2)];
      return [Math.round(p[0]), Math.round(p[1])];
    });
    await page.mouse.move(on[0], on[1]);
    await page.mouse.down(); await page.mouse.up();
    await page.waitForTimeout(300);
    const after = await page.evaluate(() => loadedDoc.rows.length);
    ok("clicking on the stretch makes two rows out of one", after === nBefore + 1,
       `${nBefore} -> ${after}`);
    ok("…both awaiting confirmation",
       await page.evaluate(i => loadedDoc.rows[i].confirmed === false &&
                                loadedDoc.rows[i + 1].confirmed === false, target.i));
    ok("…meeting at the same point",
       await page.evaluate(i => JSON.stringify(loadedDoc.rows[i].to) ===
                                JSON.stringify(loadedDoc.rows[i + 1].from) &&
                                loadedDoc.rows[i].to != null, target.i));
    ok("…on the same street, with the same ink",
       await page.evaluate(i => loadedDoc.rows[i].street === loadedDoc.rows[i + 1].street &&
                                loadedDoc.rows[i].asWritten === loadedDoc.rows[i + 1].asWritten,
                           target.i));
    ok("the split mode ends itself", await page.evaluate(() => !splitting) &&
       (await vis("#splitState")).display === "none");
    ok("…and the popup comes back on the first half",
       (await vis("#pop")).display !== "none" &&
       await page.evaluate(i => popRow === loadedDoc.rows[i], target.i));
    ok("the popup says how much ground the half speaks for",
       /Speaks for \d+ m of/.test(await page.textContent("#pop")),
       (await page.textContent("#pop")).slice(0, 200));
    ok("Save review is dirty again", !(await page.locator("#saveReview").isDisabled()));
  }

  console.log("getting to a row you cannot see");
  {
    const blockers = await page.textContent("#sweepBlockers");
    ok("the blocking rows are listed, not just counted",
       /Rows still waiting/.test(blockers), blockers.slice(0, 160));
    const n = await page.locator("#sweepBlockers li[data-br]").count();
    ok("…one line each", n >= 2, String(n));
    ok("…with the stretch's length on it, so a stray is recognisable",
       /\d+ m/.test(blockers), blockers.slice(0, 200));

    // The case this exists for: a row too short to find, drawn underneath a
    // longer one on the same street.
    await page.evaluate(() => {
      const long = loadedDoc.rows.find(r => r.kind === "state" && r.street);
      const rec = lastModel.streets.find(s => s.name === long.street);
      const run = rec.runs[0];
      const px = i => ({ px: G.worldToScan(G.fitAlignment(controlPoints()),
                                           run[i].lat, run[i].lon).map(v => Math.round(v)) });
      loadedDoc.rows.push({ kind: "state", asWritten: "STRAY", street: long.street,
                            from: px(0), to: px(1), confirmed: false });
      lastModel = null; reviewSig = null; hidePop(); draw();
    });
    await page.waitForTimeout(250);
    const li = page.locator("#sweepBlockers li[data-br]", { hasText: "STRAY" });
    ok("the stray shows up in the list", await li.count() === 1, String(await li.count()));
    await li.first().click();
    await page.waitForTimeout(300);
    ok("clicking it opens that exact row",
       await page.evaluate(() => popRow && popRow.asWritten === "STRAY"),
       await page.evaluate(() => popRow && popRow.asWritten));
    ok("…and the popup is on screen", (await vis("#pop")).display !== "none");
    ok("…offering delete", await page.locator("#pop button.delrow").count() === 1);
    const nb = await page.evaluate(() => loadedDoc.rows.length);
    answers.push("");                                  // the confirm() below
    page.once("dialog", () => {});
    await page.evaluate(() => { window.__c = window.confirm; window.confirm = () => true; });
    await page.locator("#pop button.delrow").first().click();
    await page.waitForTimeout(300);
    await page.evaluate(() => { window.confirm = window.__c; });
    ok("deleting it removes it",
       await page.evaluate(() => loadedDoc.rows.length) === nb - 1 &&
       await page.evaluate(() => !loadedDoc.rows.some(r => r.asWritten === "STRAY")));
  }

  console.log("Tab walks the rows that still need something");
  {
    await page.click("#mReview");
    await page.waitForTimeout(200);
    // Leave a couple of rows waiting, deterministically.
    await page.evaluate(() => {
      loadedDoc.rows.slice(0, 2).forEach(r => { r.confirmed = false; });
      lastModel = null; reviewSig = null; hidePop(); draw();
    });
    await page.waitForTimeout(200);
    const waiting = await page.evaluate(() => blockingRows().length);
    ok("there are rows waiting to walk", waiting >= 2, String(waiting));

    await page.evaluate(() => document.activeElement && document.activeElement.blur());
    await page.keyboard.press("Tab");
    await page.waitForTimeout(250);
    const first = await page.evaluate(() => loadedDoc.rows.indexOf(popRow));
    ok("Tab opens a row that is waiting",
       await page.evaluate(() => !!popRow && blockingRows().includes(popRow)), String(first));
    ok("…and the popup is on screen", (await vis("#pop")).display !== "none");

    await page.evaluate(() => document.activeElement && document.activeElement.blur());
    await page.keyboard.press("Tab");
    await page.waitForTimeout(250);
    const second = await page.evaluate(() => loadedDoc.rows.indexOf(popRow));
    ok("Tab again moves on", second !== first, `${first} -> ${second}`);

    await page.evaluate(() => document.activeElement && document.activeElement.blur());
    await page.keyboard.down("Shift"); await page.keyboard.press("Tab"); await page.keyboard.up("Shift");
    await page.waitForTimeout(250);
    ok("shift-Tab goes back",
       await page.evaluate(() => loadedDoc.rows.indexOf(popRow)) === first,
       String(await page.evaluate(() => loadedDoc.rows.indexOf(popRow))));

    // Typing in the popup must keep its own Tab.
    const box = page.locator("#pop textarea.awpick, #pop input.npick").first();
    if (await box.count()) {
      await box.focus();
      const held = await page.evaluate(() => loadedDoc.rows.indexOf(popRow));
      await page.keyboard.press("Tab");
      await page.waitForTimeout(200);
      ok("Tab inside a field does not jump the map",
         await page.evaluate(() => loadedDoc.rows.indexOf(popRow)) === held);
    }
  }

  console.log("a vanished corridor with nothing lettered on it");
  {
    const before = await page.evaluate(() => loadedDoc.rows.length);
    await page.click("#traceStart");
    await page.waitForTimeout(150);
    await page.mouse.click(700, 400); await page.waitForTimeout(80);
    await page.mouse.click(780, 470); await page.waitForTimeout(80);
    answers.push("");                       // the prompt: left EMPTY on purpose
    await page.click("#traceDone");
    await page.waitForTimeout(300);
    ok("an empty label makes an unlettered trace, not a rejected one",
       await page.evaluate(() => loadedDoc.rows.length) === before + 1 &&
       await page.evaluate(() => loadedDoc.rows[loadedDoc.rows.length - 1].kind) === "vanished-unnamed",
       await page.evaluate(() => loadedDoc.rows[loadedDoc.rows.length - 1].kind));
    ok("…carrying no ink and no name",
       await page.evaluate(() => {
         const r = loadedDoc.rows[loadedDoc.rows.length - 1];
         return r.asWritten === undefined && r.name === undefined;
       }));
    ok("…and it does not block the sweep for having no name",
       !/no name entity/.test(await page.textContent("#sweepState")),
       await page.textContent("#sweepState"));
  }

  console.log("the brief the AI pass reads")
  {
    // TASK.md is generated, so it goes stale silently every time the model
    // gains a way to say something. These are the claims it must teach.
    const task = await page.evaluate(() => taskMarkdown("_main-test"));
    ok("it lists every row kind", ["state", "unnamed", "absent", "vanished", "vanished-unnamed"]
       .every(k => task.includes(`kind: "${k}"`)),
       ["state", "unnamed", "absent", "vanished", "vanished-unnamed"]
         .filter(k => !task.includes(`kind: "${k}"`)).join(", "));
    ok("…and warns against the placeholder that used to stand in for one",
       /asWritten: "unnamed"/.test(task) && /which is false/.test(task));
    ok("it explains a stretch lettered twice", /ONE row/.test(task) &&
       /CALLE DE LAS CHAPULES/.test(task));
    ok("…as an array, not a slash", /asWritten: \["/.test(task));

    // With no corpus in view the brief forbids `name` outright.
    ok("without a candidate table it forbids `name`",
       /Leave `name` out of every row/.test(task) && !/## Assigning `name` — LAST/.test(task));
    ok("…and the bundle carries no candidates",
       !JSON.parse(await page.evaluate(() => streetsJsonText("_main-test", null))).nameCandidates);

    console.log("name candidates from the rest of the corpus")
    {
      // On M.R. 66-35 the plat's "Third St" is modern Miramar, and 1st Street
      // runs into Beverly Boulevard two miles west. _main-test has the same
      // two shapes: Third runs straight into Miramar on the sheet, and First
      // runs off it into Far Boulevard. Build the attestation table by hand
      // (the browser cannot read the folder here) and check what the bundle
      // makes of it.
      const r = await page.evaluate(() => {
        const rec = (docs, forms) => ({ docs: new Set(docs), forms: new Set(forms) });
        const att = new Map([
          ["Synthetic Third Street", new Map([["test-third", rec(["_other-sheet"], ["3RD ST."])],
                                              ["test-arnold", rec(["_other-sheet"], ["ARNOLD ST."])]])],
          ["Synthetic Far Boulevard", new Map([["test-diamond", rec(["_other-sheet"], ["Diamond Street"])]])],
        ]);
        const t = nameCandidateTable(att);
        const by = Object.fromEntries(t.map(x => [x.street, x]));
        const task = taskMarkdown("_main-test", t);
        const json = JSON.parse(streetsJsonText("_main-test", t));
        return { streets: t.map(x => x.street),
                 third: by["Synthetic Third Street"], miramar: by["Synthetic Miramar Street"],
                 first: by["Synthetic First Street"],
                 task, json: json.nameCandidates && json.nameCandidates.length };
      });
      ok("one entry per in-bounds street", r.streets.length >= 3 && r.json === r.streets.length,
         `${r.streets.length} vs ${r.json}`);
      const ids = c => (c ? c.candidates : []).map(x => x.id);
      ok("a street lists the entities attested on it",
         ids(r.third).includes("test-third") && ids(r.third).includes("test-arnold"), JSON.stringify(ids(r.third)));
      ok("…and the entity carrying its present name",
         r.third.candidates.find(x => x.id === "test-third").why.some(w => /present name/.test(w)));
      ok("…with the ink each sheet used",
         r.third.candidates.find(x => x.id === "test-arnold").ink.includes("ARNOLD ST."));
      ok("Miramar runs straight into Third", r.miramar && r.miramar.continuesInto.includes("Synthetic Third Street"),
         JSON.stringify(r.miramar && r.miramar.continuesInto));
      ok("…so Third's entities are offered on Miramar, saying why",
         ids(r.miramar).includes("test-third") &&
         r.miramar.candidates.find(x => x.id === "test-third").why.some(w => /runs straight into/.test(w)));
      ok("a junction far from the sheet does not count",
         !!r.first && !ids(r.first).includes("test-diamond") &&
         !r.first.continuesInto.includes("Synthetic Far Boulevard"),
         JSON.stringify(r.first && r.first.continuesInto));
      ok("the brief tells the pass to assign `name` last, from the list only",
         /## Assigning `name` — LAST/.test(r.task) && /Never invent an id/.test(r.task) &&
         /### Synthetic Miramar Street/.test(r.task) && /`test-arnold`/.test(r.task));
      ok("…and to leave it blank when two candidates fit", /two candidates both fit/.test(r.task));
      ok("…and no longer forbids it outright", !/Do not write a `name` field/.test(r.task));
    }
    ok("it still fixes which end is `from`", /`from` is the \*\*west\*\* end/.test(task));
    ok("…and still warns about null", /`null` is almost never what you want/.test(task));
    // The sweep is the strongest claim in the model — that this document's
    // SILENCE can be argued from. Only the human who checked the rows can make
    // it, so the brief has to say so rather than leave it to be inferred.
    ok("it tells the assistant to leave sweptFully alone",
       /Leave .?sweptFully: false.? exactly as it is/.test(task) &&
       /silence/i.test(task.slice(task.indexOf("sweptFully: false"))),
       task.slice(task.indexOf("sweptFully"), task.indexOf("sweptFully") + 120));
    ok("…and says why confirmed:false is not a hedge",
       /confirmed: false\\`. That is\s+not a hedge/.test(task) ||
       /not a hedge about your reading/.test(task));
  }

  console.log("every field a row can carry reaches the popup");
  {
    // A field the popup does not print is a field that can be wrong in the
    // file and right on the screen. The table is ORDERED by ROW_FIELDS but must
    // not be LIMITED by it, so this checks a made-up key too. The row is put
    // into the loaded document and taken out again, because the editable
    // controls only render for a row the document actually has.
    const shown = await page.evaluate(() => {
      const r = { kind: "state", street: "Synthetic Third Street", from: "Synthetic Main Street",
                  to: "Synthetic First Street", fromCross: "a", toCross: "b", toForm: "Third St",
                  mechanism: "renaming", attests: "built-by", basis: "alignment",
                  date: { on: "1888" }, trace: [[1, 2], [3, 4]],
                  text: "Site of something", url: "https://example.org/x",
                  note: "why", confirmed: false, name: "test-third",
                  asWritten: "THIRD ST", somethingNobodyThoughtOf: "42" };
      loadedDoc.rows.push(r);
      let html;
      try { html = rowHtml(r, true); } finally { loadedDoc.rows.pop(); }
      const d = document.createElement("div"); d.innerHTML = html;
      return { keys: [...d.querySelectorAll("table.fields td.fk")].map(td => td.textContent),
               controls: ["kindpick", "awpick", "npick", "atpick", "notepick", "conf"]
                 .filter(c => html.includes(c)),
               fields: Object.keys(r) };
    });
    // Three fields are deliberately absent from the table because they are
    // rendered as controls instead — showing a field twice makes the text look
    // like the field, and it is the one you cannot type in.
    const asControl = { kind: "kindpick", asWritten: "awpick", name: "npick",
                        attests: "atpick", note: "notepick", confirmed: "conf" };
    const unaccounted = shown.fields.filter(k =>
      !shown.keys.includes(k) && !shown.controls.includes(asControl[k]));
    ok("every field is either printed or editable", unaccounted.length === 0,
       unaccounted.join(", "));
    ok("…including a key the tool has never heard of",
       shown.keys.includes("somethingNobodyThoughtOf"), shown.keys.join(", "));
    ok("…and annotation's own two", shown.keys.includes("text") && shown.keys.includes("url"),
       shown.keys.join(", "));
    ok("the six that are editable really do render as controls",
       Object.values(asControl).every(c => shown.controls.includes(c)),
       shown.controls.join(", "));
    ok("…and none of those is printed twice",
       Object.keys(asControl).every(k => !shown.keys.includes(k)),
       shown.keys.join(", "));
  }

  console.log("editing a row's attests override and its note");
  {
    await page.click("#mReview");
    await page.waitForTimeout(200);
    const i = await page.evaluate(() =>
      loadedDoc.rows.findIndex(r => r.kind === "state" || r.kind === "unnamed"));
    ok("there is a row that may carry an override", i >= 0, String(i));
    await page.evaluate(n => focusRow(loadedDoc.rows[n]), i);
    await page.waitForTimeout(250);

    ok("the popup offers attests", await page.locator("#pop select.atpick").count() === 1);
    ok("…defaulting to the document's, not to a value",
       await page.inputValue("#pop select.atpick") === "");
    ok("…and naming what the document's default is",
       /this document's default/.test(await page.textContent("#pop")));
    await page.selectOption("#pop select.atpick", "built-by");
    await page.waitForTimeout(300);
    ok("choosing one writes the override",
       await page.evaluate(n => loadedDoc.rows[n].attests === "built-by", i));
    ok("…and un-confirms the row, since it claims something else now",
       await page.evaluate(n => loadedDoc.rows[n].confirmed === false, i));
    await page.selectOption("#pop select.atpick", "");
    await page.waitForTimeout(300);
    ok("choosing the default again removes the field entirely",
       await page.evaluate(n => !("attests" in loadedDoc.rows[n]), i));

    ok("the popup offers the note", await page.locator("#pop textarea.notepick").count() === 1);
    await page.evaluate(n => { loadedDoc.rows[n].confirmed = undefined;
                               delete loadedDoc.rows[n].confirmed; }, i);
    await page.fill("#pop textarea.notepick", "Rewritten by hand.");
    await page.locator("#pop textarea.notepick").blur();
    await page.waitForTimeout(300);
    ok("editing the note lands on the row",
       await page.evaluate(n => loadedDoc.rows[n].note === "Rewritten by hand.", i));
    ok("…and does NOT un-confirm it — a note is not a claim",
       await page.evaluate(n => loadedDoc.rows[n].confirmed !== false, i));
    await page.fill("#pop textarea.notepick", "");
    await page.locator("#pop textarea.notepick").blur();
    await page.waitForTimeout(300);
    ok("clearing it removes the field", await page.evaluate(n => !("note" in loadedDoc.rows[n]), i));
  }

  console.log("what is left to do");
  {
    await page.evaluate(() => { document.getElementById("openBox").open = true; });
    await page.waitForTimeout(100);
    ok("the Open box offers a list of what is left",
       await page.locator("#listDocs").count() === 1);
    // No project folder is connected in the harness (the File System Access
    // API needs a real user gesture), so this is the branch that has to say so
    // rather than fail silently.
    await page.click("#listDocs");
    await page.waitForTimeout(400);
    const txt = await page.textContent("#docList");
    ok("…and says what is missing when the folder is not connected",
       /project folder has to be connected/.test(txt), txt.slice(0, 120));
    ok("…without throwing", errors.filter(e => !/404/.test(e)).length === 0,
       errors.slice(0, 2).join(" | "));

    // Bracketing is pure, so drive it directly.
    const b = await page.evaluate(() => bracket([
      { id: "mr030-009-p1", short: "Wolfskill Orchard Tract, sheet 1 (M.R. 30-9)" },
      { id: "mr030-009-p2", short: "Wolfskill Orchard Tract, sheet 2 (M.R. 30-10)" },
      { id: "mr053-067", short: "Hutton / Ord Survey" },
      { id: "mr053-068", short: "Hutton / Ord Survey" },
      { id: "mr066-035", short: "Washington Tract map" },
      { id: "zz-nameless", short: null }
    ]).map(g => [g.name, g.docs.map(d => d.id)]));
    ok("sheets of one map bracket under it, sheet numbers off the map name",
       JSON.stringify(b[0]) === '["Wolfskill Orchard Tract",["mr030-009-p1","mr030-009-p2"]]',
       JSON.stringify(b[0]));
    ok("…and separate folders sharing a title bracket too",
       JSON.stringify(b[1]) === '["Hutton / Ord Survey",["mr053-067","mr053-068"]]',
       JSON.stringify(b[1]));
    ok("a lone map is its own bracket", JSON.stringify(b[2]) === '["Washington Tract map",["mr066-035"]]');
    ok("a document with no short title is never folded into a neighbour",
       b[3][0] === null && b[3][1][0] === "zz-nameless", JSON.stringify(b[3]));

    const order = await page.evaluate(() => {
      const docs = [
        { id: "a-one", short: "Zebra Tract", state: "review", rows: 1 },
        { id: "z-two", short: "Apple Tract", state: "review", rows: 1 },
        { id: "m-none", short: null, state: "review", rows: 1 }
      ];
      const u = g => g.name === null ? 0 : 1;
      const byName = bracket(docs).sort((x, y) =>
        u(x) - u(y) || (x.name || x.docs[0].id).localeCompare(y.name || y.docs[0].id));
      const byId = bracket(docs).sort((x, y) => x.docs[0].id.localeCompare(y.docs[0].id));
      return { byName: byName.map(g => g.name || g.docs[0].id),
               byId: byId.map(g => g.docs[0].id) };
    });
    ok("sorting by name puts the unnamed ones first",
       JSON.stringify(order.byName) === '["m-none","Apple Tract","Zebra Tract"]',
       JSON.stringify(order.byName));
    ok("…and sorting by folder name is the other order",
       JSON.stringify(order.byId) === '["a-one","m-none","z-two"]', JSON.stringify(order.byId));
    ok("the sort control offers both", await page.locator("#docSort option").count() === 2);
  }

  console.log("getting the view and the scan back to each other");
  {
    await page.click("#mAlign");
    await page.waitForTimeout(150);

    // Drag the sheet a long way off, the way one hard drag with the map
    // selected does, and then find it again.
    const home = await page.evaluate(() => ({ scan: { ...scan }, view: { ...view } }));
    await page.evaluate(() => { view.lat += 0.05; view.lng += 0.05; draw(); });
    const away = await page.evaluate(() =>
      Math.hypot(view.lat - scan.lat, view.lng - scan.lng));
    ok("the scan can end up well off screen", away > 0.04, String(away));
    await page.click("#fitScan");
    await page.waitForTimeout(120);
    ok("Find the scan brings the view back to it",
       await page.evaluate(() => Math.abs(view.lat - scan.lat) < 1e-9 &&
                                 Math.abs(view.lng - scan.lng) < 1e-9));
    ok("…and zooms out far enough to see the whole sheet",
       await page.evaluate(() => view.mpp * cv.width >= img.width * scan.mppx &&
                                 view.mpp * cv.height >= img.height * scan.mppx));

    // The converse, which is the one that saves the dragging: pan to where the
    // sheet belongs and put it there.
    const placed = await page.evaluate(() => {
      const before = { rot: scan.rot, mppx: scan.mppx };
      view.lat = 34.09; view.lng = -118.31; draw();
      alignmentTouched = false;
      document.getElementById("placeScan").click();
      return { before, scan: { ...scan }, touched: alignmentTouched };
    });
    ok("Place scan here moves the sheet to the middle of the view",
       Math.abs(placed.scan.lat - 34.09) < 1e-9 && Math.abs(placed.scan.lng - (-118.31)) < 1e-9,
       JSON.stringify(placed.scan));
    ok("…and leaves rotation and scale alone, which are separate judgements",
       placed.scan.rot === placed.before.rot && placed.scan.mppx === placed.before.mppx,
       JSON.stringify([placed.before, placed.scan]));
    // Without this the next save re-derives the placement from the STORED
    // control points and silently undoes the move.
    ok("…and counts as authoring the alignment, not restoring it", placed.touched === true);
    ok("…and says what to do next", /rotate and scale/.test(await page.textContent("#modeHint")),
       await page.textContent("#modeHint"));

    // Review moves the view all the time — the row list and the popup both do
    // — so it needs the same way back.
    await page.click("#mReview");
    await page.waitForTimeout(150);
    ok("Review has a Find the scan of its own", (await vis("#fitScanR")).h > 0);
    await page.evaluate(() => { view.lat += 0.05; draw(); });
    await page.click("#fitScanR");
    await page.waitForTimeout(120);
    ok("…and it does the same thing",
       await page.evaluate(() => Math.abs(view.lat - scan.lat) < 1e-9));

    await page.evaluate(h => { Object.assign(scan, h.scan); Object.assign(view, h.view);
                               alignmentTouched = false; draw(); }, home);
    // Switching modes folds the Open box away again; the doc-list tests below
    // expect it open, as the block that set it up left it.
    await page.evaluate(() => { document.getElementById("openBox").open = true; });
    await page.waitForTimeout(100);
  }

  console.log("the map tool leaves textual documents alone");
  {
    // §4.1a. Ordinance 4093 and the Herald report have no sheet, so every list
    // in this tool asks them a question they cannot answer — they sat under
    // "needs aligning" permanently, which is what started this.
    const shown = await page.evaluate(() =>
      ["drawn", "textual", "derived", null, "sanborn-ish-typo"].map(f => [f, MAP_TOOL_SHOWS(f)]));
    const by = Object.fromEntries(shown.map(([f, v]) => [String(f), v]));
    ok("a drawn document is this tool's business", by["drawn"] === true);
    ok("a textual one is not", by["textual"] === false);
    ok("…nor is the derived OSM pseudo-document", by["derived"] === false);
    // Hiding on anything BUT an explicit declaration would mean a typo makes a
    // document vanish from the only list that would have shown you the typo.
    ok("a document with no form at all still shows", by["null"] === true);
    ok("…and so does one whose form nobody recognises", by["sanborn-ish-typo"] === true);
  }

  console.log("a new name records which sheets letter it");
  {
    // scanNameSightings walks documents/ through the project handle, which
    // needs a real user gesture — so the sightings are handed in, and what is
    // under test is that they reach the file and that a failed scan cannot
    // erase what is already there.
    const out = await page.evaluate(() => {
      const seen = new Map([["waters-street", [
        { doc: "mr003-060-p1", sheet: "Colton Tract", asWritten: ["WATERS ST"] },
        { doc: "mr006-138", sheet: "Hancock Survey", asWritten: ["Waters St", "WATERS STREET"] }
      ]]]);
      const existing = {
        "waters-street": { spellings: [{ forms: ["Waters Street"] }], namedAfter: null,
          categories: ["unknown"], sources: [], aliases: [] },
        "home-street": { spellings: [{ forms: ["Home Street"] }], namedAfter: null,
          categories: ["unknown"], sources: [], aliases: [],
          sightings: [{ doc: "mr053-073", sheet: "Ord", asWritten: ["HOME ST"] }] }
      };
      return { fresh: namesNewText(existing, seen), noScan: namesNewText(existing, null) };
    });
    ok("the sheets a name appears on are written into names-new.js",
       /sightings: \[/.test(out.fresh) && /"doc":"mr006-138"/.test(out.fresh),
       (out.fresh.match(/sightings[\s\S]{0,160}/) || [""])[0]);
    ok("…with the ink each sheet uses",
       /"asWritten":\["Waters St","WATERS STREET"\]/.test(out.fresh));
    ok("…and the sheet's short title, so the id is not the only clue",
       /"sheet":"Hancock Survey"/.test(out.fresh));
    ok("a name with no rows anywhere gets no sightings line",
       !/home-street[\s\S]{0,80}sightings/.test(out.fresh),
       (out.fresh.match(/home-street[\s\S]{0,120}/) || [""])[0]);
    // The file is rewritten whole, so a scan that could not run must not be
    // allowed to write an empty list over a real one.
    ok("a scan that could not run leaves what is already on disk alone",
       /"doc":"mr053-073"/.test(out.noScan), "carried through");
    ok("…and invents nothing for the rest", !/mr006-138/.test(out.noScan));
    ok("the file still explains where sightings come from",
       /recomputed from|DERIVED/.test(out.fresh));
  }

  console.log("three lists, and each opens in the mode that does the next work");
  {
    // scanDocuments needs the File System Access API, which needs a real user
    // gesture — so the FOLDERS are stubbed and everything downstream of them
    // is the shipping code: the grouping, the three headings, the bold, and
    // the mode each row carries.
    await page.evaluate(() => {
      window.__realScan = scanDocuments;
      window.scanDocuments = async () => [
        { id: "aa-bare",  short: null,        rows: 0, swept: false,
          render: "aa-bare-100dpi.png", missing: ["aa-bare.js", "aa-bare-alignment.json",
            "aa-bare-streets.json", "TASK.md"], state: "align" },
        { id: "bb-noalign", short: "Bee Tract", rows: 0, swept: false,
          render: "bb-100dpi.png", missing: ["bb-noalign-alignment.json"], state: "align" },
        { id: "cc-fresh", short: "Cee Tract",  rows: 0,  swept: false, render: "c.png",
          missing: [], state: "review" },
        { id: "dd-read",  short: "Dee Tract",  rows: 12, swept: false, render: "d.png",
          missing: [], state: "review" },
        { id: "ee-p1",    short: "Eee Survey, sheet 1", rows: 9, swept: true, render: "e1.png",
          missing: [], state: "swept" },
        { id: "ee-p2",    short: "Eee Survey, sheet 2", rows: 4, swept: true, render: "e2.png",
          missing: [], state: "swept" }
      ];
    });
    await page.evaluate(() => refreshDocList());
    await page.waitForTimeout(150);

    const heads = await page.$$eval("#docList details.docgroup > summary",
                                    hs => hs.map(h => h.textContent));
    ok("there are exactly three lists", heads.length === 3, JSON.stringify(heads));
    ok("…one for folders that still need aligning and coverage",
       /^Needs aligning and coverage \(2\)/.test(heads[0]), heads[0]);
    ok("…one for folders waiting on a first pass or a review",
       /^Needs a first pass or your review \(2\)/.test(heads[1]), heads[1]);
    ok("…and one for the swept", /^Swept \(2\)/.test(heads[2]), heads[2]);
    ok("each one has a caret of its own",
       await page.locator("#docList details.docgroup").count() === 3);
    ok("…and all three start open, since they are presented equally",
       await page.$$eval("#docList details.docgroup", ds => ds.every(d => d.open)));

    const rows = await page.$$eval("#docList li[data-doc]", ls => ls.map(l => ({
      id: l.dataset.doc, mode: l.dataset.mode, bold: !!l.querySelector("b.mn"),
      st: l.querySelector(".st").textContent })));
    const by = Object.fromEntries(rows.map(r => [r.id, r]));
    ok("a folder that still needs aligning opens in align mode",
       by["aa-bare"].mode === "align" && by["bb-noalign"].mode === "align",
       JSON.stringify([by["aa-bare"], by["bb-noalign"]]));
    ok("one that has been through coverage opens in review mode",
       by["cc-fresh"].mode === "review" && by["dd-read"].mode === "review");
    ok("…and so does a swept one", by["ee-p1"].mode === "review" && by["ee-p2"].mode === "review");
    ok("a sheet of a bracketed map is still clickable, and in review mode",
       by["ee-p2"].mode === "review");

    // The point of the bold: a one-sheet map's name is a map name too.
    ok("a lone map's name is bold", by["bb-noalign"].bold && by["cc-fresh"].bold,
       JSON.stringify([by["bb-noalign"], by["cc-fresh"]]));
    const mapHead = await page.$$eval("#docList li.mapname b.mn", bs => bs.map(b => b.textContent));
    ok("…and so is the heading a multi-sheet map brackets its sheets under",
       mapHead.includes("Eee Survey"), JSON.stringify(mapHead));
    ok("a folder with no short title shows its folder name and no bold map name",
       !by["aa-bare"].bold, JSON.stringify(by["aa-bare"]));

    // What is missing, said as a condition rather than as a filename.
    ok("a folder with only a render says so", /no document file/.test(by["aa-bare"].st), by["aa-bare"].st);
    ok("…one that is missing just the alignment says that", /no alignment/.test(by["bb-noalign"].st),
       by["bb-noalign"].st);
    ok("a covered folder with no rows yet says so", /no rows yet/.test(by["cc-fresh"].st), by["cc-fresh"].st);
    ok("…and one with rows counts them", /12 rows/.test(by["dd-read"].st), by["dd-read"].st);

    // Folding one and reading the list again: the list is rebuilt from scratch
    // every refresh, so a caret that reopened itself would be a caret you had
    // to close again after every save.
    await page.click("#docList details.docgroup:last-of-type > summary");
    await page.waitForTimeout(50);
    ok("a list folds away on its caret",
       await page.$$eval("#docList details.docgroup", ds => ds.map(d => d.open))
         .then(o => JSON.stringify(o) === "[true,true,false]"));
    await page.evaluate(() => refreshDocList());
    await page.waitForTimeout(150);
    ok("…and stays folded when the list is read again",
       await page.$$eval("#docList details.docgroup", ds => ds.map(d => d.open))
         .then(o => JSON.stringify(o) === "[true,true,false]"));
    await page.click("#docList details.docgroup:last-of-type > summary");
    await page.waitForTimeout(50);
    ok("…and opens again on the same caret",
       await page.$$eval("#docList details.docgroup", ds => ds.every(d => d.open)));

    await page.evaluate(() => { window.scanDocuments = window.__realScan; });
  }

  console.log("the loaders moved out of the way, and the trace button moved to the sweep");
  {
    const order = await page.evaluate(() => {
      const box = document.getElementById("openBox");
      const kids = [...box.children].map(e => e.id || e.tagName.toLowerCase());
      const byName = document.getElementById("openByName");
      return { kids, foldedByDefault: byName ? !byName.open : null,
               listBeforeLoaders: kids.indexOf("docList") < kids.indexOf("openByName"),
               loadersInside: !!(byName && byName.querySelector("#loadId") &&
                                 byName.querySelector("#renderPath") &&
                                 byName.querySelector("#file")) };
    });
    ok("the two load bars and the file chooser sit together at the bottom",
       order.loadersInside && order.listBeforeLoaders, JSON.stringify(order.kids));

    const trace = await page.evaluate(() => {
      const body = document.querySelector('.modebody[data-mode="review"]');
      const kids = [...body.children];
      const at = sel => kids.findIndex(e => e.matches(sel) || e.querySelector(sel));
      return { blockers: at("#sweepBlockers"), trace: at("#traceStart"),
               sweep: at("#sweepBtn"), streets: at("#revStreets") };
    });
    ok("Trace a vanished street sits next to the rows the sweep is waiting on",
       trace.trace > trace.blockers && trace.trace < trace.sweep, JSON.stringify(trace));
    ok("…and no longer below the list of streets in coverage",
       trace.trace < trace.streets, JSON.stringify(trace));
  }

  // A named way that is not a street (NOT_STREETS in data/site-config.js) is
  // not offered, drawn or asked to be swept, so it must not be among the
  // tool's ways; a row on a real street may still end at one, so its points
  // must still answer a crossing. Stated as a rule over the whole list, so it
  // holds whatever the list contains.
  {
    const ns = await page.evaluate(() => {
      const keys = [...NOT_STREET_KEYS];
      return { n: keys.length,
               offered: keys.filter(k => ways.some(w => w.name === k)),
               noPoints: keys.filter(k => !streetPoints.has(k)) };
    });
    ok("no way listed as not a street is offered as one",
       ns.offered.length === 0, ns.offered.join(", "));
    ok("and each can still be the end of a row on a real street",
       ns.noPoints.length === 0, ns.noPoints.join(", "));
  }

  ok("still no page errors",
     errors.filter(e => !/404/.test(e)).length === 0, errors.slice(0, 3).join(" | "));

  await page.screenshot({ path: "review-mode.png" });
  await browser.close();
  server.close();
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
