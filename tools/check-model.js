// tools/check-model.js — validates the AUTHORED layers (data/names.js + documents/)
// against MODEL-SPEC.md §9. Run: node tools/check-model.js
// (The generated output is separately validated by the existing
// tools/check-data.js, which reads the same consumable shape as before.)

const PROJECT = require("path").join(__dirname, ".."); // the project root: this script lives one folder down
const fs = require("fs");
const path = require("path");
const { NAME_ENTITIES } = require("../data/names.js");
// Entities minted in review mode live in a separate file so a browser tool
// never writes into hand-authored data/names.js (see data/names-new.js). They are merged
// here and validated identically; `pendingResearch` marks them as un-researched.
let NEW_NAME_ENTITIES = {};
try { ({ NEW_NAME_ENTITIES } = require("../data/names-new.js")); } catch (e) { /* none yet */ }
for (const [id, e] of Object.entries(NEW_NAME_ENTITIES)) {
  if (NAME_ENTITIES[id]) {
    console.error(`ERROR: names-new.js "${id}" also exists in names.js — ` +
                  `it has probably been researched and moved; delete it from names-new.js.`);
    process.exitCode = 1;
  }
  NAME_ENTITIES[id] = { ...e, pendingResearch: true };
}

const DocGeom = require("../data/doc-geometry.js");
// The reasons an excerpt will have no row: one list, kept where the documents
// tool writes them.
const { NO_ROW } = require("../data/doc-text.js");
const { DOCUMENTS, SKIPPED_FOLDERS } = require("../documents/index.js");
// The category vocabulary is authored in data/site-config.js (moved there
// 2026-09-15, MODEL-IMPLEMENTATION checklist A), so a tag the map cannot label
// is caught here and not on the site: four ids were in use and undeclared
// before this check existed.
// §3.1. Ordered strongest to weakest, but NOMINAL: nothing computes with the
// rank, because `eponymous` routinely outranks `attested`.
const BASIS_VALUES = new Set([
  "intrinsic", "attested", "eponymous", "pattern",
  "inferred", "lexical", "guess", "none"
]);
const SEARCHED_VALUES = new Set(["none", "partial", "extensive"]);

// ★ NOT wrapped in a try/catch that returns null. It used to be, and that
// turned a bad read into a SILENT DISABLING of the whole category check — the
// worst possible failure for a migration, because everything passes. If the
// vocabulary cannot be read, that is a broken checkout and should say so.
const { CATEGORIES, CATEGORY_BY_ID, normalizeName, NOT_STREET_KEYS } = require(path.join(PROJECT, "data/site-config.js"));
const CATEGORY_IDS = new Set(CATEGORIES.map(c => c.id));

const approvedCount = { note: 0, namedAfter: 0 };
const driftCount = { note: 0, namedAfter: 0 };

let errors = 0;
const err = (...m) => { errors++; console.error("ERROR:", ...m); };
const warn = (...m) => console.warn("warn: ", ...m);

// QUEUES ARE STANDING WORK, NOT FAULTS, and are printed as one count each.
// A warning is a line somebody should look at; a queue is a pile everybody
// already knows is there (prose over its length budget, a sheet aligned and
// not yet read, a name waiting for research). Until 2026-12-02 both were
// `warn` lines, 230 of them on every run, about 175 of which were queues, and
// a new warning had to be noticed among them. `--all` lists every item, and
// tools/generate.js copies those lists into generated/report.md.
const ALL = process.argv.includes("--all");
const queues = new Map();                  // title -> { n, items }
const queue = (title, item, n = 1) => {
  if (!queues.has(title)) queues.set(title, { n: 0, items: [] });
  const q = queues.get(title);
  q.n += n; q.items.push(item);
};
const Q = {
  noJs:     "document folder(s) with no <id>.js yet — skipped by every tool",
  stub:     "stub document(s): aligned, no rows, and title / url / date still to be read off the sheet",
  unconfirmed: "unconfirmed row(s), held back from the map until a person checks each against its sheet or clip (§5.5)",
  proposal: "unconfirmed proposal row(s) not yet meeting the row contract — review supplies what is missing (§5.5)",
  note:     "note(s) over 420 chars — popups are fact boxes; trim toward one or two lines",
  named:    "namedAfter line(s) over 190 chars — one line",
  rowless:  "source(s) citing a document that carries no rows, so nothing on it can confirm or " +
            "contradict the citation (the ROADMAP §2 backlog)",
  pending:  "entit(ies) in data/names-new.js awaiting research (namesake, sources, basis), then a move into names.js",
  inert:    "row(s) on a name listed in NOT_STREETS — they reach nothing; delete when the sheet is next edited",
  nullEnd:  "row(s) ending in null on a street that runs beyond the sheet's coverage — the generator " +
            "clips them, so the map is right; the map tool writes them (ROADMAP §9)"
};
function printQueues() {
  for (const [title, q] of queues) {
    console.log(`queue: ${q.n} ${title}`);
    if (ALL) for (const it of q.items) console.log(`         - ${it}`);
  }
  if (queues.size && !ALL)
    console.log("       (standing work, not faults — `node tools/check-model.js --all` lists " +
                "each item; generated/report.md has the same lists)");
}
for (const id of SKIPPED_FOLDERS) queue(Q.noJs, id);

// ---- geometry (for street / cross-street existence and extent sanity) -----
// Keyed by data/site-config.js's normalizeName (directionals stripped, NAME_ALIASES
// applied), the same as the generator — so a row must name the PARENT street
// of an aliased way ("2nd Street", never "2nd Street Tunnel").
const g = new Function(fs.readFileSync(path.join(PROJECT, "data/streets-geometry.js"), "utf8") + "; return STREET_GEOMETRY;")();
const geom = g.data || g;
const streets = new Map();
for (const w of geom.elements) {
  if (!w.geometry || !w.tags || !w.tags.name) continue;
  const n = normalizeName(w.tags.name, w.id);
  if (!streets.has(n)) streets.set(n, []);
  streets.get(n).push(...w.geometry);
}
function intersectionM(a, b) {
  const pa = streets.get(a), pb = streets.get(b);
  if (!pa || !pb) return null;
  let best = Infinity;
  for (const p of pa) for (const q of pb)
    best = Math.min(best, Math.hypot(p.lat - q.lat, (p.lon - q.lon) * 0.83));
  return Math.round(best * 111000);
}

// ---- data/names.js -------------------------------------------------------------
const ids = new Set(Object.keys(NAME_ENTITIES));
const aliasOwner = {};
for (const [id, e] of Object.entries(NAME_ENTITIES)) {
  if (!Array.isArray(e.spellings) || !e.spellings.length) err(id, "no spellings");
  (e.spellings || []).forEach((sp, i) => {
    if (!Array.isArray(sp.forms) || !sp.forms.length) err(id, `spellings[${i}] has no forms`);
    if ((sp.from || sp.until) && !sp.source)
      err(id, `spellings[${i}] carries prose dates but no source (§3 prose exception requires one)`);
  });
  if (e.namedAfter === undefined) err(id, "namedAfter missing (use null if genuinely nothing)");
  // `note` is PUBLIC: when a former name has no namedAfter, tools/generate.js prints
  // the note as that name's origin line on the map. Working notes — identity
  // decisions, what was searched and not found, whose call it was — belong in
  // `internalNote`, which nothing renders. Getting this backwards put "Kenny:
  // worth a look" and a paragraph about Kines onto the public site.
  if (e.internalNote !== undefined && typeof e.internalNote !== "string" && e.internalNote !== null)
    err(id, "internalNote must be a string or null");
  if (typeof e.note === "string" && /\b(Kenny|TODO|check this|research-leads|2026-\d\d-\d\d)\b/.test(e.note))
    warn(id, "note reads like a working note and `note` is shown to readers — " +
             "move it to internalNote");
  // STYLE BUDGET: popups are fact boxes, not essays. Checked here, once per
  // entity, on the text somebody wrote. Until 2026-09-22 tools/check-data.js
  // checked it on the generated file, which repeats an entity's text on every
  // stretch it names: Cesar E Chavez's one long note was thirteen warnings, and
  // 206 of them together were a list nobody read (ROADMAP §11).
  if (typeof e.note === "string" && e.note.length > 420)
    queue(Q.note, `${id} (${e.note.length})`);
  if (typeof e.namedAfter === "string" && e.namedAfter.length > 190)
    queue(Q.named, `${id} (${e.namedAfter.length})`);
  // CATEGORIES SAY WHAT THE NAME POINTS AT. When we do not know what it points
  // at, the honest entry is nothing at all — tagging `place` on a street whose
  // namesake is deliberately withheld would assert more than `namedAfter: null`
  // does. So an empty list is legal exactly when there is no namesake.
  if (!Array.isArray(e.categories)) err(id, "categories must be an array");
  else if (!e.categories.length && e.namedAfter !== null)
    err(id, "no categories — an empty list is only legal where namedAfter is null");
  else for (const c of e.categories) {
    if (!CATEGORY_IDS.has(c))
      err(id, `category "${c}" is not in CATEGORIES (site-config.js) — the map cannot label or highlight it`);
    else if (CATEGORY_BY_ID[c].facet || CATEGORY_BY_ID[c].heading)
      err(id, `category "${c}" is a heading, not a category — tag a node under it`);
    else if (CATEGORY_BY_ID[c].derived)
      err(id, `category "${c}" is DERIVED by tools/generate.js, not authored — it reads off ` +
              `${c === "unknown" ? "namedAfter" : c === "unresearched" ? "searched" : c === "disputed" ? "the `disputed` flag" : "the timeline"}` +
              `, so writing it here can only ever disagree with the field it restates`);
  }
  if (e.namedAfter) {
    const open = (e.namedAfter.match(/\{\{/g) || []).length, close = (e.namedAfter.match(/\}\}/g) || []).length;
    if (open !== close || open > 1) err(id, "namedAfter has unbalanced or multiple {{}} markers");
  }
  for (const s of e.sources || []) if (!/^https?:\/\//.test(s.url || "")) err(id, "bad source url:", s.url);
  if (e.possiblySameAs && !ids.has(e.possiblySameAs)) err(id, "possiblySameAs references unknown id:", e.possiblySameAs);
  for (const a of e.aliases || []) {
    if (ids.has(a)) err(id, "alias collides with a live entity id:", a);
    if (aliasOwner[a]) err(id, `alias "${a}" already claimed by ${aliasOwner[a]}`);
    aliasOwner[a] = id;
  }

  // APPROVED TEXT (§3.2) — the last version of a public field a human wrote.
  // Absent means never approved; an empty string means a human approved the
  // absence of text, which is a different thing. Nothing is warned about a
  // field that has never been approved: on the day this landed that was all
  // 143 of them, and a check that always complains is a check nobody reads.
  for (const f of ["note", "namedAfter"]) {
    const ap = e[f + "Approved"], on = e[f + "ApprovedOn"];
    if (ap !== undefined && typeof ap !== "string")
      err(id, `${f}Approved must be a string (use "" for approved-as-empty)`);
    if (on !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(on))
      err(id, `${f}ApprovedOn must be YYYY-MM-DD, got: ${on}`);
    if (on !== undefined && ap === undefined)
      err(id, `${f}ApprovedOn without ${f}Approved — a date for an approval that is not recorded`);
    if (ap !== undefined && on === undefined)
      warn(id, `${f}Approved without ${f}ApprovedOn — the date is what makes drift legible`);
    if (ap !== undefined) { approvedCount[f]++; if ((e[f] ?? "") !== ap) driftCount[f]++; }
  }

  // BASIS — how strongly the identification is grounded (§3.1).
  //
  // Entities minted by the map tool into data/names-new.js cannot carry it: the tool
  // does not know the vocabulary and rewrites that file whole. They are not
  // failed, and acquire a basis when they are moved into data/names.js by hand.
  // Nor warned one by one: the names-new.js queue at the end of this file is
  // the same list of entities.
  if (e.basis === undefined) {
    if (!e.pendingResearch) err(id, "no basis — every curated entity must grade its " +
      "identification (§3.1); use \"none\" when there is no candidate at all");
  } else if (!BASIS_VALUES.has(e.basis)) {
    err(id, `basis "${e.basis}" is not one of: ${[...BASIS_VALUES].join(", ")}`);
  } else {
    // `none` means no candidate. Anything in namedAfter contradicts it.
    if (e.basis === "none" && e.namedAfter !== null)
      err(id, "basis is \"none\" but namedAfter is populated — one of the two is wrong");
    // `eponymous` means the first document carrying the name carries the
    // person — and that person is either the one who owned or subdivided the
    // ground or a member of their household. If neither is tagged, the grade is
    // claiming something the categories do not say, and a reader filtering for
    // "streets named after the man who sold the lots" would miss it. The
    // categories are NOT a restatement of the grade: both also occur under
    // `attested`, where a secondary source tells us the same thing.
    if (e.basis === "eponymous" &&
        !["landowner", "family"].some(c => (e.categories || []).includes(c)))
      err(id, 'basis is "eponymous" but neither "landowner" nor "family" is tagged — ' +
              "say which, since that is what the plat attests");
    // A GRADE OTHER THAN `none` MEANS WE HAVE AN ANSWER, so the answer should be
    // written down. The grade is published beside it, so a candid guess in
    // `namedAfter` is not overclaiming — withholding it only hides the reading
    // from the map, where `basis-guess` would have qualified it for the reader.
    if (e.basis !== "none") {
      if (e.namedAfter === null)
        warn(id, `basis is "${e.basis}" but namedAfter is null — the grade says we have a ` +
                 "reading, so write it; the published grade is what qualifies it");
      if (!(e.categories || []).length)
        warn(id, `basis is "${e.basis}" but no category says what the name points at`);
    } else if ((e.categories || []).length) {
      // The other half of the rule: `none` means we have no answer, so nothing
      // should be claiming what the name points at either. (`namedAfter` with
      // `none` is already an error above.)
      warn(id, 'basis is "none" but the categories claim what the name points at — ' +
               "one of the two is wrong");
    }
    // `lexical` IS the concept link; without one the value says nothing.
    if (e.basis === "lexical" && e.namedAfter === null)
      warn(id, "basis is \"lexical\" but namedAfter is null — the whole content of this " +
        "grade is the concept the word names, so write and link it");
  }

  // `searched` is effort, not warrant, and only means anything where the
  // search came back empty. Elsewhere it would imply a claim it cannot make.
  if (e.searched !== undefined) {
    if (!SEARCHED_VALUES.has(e.searched))
      err(id, `searched "${e.searched}" is not one of: ${[...SEARCHED_VALUES].join(", ")}`);
    if (e.basis !== "none")
      err(id, `searched is only meaningful with basis "none" (this one is "${e.basis}")`);
  }

  if (e.rival !== undefined && e.rival !== true)
    err(id, "rival is a flag: set it to true or leave it off");

  // A warrant that leans on another entity's, so the corpus does not count one
  // piece of evidence twice. Directed: A lists B when A's case rests on B's.
  for (const t of e.sharesWarrantWith || []) {
    if (t === id) err(id, "sharesWarrantWith points at itself");
    else if (!ids.has(t)) err(id, "sharesWarrantWith references unknown id:", t);
  }

  // The most expensive knowledge in the file: a candidate pursued and killed.
  for (const [i, r] of (e.refuted || []).entries()) {
    const at = `refuted[${i}]`;
    if (!r || typeof r !== "object") { err(id, at, "is not an object"); continue; }
    if (!r.candidate || typeof r.candidate !== "string") err(id, at, "needs a candidate");
    if (!r.killedBy || typeof r.killedBy !== "string") err(id, at, "needs killedBy — " +
      "a refutation nobody can check is not a refutation");
    if (!["namesake", "identity"].includes(r.kind))
      err(id, at, `kind must be "namesake" (not who it is named for) or "identity" ` +
        `(not that street), got: ${r.kind}`);
  }
}
const resolve = id => ids.has(id) ? id : aliasOwner[id];

// ONE ROW, MORE THAN ONE FORM OF THE INK (§5.1).
//
// The Ord survey letters most of its streets twice, in English and in
// Spanish: "GRASSHOPPER ST." and "CALLE DE LAS CHAPULES" name one street on
// one sheet. Entered as two rows they double-count the same ground and draw
// as two overlapping periods; joined with a slash they record punctuation the
// sheet does not have. So `asWritten` may be a string or an ARRAY of strings,
// in reading order, and everything downstream asks for the forms rather than
// the field.
function asWrittenForms(v) {
  if (v == null) return [];
  return (Array.isArray(v) ? v : [v]).filter(x => typeof x === "string" && x.trim());
}

// ---- documents ------------------------------------------------------------
const DATE_RE = /^\d{4}(-\d{2}(-\d{2})?)?$/;
// "minutes" added 2026-09-04: council proceedings are their own genre. A
// volume that quotes an ordinance in full is type "ordinance" (the 1874 and
// 1887 renamings are), but one that records a petition being received and
// referred enacts nothing and should not claim to.
// "history" (added 2026-09-17 for documents/guinn-1912) is SECONDARY scholarship —
// a historian writing about the naming, not a record of it. It earns a type of its
// own rather than being filed as a news-report so that a later primary-anchor count
// can exclude it; nothing in the code keys off type except the osm lookup.
const TYPES = ["tract-map", "survey", "sanborn", "directory", "ordinance", "minutes", "osm", "annotation", "news-report", "history"];
const ATTESTS = ["planned-on", "planned-by", "built-on", "built-by"];
// §4.1a: what KIND of evidence, as opposed to what kind of publication. It is
// what the tools dispatch on, and it is declared rather than sniffed — "is
// there a render in the folder?" breaks the day a scanned ordinance arrives.
const FORMS = ["drawn", "textual", "derived"];
// §5: change rows only on documents that attest the transition itself.
const TRANSITION_TYPES = ["ordinance", "news-report"];
// The three scopes: handbook/MODEL-SPEC.md §5.6.
const CHANGE_SCOPES = ["whole-name", "extent", "extent-unresolved"];

const docDateOf = doc => (doc.date && (doc.date.on || doc.date.after || doc.date.before)) || null;
const seenDocIds = new Set();
for (const doc of DOCUMENTS) {
  const d = doc.id || "?";
  if (seenDocIds.has(doc.id)) err(d, "duplicate document id");
  seenDocIds.add(doc.id);
  // A document with no rows yet is a STUB: phase 1 has aligned it and bounded
  // it, and the facts printed on the sheet — its title, its date, where the
  // scan came from — are still to be read off the map itself. That is the AI
  // pass's job (TASK.md asks for them), so a stub is warned about, not failed:
  // blocking would have meant discarding an alignment only a human can make.
  const stub = !(doc.rows || []).length && doc.type !== "osm";
  const stubMissing = [];
  const need = (f, msg) => stub ? stubMissing.push(f) : err(d, msg);
  for (const f of ["id", "type", "attests", "completeness", "form"])
    if (!doc[f]) err(d, "missing", f);
  for (const f of ["title", "url"])
    if (!doc[f]) need(f, "missing " + f);
  if (!doc.date || !(doc.date.on || doc.date.after || doc.date.before))
    need("date", "missing/empty date");
  else for (const k of ["on", "after", "before"])
    if (doc.date[k] && !DATE_RE.test(doc.date[k]) && doc.date[k] !== "unknown") err(d, `date.${k} malformed:`, doc.date[k]);
  if (stubMissing.length) queue(Q.stub, `${d}: ${stubMissing.join(", ")}`);
  // §4: `date` is when the CONTENT was made; `recorded` is when the artifact was
  // filed or copied, and only appears where the two differ. Nothing derives
  // from it, so the only thing to check is that it is a date and that it is
  // not earlier than the content it carries — a copy cannot predate its
  // original, and if it looks like it does, one of the two is wrong.
  if (doc.recorded !== undefined && doc.recorded !== null) {
    if (typeof doc.recorded !== "string" || !DATE_RE.test(doc.recorded))
      err(d, "recorded malformed (want YYYY, YYYY-MM or YYYY-MM-DD):", doc.recorded);
    else if (docDateOf(doc) && doc.recorded < docDateOf(doc).slice(0, doc.recorded.length))
      err(d, `recorded ${doc.recorded} is earlier than date ${docDateOf(doc)} — ` +
             `a filing cannot predate the content it files`);
  }
  if (!TYPES.includes(doc.type)) err(d, "unknown type:", doc.type);
  if (doc.form && !FORMS.includes(doc.form)) err(d, "unknown form:", doc.form);
  // A DECLARATION IS ONLY WORTH ANYTHING IF SOMETHING ENFORCES IT. Everything
  // below is what "the evidence is what this document says, not where things
  // sit on a sheet" rules out; without these the field would be a comment.
  if (doc.form === "textual") {
    if (doc.alignment)
      err(d, "textual document carries an alignment — there is no sheet to align (§4.1a)");
    if (Array.isArray(doc.coverage) &&
        doc.coverage.some(pt => Array.isArray(pt) && pt.length === 2 &&
                                (Math.abs(pt[0]) > 90 || Math.abs(pt[1]) > 180)))
      err(d, "textual document's coverage looks like scan pixels — a declared scope is lat/lng (§4.1a)");
    // §12 — THE EVIDENCE IN A TEXTUAL DOCUMENT IS A SENTENCE.
    //
    // On a plat a row quotes the ink in `asWritten`; here there is no ink, and
    // until `excerpts` there was nothing at all holding a row down. That
    // matters more here than on a sheet: a plat's coverage polygon stops a
    // claim outrunning the document, and a textual document has no polygon, so
    // the quoted sentence is the only thing bounding what it may be read to
    // say. A row with no sentence behind it is a claim with no source.
    const exIds = new Set();
    for (const [i, ex] of (doc.excerpts || []).entries()) {
      const e = `${d}.excerpts[${i}]`;
      if (!ex || typeof ex.id !== "string" || !ex.id.trim()) err(e, "excerpt needs an id");
      else if (exIds.has(ex.id)) err(e, "duplicate excerpt id:", ex.id);
      else exIds.add(ex.id);
      if (!ex || typeof ex.text !== "string" || !ex.text.trim()) err(e, "excerpt needs text");
      // `noRow`: this sentence will never bear a row, and why (MODEL-SPEC §5.7).
      if (ex && ex.noRow !== undefined && !Object.prototype.hasOwnProperty.call(NO_ROW, ex.noRow))
        err(e, `noRow must be one of ${Object.keys(NO_ROW).map(k => `"${k}"`).join(", ")} — got`, JSON.stringify(ex.noRow));
    }
    const noRowIds = new Set((doc.excerpts || []).filter(ex => ex && ex.noRow !== undefined).map(ex => ex.id));
    if ((doc.rows || []).length && !exIds.size)
      err(d, "textual document has rows but no `excerpts` — every row must quote the " +
             "sentence it was read from (MODEL-SPEC §5.7)");
    for (const [i, row] of (doc.rows || []).entries()) {
      const says = row.says == null ? [] : (Array.isArray(row.says) ? row.says : [row.says]);
      if (!says.length)
        err(`${d}.rows[${i}]`, "textual document: row needs `says` naming the excerpt(s) " +
                               "it was read from (MODEL-SPEC §5.7)");
      for (const id of says)
        if (!exIds.has(id)) err(`${d}.rows[${i}]`, "says names an unknown excerpt:", id);
        else if (noRowIds.has(id)) err(`${d}.rows[${i}]`, `cites excerpt "${id}", which is marked \`noRow\` — it bears this row, so the mark is wrong`);
      // A placeholder is honest, but it should not go unnoticed.
      for (const id of says)
        if (/^PLACEHOLDER/i.test(id))
          warn(`${d}.rows[${i}]`, `cites the placeholder excerpt "${id}" — the warrant for ` +
                                  `this row has not been quoted yet`);
    }
    for (const [i, row] of (doc.rows || []).entries()) {
      if (row.trace)
        err(`${d}.rows[${i}]`, "trace on a textual document — a trace is drawn pavement (§5.3)");
      for (const k of ["from", "to", "fromCross", "toCross"])
        if (row[k] && typeof row[k] === "object" && row[k].px)
          err(`${d}.rows[${i}]`, `${k} is a scan pixel on a textual document — extents here are cross streets or null (§4.1a)`);
    }
  }
  if (!ATTESTS.includes(doc.attests)) err(d, "unknown attests:", doc.attests);
  if (!["incidental", "exhaustive-in-scope"].includes(doc.completeness)) err(d, "unknown completeness:", doc.completeness);
  if (doc.type !== "osm") {
    if (!Array.isArray(doc.coverage) || doc.coverage.length < 3)
      err(d, "coverage must be a polygon (≥3 points) — §4.4, load-bearing");
    else if (!doc.coverage.every(pt => Array.isArray(pt) && pt.length === 2 && pt.every(Number.isFinite)))
      err(d, "coverage points must be two finite numbers");
    else if (!doc.alignment && doc.coverage.some(([la, ln]) => Math.abs(la) > 90 || Math.abs(ln) > 180))
      err(d, "coverage looks like pixels but the document has no alignment — §4.6 stores pixels only where there is a scan to measure them against");
    if (doc.sweptFully === undefined) err(d, "sweptFully missing (gates negative inference — §4.5)");
    if (doc.sweptFully === false && !Array.isArray(doc.sweptFor))
      err(d, "sweptFully:false requires sweptFor (partial work must be visible and resumable)");

  // §4.4: a hand-traced polygon sometimes strays a few metres onto ground the
  // document says nothing about. Naming those streets here is a claim about
  // the POLYGON; a absent row would be a claim about the MAP, and only the
  // latter licenses arguing from the document's silence. Keeping them apart is
  // the point, so a name that is not a real street — or that also carries rows
  // — means one of the two has been used for the other.
  if (doc.coverageExcept !== undefined) {
    if (!Array.isArray(doc.coverageExcept)) err(d, "coverageExcept must be an array");
    else for (const x of doc.coverageExcept) {
      // Either a street name (all of it) or {street, from, to} (one stretch).
      // The stretch form exists because a polygon usually overshoots past a
      // crossing, not onto a whole street the document is otherwise silent on.
      const n = typeof x === "string" ? x : x && x.street;
      if (!n || !streets.has(n)) { err(d, "coverageExcept names a street not in the geometry:", n); continue; }
      if (typeof x === "string") {
        if ((doc.rows || []).some(r => r.street === n))
          err(d, `coverageExcept drops all of "${n}" but rows also speak for it — it is ` +
                 `either covered or it is not; drop a stretch instead`);
        if ((doc.sweptFor || []).includes(n))
          err(d, `coverageExcept and sweptFor both list "${n}"`);
      } else if (x.from === undefined || x.to === undefined) {
        err(d, `coverageExcept entry for "${n}" needs from and to (null for the street's own end)`);
      } else if (doc.coverageExcept.indexOf(x) === doc.coverageExcept.findIndex(y => JSON.stringify(y) === JSON.stringify(x)) &&
                 (doc.rows || []).some(r => r.street === n &&
                 JSON.stringify([r.from, r.to]) === JSON.stringify([x.from, x.to]))) {
        // "Not covered" and "covered, and here is what it shows" about one
        // stretch. mr010-008 said both of a plaza ring the tool could not close.
        warn(d, `coverageExcept drops ${n} from ${JSON.stringify(x.from)} to ${JSON.stringify(x.to)}, ` +
                `and a row speaks for exactly that stretch — it is covered or it is not`);
      }
    }
    if (Array.isArray(doc.coverageExcept)) {
      const seen = new Set();
      for (const x of doc.coverageExcept) {
        const k = JSON.stringify(x);
        if (seen.has(k)) warn(d, `coverageExcept lists the same entry twice: ${k}`);
        seen.add(k);
      }
    }
  }
  }
  if (doc.scan !== undefined && doc.scan !== null && typeof doc.scan !== "string")
    err(d, "scan must be a path string or null");
  if (doc.alignment) {
    const al = doc.alignment;
    if (!al.image) err(d, "alignment.image missing — pixels are meaningless without the render they were measured on");
    if (!al.dpi) warn(d, "alignment.dpi missing — PIPELINE.md requires the render's dpi alongside any pixel coordinate");
    if (!Array.isArray(al.points) || al.points.length < 2)
      err(d, "alignment needs at least 2 control points");
    else for (const [i, pt] of al.points.entries()) {
      if (!Array.isArray(pt.px) || pt.px.length !== 2 || !pt.px.every(Number.isFinite))
        err(d, `alignment.points[${i}].px must be [x, y]`);
      if (!Array.isArray(pt.ll) || pt.ll.length !== 2 || !pt.ll.every(Number.isFinite))
        err(d, `alignment.points[${i}].ll must be [lat, lng]`);
    }
  }
  // §5.5: a fully swept document is one a human has vouched for, row by row.
  // The osm pseudo-document is exempt: it is derived from data/streets-geometry.js
  // at load time, not read by anyone, and it is tertiary evidence (§4.1).
  // `confirmed: false` marks a PROPOSAL awaiting review; an absent flag means
  // the row was authored directly rather than proposed. Only an explicit false
  // blocks the sweep.
  if (doc.sweptFully === true && doc.type !== "osm")
    for (const [i, row] of (doc.rows || []).entries())
      if (row.confirmed === false)
        err(d, `sweptFully:true but rows[${i}] is still an unconfirmed proposal (§5.5)`);

  // WHAT IS WAITING FOR A PERSON, document by document, with what to open.
  // A sheet is confirmed in the map tool's Review mode, a textual document in
  // the documents tool (utilities/documents-tool.html, since 2026-12-03),
  // which shows the clip beside each row and writes `confirmed` and
  // `confirmedOn` into the file.
  {
    const n = (doc.rows || []).filter(r => r.confirmed === false).length;
    if (n && doc.type !== "osm")
      queue(Q.unconfirmed, `${d} — ${doc.shortTitle || doc.title}: ${n} of ${doc.rows.length} row(s); ` +
        (doc.alignment ? "map tool, Review mode" : "documents tool (utilities/start-documents-tool.command)"), n);
  }
  // `confirmedOn` (§5.5): the day a person confirmed the row. The documents
  // tool writes it; a row confirmed in the map tool, or by hand before
  // 2026-12-03, has none, and that is not a fault.
  for (const [i, row] of (doc.rows || []).entries()) {
    if (row.confirmedOn === undefined) continue;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(row.confirmedOn)))
      err(`${d}.rows[${i}]`, "confirmedOn must be YYYY-MM-DD, got:", row.confirmedOn);
    if (row.confirmed !== true)
      err(`${d}.rows[${i}]`, "confirmedOn on a row that is not confirmed — a date for a confirmation that is not recorded");
  }

  // THE SAME ROW TWICE, field for field. Never meant: the map tool wrote four
  // identical `absent` rows on a plaza ring (mr010-008) and three doubled
  // pairs on mr001-489, each press adding a row that did not close the gap it
  // answered. Harmless on the map, and a sign the tool and the row disagree.
  // Rows that differ by a pixel are not caught here; generated/report.md lists
  // rows of one document that cover the same ground.
  if (doc.type !== "osm") {
    const first = new Map();
    for (const [i, row] of (doc.rows || []).entries()) {
      const k = JSON.stringify(row);
      if (first.has(k)) warn(`${d}.rows[${i}]`, `is an exact copy of rows[${first.get(k)}] — delete one`);
      else first.set(k, i);
    }
  }

  // A row still marked `confirmed: false` is a proposal nobody has checked;
  // holding it to the full contract would mean the checker fails on every
  // fresh AI pass, which trains people to ignore it. Warn instead — and note
  // that sweptFully:true is already blocked while any proposal remains, so an
  // incomplete proposal can never reach the generated data unnoticed.
  const proposalOrErr = (row, r, msg) =>
    row.confirmed === false ? queue(Q.proposal, `${r}: ${msg}`) : err(r, msg);

  // §5.4: `null` means the modern street's own end, which for a long street is
  // far outside any one sheet. A row that ends in `null` on a street whose
  // geometry leaves the coverage polygon claims testimony over ground the
  // document never showed — and for an `absent` row that is a false negative
  // spanning half the city. Warned, not errored: on a short street that really
  // does end inside coverage, `null` is exactly right.
  if (doc.coverage && doc.coverage.length >= 3 && doc.alignment) {
    let ring = null;
    try {
      ring = DocGeom.ringIsPixels(doc.coverage)
        ? DocGeom.coverageToWorld(DocGeom.fitAlignment(doc.alignment.points), doc.coverage)
        : doc.coverage;
    } catch (e) { /* alignment problems are reported elsewhere */ }
    if (ring) for (const [i, row] of (doc.rows || []).entries()) {
      if (!row.street || (row.from !== null && row.to !== null)) continue;
      const pts = streets.get(row.street);
      if (!pts) continue;
      const outside = pts.filter(p => !DocGeom.pointInPolygon([p.lat, p.lon], ring)).length;
      // A QUEUE, NOT A WARNING, since 2026-12-02. 40 of the 43 rows this fired
      // on were written by the map tool itself: answering a stretch that runs
      // to the edge of the coverage writes `null` for that end, and the
      // generator clips every row to the coverage, so none of them claims
      // ground the sheet does not show (each was checked that day). The
      // disagreement is between the tool and §5.4, and ROADMAP §9 has the fix:
      // the tool should write the point on the coverage edge. Until it does,
      // a coverage polygon redrawn larger stretches these rows with it.
      if (outside)
        queue(Q.nullEnd, `${d}.rows[${i}]: ${row.kind} row on ${row.street}`);
    }
  }

  for (const [i, row] of (doc.rows || []).entries()) {
    const r = `${d}.rows[${i}]`;
    if (!["state", "change", "annotation", "absent", "unnamed", "vanished",
          "vanished-unnamed"].includes(row.kind)) { err(r, "unknown kind:", row.kind); continue; }
    // §5.3 vanished rows describe absent pavement: no modern street, a traced
    // polyline in scan pixels instead. `vanished-unnamed` is the same corridor
    // with nothing lettered on it — `unnamed` (§5.2a) crossed with `vanished`,
    // and the one combination the other five kinds cannot express.
    if (row.kind === "vanished" || row.kind === "vanished-unnamed") {
      if (!doc.alignment) err(r, `${row.kind} row needs the document to have an alignment (§4.6) — its trace is in scan pixels`);
      if (!Array.isArray(row.trace) || row.trace.length < 2)
        err(r, `${row.kind} row needs a trace of at least 2 points`);
      else if (!row.trace.every(pt => Array.isArray(pt) && pt.length === 2 && pt.every(Number.isFinite)))
        err(r, `${row.kind} trace points must be [x, y] scan pixels`);
      if (row.street) err(r, `${row.kind} row must not name a modern street — that is what makes it vanished`);
      if (row.kind === "vanished-unnamed") {
        // Nothing is lettered, so there is nothing to name it after and no
        // ink to record. Carrying either would make it a `vanished` row that
        // someone half-filled in, which is the state this kind exists to end.
        if (row.name) err(r, "vanished-unnamed row must not carry a name — nothing is lettered on it");
        if (row.asWritten) err(r, "vanished-unnamed row must not carry asWritten — if there IS ink, it is a `vanished` row");
        continue;
      }
      if (row.name == null) proposalOrErr(row, r,
        "vanished row has no name id — identity is assigned in review (§5.5)");
      else if (!resolve(row.name)) err(r, "name id does not resolve:", row.name);
      if (!asWrittenForms(row.asWritten).length)
        err(r, "vanished row missing asWritten (verbatim ink — §5.1)");
      continue;
    }
    // A change row with no extent of its own names no street, on purpose
    // (amendment §§3-4): its ground is derived, or not established at all.
    const noExtent = row.kind === "change" &&
                     (row.scope === "whole-name" || row.scope === "extent-unresolved");
    // A NAME ON A STREET, ITS GROUND NOT CHOSEN YET (2026-12-04). The documents
    // tool adds a state row to a textual document from an excerpt, and the
    // street is chosen next, on its map. Until then the row is a proposal with
    // no street, the way a sheet's proposal may have no name id (§5.5): the
    // generator skips every proposal, so nothing reaches the map, and once the
    // row is confirmed a street is required again.
    const noGround = row.kind === "state" && row.street == null && doc.type !== "osm" && !doc.alignment;
    if (noGround) {
      proposalOrErr(row, r, "state row has no street — its ground is chosen in review, in the documents tool (§5.5)");
      if (row.from != null || row.to != null) err(r, "state row has an end and no street to put it on");
    }
    if (doc.type !== "osm" && !noExtent && !noGround && !streets.has(row.street))
      err(r, "street not in geometry:", row.street);
    // §5.2 silence is stated, not inferred, so it can be reviewed and ticked off.
    if (row.kind === "absent") {
      if (row.name) err(r, "absent row must not carry a name — it records that the map shows NO STREET here");
      if (row.asWritten) err(r, "absent row must not carry asWritten");
    }
    // §5.2a — pavement drawn, nothing lettered. Positive evidence that the
    // roadway existed; no evidence at all about its name, which is exactly
    // what distinguishes it from `absent` (no roadway) and from `state`.
    if (row.kind === "unnamed") {
      if (row.name) err(r, "unnamed row must not carry a name — the point of it is that the document names nothing here");
      if (row.asWritten) err(r, "unnamed row must not carry asWritten — there is no ink to quote");
      if (row.attests && !ATTESTS.includes(row.attests)) err(r, "bad attests override:", row.attests);
    }
    if (row.kind === "state") {
      // An unconfirmed proposal is allowed to have no `name` yet. Identity is a
      // claim about a naming LINEAGE, which needs the whole corpus in view, so
      // the AI pass is told to leave it out and record the ink in asWritten
      // instead; review is where it gets assigned. Anything not marked as a
      // proposal must still resolve.
      if (doc.type !== "osm") {
        if (row.name == null) proposalOrErr(row, r,
          "state row has no name id — identity is assigned in review (§5.5)");
        else if (!resolve(row.name)) err(r, "name id does not resolve:", row.name);
      }
      const forms = asWrittenForms(row.asWritten);
      if (doc.type !== "osm" && !forms.length) err(r, "state row missing asWritten (verbatim ink — §5.1)");
      if (Array.isArray(row.asWritten)) {
        if (row.asWritten.length !== forms.length)
          err(r, "asWritten array holds something that is not a non-empty string");
        if (new Set(forms.map(f => f.toLowerCase())).size !== forms.length)
          err(r, "asWritten lists the same form twice:", JSON.stringify(row.asWritten));
        if (forms.length === 1)
          warn(r, "asWritten is an array of one — write the single form as a plain string");
      }
      if (row.attests && !ATTESTS.includes(row.attests)) err(r, "bad attests override:", row.attests);
    }
    if (row.kind === "change") {
      if (!TRANSITION_TYPES.includes(doc.type))
        err(r, `change row on a ${doc.type} document — only a document attesting the transition itself may carry one (§5)`);
      if (!resolve(row.from)) err(r, "from id does not resolve:", row.from);
      if (!resolve(row.to)) err(r, "to id does not resolve:", row.to);
      if (row.from === row.to && !row.toForm)
        err(r, "respelling row (from === to) needs toForm to say which spelling took effect");
      // SCOPE IS DECLARED, NEVER INFERRED (amendment §2). A row with no extent
      // is ambiguous between "the document did not qualify the change" and
      // "the qualifier has not been transcribed", and the corpus has one of
      // each: chapules→pearl carried a cross and is unqualified, while
      // figueroa-gov→boylston carried none and is qualified. Guessing from the
      // fields present gets both of them wrong.
      if (!CHANGE_SCOPES.includes(row.scope))
        err(r, `change row needs scope: one of ${CHANGE_SCOPES.map(x => `"${x}"`).join(", ")} ` +
               `— what the DOCUMENT says, not what we have worked out (§2)`);
      // An extent on a row that does not use one is how a derived fact gets
      // written where the source's own words belong. Three rows had exactly
      // that, all naming a boundary no document states.
      const isUnknownEnd = c => !!c && typeof c === "object" && c.unknown === true;
      if (row.scope === "whole-name" || (row.scope === "extent-unresolved" && row.street == null)) {
        for (const f of ["street", "fromCross", "toCross"])
          if (row[f] !== undefined && row[f] !== null)
            err(r, `scope "${row.scope}" but the row carries \`${f}\` — an unqualified ` +
                   `change has no extent of its own, and an unresolved one with no street has none yet`);
      } else if (row.scope === "extent-unresolved") {
        // A STRETCH THAT IS ONLY PARTLY KNOWN (§5.6, 2026-12-03). The row still
        // draws nothing, and records what has been worked out: its street, and
        // for each end a cross street, null (the street's own end), a point,
        // or { unknown: true }. At least one end must be unknown, or the row
        // is an `extent` and should say so and be drawn.
        const ends = [row.fromCross, row.toCross];
        if (!streets.has(row.street)) err(r, "street not in geometry:", row.street);
        else if (ends.some(c => c === undefined))
          err(r, "an unresolved row that names its street says each end: a cross street, null for the " +
                 "street's own end, a point { ll }, or { unknown: true }");
        else {
          if (!ends.some(isUnknownEnd))
            err(r, 'both ends are known, so this row is scope "extent" — or one of them is { unknown: true }');
          for (const c of ends) {
            if (c === null || isUnknownEnd(c)) continue;
            if (typeof c === "object") {
              if (!Array.isArray(c.ll) || c.ll.length !== 2 || !c.ll.every(Number.isFinite))
                err(r, "an end given as a point must be { ll: [lat, lng] } (§5.4)");
              continue;
            }
            if (!streets.has(c)) { err(r, "cross-street not in geometry:", c); continue; }
            const m = intersectionM(row.street, c);
            if (m !== null && m > 60) err(r, `"${c}" does not meet ${row.street} (nearest ${m} m)`);
          }
        }
      } else if (row.scope === "extent") {
        if (!row.street) err(r, 'scope "extent" needs a street — it is the stretch the document names');
        if ([row.fromCross, row.toCross].some(isUnknownEnd))
          err(r, 'scope "extent" with an end that is { unknown: true } — a stretch with an end not known is ' +
                 '"extent-unresolved", which draws nothing until both ends are known (§5.6)');
      }
    }
    if (row.kind === "annotation") {
      if (!row.url) err(r, "annotation must carry its own source url (§5)");
      if (!row.text) err(r, "annotation missing text");
    }
    // extents parse and lie on the named street. A change row with no extent of
    // its own has nothing here to check — its ground is derived, or not
    // established at all — but the kind-specific checks above still apply to
    // it, which is why this is guarded rather than skipped with a `continue`.
    if (doc.type !== "osm" && !noExtent && !noGround) {
      const crosses = row.kind === "change" ? [row.fromCross, row.toCross] : [row.from, row.to];
      for (const c of crosses) {
        if (c === null || c === undefined) continue;
        // §5.4: an extent may end mid-block, as a point instead of a name.
        if (typeof c === "object") {
          if (c.px) {
            if (!doc.alignment) err(r, "pixel extent needs an alignment on the document (§4.6)");
            if (!Array.isArray(c.px) || c.px.length !== 2 || !c.px.every(Number.isFinite))
              err(r, "extent px must be [x, y]");
          } else if (c.ll) {
            if (!Array.isArray(c.ll) || c.ll.length !== 2 || !c.ll.every(Number.isFinite))
              err(r, "extent ll must be [lat, lng]");
          } else if (c.unknown === true && row.kind === "change") { /* said above, once */ }
          else err(r, "extent object must carry px or ll (§5.4)");
          continue;
        }
        if (!streets.has(c)) { err(r, "cross-street not in geometry:", c); continue; }
        const m = intersectionM(row.street, c);
        if (m !== null && m > 60) err(r, `"${c}" does not meet ${row.street} (nearest ${m} m)`);
      }
    }
  }
}

// ---- redundancy in a name entity's `sources` ------------------------------
//
// `sources` is what justifies the NAMING claim (§3). It is not the place to
// repeat something the reader already has, and tools/generate.js will not print a
// duplicate — so an entry of either shape below is dead weight that will
// quietly go stale. `node tools/prune-sources.js` removes both.
//
// The third case is the one that is NOT redundant, and it is flagged only so
// that a wrong sheet cannot hide inside it: an entity may legitimately cite a
// document that does not letter its name — tenth-street and eleventh-street
// cite the Ord survey because the numbering was in place by 1849, not because
// they are drawn on it — but `bull` cites M.R. 53-68 for a name lettered on
// 53-73, which is a citation one sheet off.
{
  const attesting = new Map();          // entity id -> Set of document ids
  const rowCount = new Map(DOCUMENTS.map(doc => [doc.id, (doc.rows || []).length]));
  for (const doc of DOCUMENTS) {
    if (doc.type === "osm") continue;
    for (const r of doc.rows || [])
      for (const ref of [r.name, r.from, r.to].filter(Boolean)) {
        const id = resolve(ref);
        if (!id) continue;
        if (!attesting.has(id)) attesting.set(id, new Set());
        attesting.get(id).add(doc.id);
      }
  }
  // ONE URL CAN BE SEVERAL DOCUMENTS. The county serves all five sheets of the
  // Wolfskill Orchard Tract as one PDF, and the LAPL's scan of the Ord survey
  // is declared as a `copy` of all five Ord sheets — so a citation of either
  // url is answered by a row on ANY of the documents behind it. Sheets that
  // are separate FILES (M.R. 53-68 and 53-73 are) stay separate, which is
  // where the real errors live.
  const docsByUrl = new Map();
  const at = url => { if (!docsByUrl.has(url)) docsByUrl.set(url, []); return docsByUrl.get(url); };
  for (const doc of DOCUMENTS) {
    if (doc.type === "osm") continue;
    if (doc.url) at(doc.url).push(doc.id);
    for (const c of doc.copies || []) if (c.url) at(c.url).push(doc.id);
  }
  for (const [id, e] of Object.entries(NAME_ENTITIES)) {
    for (const src of e.sources || []) {
      if (src.context !== undefined && src.context !== true)
        err(id, "a source's `context` is a flag: set it to true or leave it off");
      if (src.url === e.namedAfterLink) {
        warn(id, "sources repeats namedAfterLink — the namedAfter line already links it, " +
                 "and the generator prints it once; drop it from sources");
        continue;
      }
      const cited = docsByUrl.get(src.url);
      if (!cited) continue;
      const on = attesting.get(id) || new Set();
      if (cited.some(d => on.has(d))) {
        warn(id, `sources cites documents/${cited.find(d => on.has(d))}/, which letters this name —`,
             "the generator cites the earliest such document itself, dated and from the " +
             "registry, so this hand copy only freezes one sheet; drop it (tools/prune-sources.js does)");
        continue;
      }
      // `context: true` ON THIS NAME'S CITATION (§3): the author says this
      // document is cited for something other than lettering the name — an
      // earlier sheet of the same owner's land, an ordinance that uses the
      // street as a boundary. It is a statement about one entity's one source,
      // so another name citing the same document is still checked.
      if (src.context === true) continue;
      const elsewhere = [...on];
      // THE CITED DOCUMENT HAS NO ROWS AT ALL — a Herald report, a history, a
      // set of minutes nobody has written rows for. It letters nothing, so this
      // check cannot pass and says nothing about the citation: 46 of the 51
      // lines this warning printed on 2026-12-02 were that, 26 of them the Oct.
      // 1888 committee list. Counted as a queue. The warning is kept for a
      // document that HAS rows and none for this name, where a wrong sheet or
      // a row nobody wrote is a real possibility.
      if (cited.every(d => !rowCount.get(d))) {
        queue(Q.rowless, `${id} → ${cited.join(", ")}`);
        continue;
      }
      const what = cited.length === 1 ? `documents/${cited[0]}/`
                                      : `documents/${cited[0]}/ (and ${cited.length - 1} more sharing that scan)`;
      warn(id, `sources cites ${what}, which does NOT letter this name —`,
           "fine if it is cited for something else (a related name, an adjoining tract, a " +
           "date the sheet fixes), but check it is not simply the wrong sheet" +
           (elsewhere.length ? `; the name IS lettered on ${elsewhere.join(", ")}` : ""));
    }
  }
}

// ---- an unqualified change with nowhere to land ---------------------------
//
// An unqualified change applies wherever its `from` entity is attested, so an
// entity with no `state` row anywhere gives it no ground and it draws nothing.
// That is correct — the corpus does not know where the name was — but it is
// invisible in the data, and it used to be papered over: a `street` field on
// the change row put the entity on that pavement with no evidence behind it,
// which is how `georgia-bell` sat on modern Georgia Street. Say so, so the
// missing document is a to-do rather than a silence. handbook/WANTED.md keeps
// the list.
{
  const hasStateRow = new Set();
  for (const doc of DOCUMENTS) {
    if (doc.type === "osm") continue;
    for (const r of doc.rows || []) if (r.kind === "state" && r.name) hasStateRow.add(resolve(r.name));
  }
  // A name can also hold ground it was never lettered on: the `to` of an
  // earlier change lands wherever the `from` held (MODEL-SPEC §5.6),
  // and a later change from it chains on — High → Walters (1886) → Ord (1890),
  // where nothing letters Walters. Count those as grounded too (2026-09-18).
  const groundedByChange = new Set();
  let grew = true;
  while (grew) {
    grew = false;
    for (const doc of DOCUMENTS) for (const r of doc.rows || []) {
      if (r.kind !== "change" || r.from === r.to) continue;
      const from = resolve(r.from), to = resolve(r.to);
      if (to && !groundedByChange.has(to) && (hasStateRow.has(from) || groundedByChange.has(from))) { groundedByChange.add(to); grew = true; }
    }
  }
  for (const doc of DOCUMENTS)
    for (const [i, row] of (doc.rows || []).entries()) {
      if (row.kind !== "change" || row.scope !== "whole-name") continue;
      const from = resolve(row.from);
      if (from && !hasStateRow.has(from) && !groundedByChange.has(from))
        warn(`${doc.id}.rows[${i}]`, `unqualified change from "${row.from}", which no document ` +
             `letters — so it lands on no ground and draws nothing. The renaming is recorded; ` +
             `the name's extent is not. A sheet lettering it is what unblocks this (WANTED.md).`);
    }
}

// ---- generator-facing ambiguity check (§9): two entities sharing a form
// must be separable into distinct search labels.
const formOwners = new Map();
for (const [id, e] of Object.entries(NAME_ENTITIES)) {
  for (const sp of e.spellings) for (const f of sp.forms) {
    const k = f.toLowerCase();
    if (!formOwners.has(k)) formOwners.set(k, []);
    formOwners.get(k).push({ id, disambiguation: sp.disambiguation || null });
  }
}
// THE CHECKER HAS TO MODEL WHAT THE GENERATOR ACTUALLY EMITS.
//
// This stood in for an unauthored disambiguation with `(derived for <id>)`,
// which is unique per entity — so two entities sharing a form could never
// collide and this check could never fire. What tools/generate.js really derives is
// the modern street name (`label += ` (${x.street})``), so two entities that
// share a form AND appear on the same street produce the same label, silently.
// Nothing in the corpus does today; the point is to hear about it when
// something does.
const streetsOfEntity = new Map();       // entity id -> Set of modern streets
for (const doc of DOCUMENTS)
  for (const row of doc.rows || []) {
    if (!row.name || !row.street) continue;
    const id = resolve(row.name);
    if (!id) continue;
    if (!streetsOfEntity.has(id)) streetsOfEntity.set(id, new Set());
    streetsOfEntity.get(id).add(row.street);
  }
for (const [form, owners] of formOwners) {
  const uniqIds = [...new Set(owners.map(o => o.id))];
  if (uniqIds.length < 2) continue;
  const labelsFor = id => {
    const o = owners.find(x => x.id === id && x.disambiguation);
    if (o) return [o.disambiguation];               // authored: one label
    const streets = [...(streetsOfEntity.get(id) || [])];
    // No rows yet means no derived label yet, and nothing to collide.
    return streets.length ? streets : [`(no rows for ${id})`];
  };
  const seen = new Map();
  for (const id of uniqIds)
    for (const label of labelsFor(id)) {
      if (!seen.has(label)) seen.set(label, []);
      seen.get(label).push(id);
    }
  for (const [label, ids] of seen)
    if (ids.length > 1)
      err(`form "${form}"`, "on", label, "— shared by", ids.join(", "),
          "and the derived label is the street name, so both render identically. " +
          "Give at least one an authored `disambiguation` (§6.5).");
}

// Entities minted in review mode are usable but un-researched. Named here so
// they stay visible: an entry in data/names-new.js is a to-do, not a resting place.
const pending = Object.entries(NAME_ENTITIES).filter(([, e]) => e.pendingResearch).map(([id]) => id);
for (const id of pending) queue(Q.pending, id);

// Rows on a named way that data/site-config.js lists in NOT_STREETS. The ways
// stay in the geometry index above, so such a row is not an error and a listed
// way can still end a row on a real street; the generator ignores the row.
{
  const inert = new Map();
  for (const doc of DOCUMENTS) for (const row of doc.rows || [])
    if (doc.type !== "osm" && NOT_STREET_KEYS.has(row.street)) inert.set(doc.id, (inert.get(doc.id) || 0) + 1);
  for (const [id, n] of inert) queue(Q.inert, `${id} ×${n}`, n);
}

printQueues();
if (errors) { console.error(`\n${errors} error(s).`); process.exit(1); }
console.log(`Model checks pass: ${Object.keys(NAME_ENTITIES).length} entities, ` +
  `${DOCUMENTS.length} documents, ${DOCUMENTS.reduce((n, d) => n + (d.rows || []).length, 0)} rows.`);
// A count rather than a warning (§3.2): this is a standing state of the corpus,
// not a fault in it, and it only means anything as a trend.
{
  const n = Object.keys(NAME_ENTITIES).length;
  const line = f => `${f}: ${approvedCount[f]}/${n} approved` +
    (driftCount[f] ? `, ${driftCount[f]} changed since` : "");
  console.log(`Public prose approved by a human — ${line("namedAfter")}; ${line("note")}.`);
}
