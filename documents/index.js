// Document registry. One FOLDER per document: documents/<id>/ holds the
// document file, its alignment, its render, its source scan and its Part A
// transcription — everything about one piece of evidence in one place, which
// is also the unit you can hand to another AI system whole.
//
// Folders are discovered, not listed: adding a document means creating its
// folder, nothing else. The osm pseudo-document is the one exception — it is
// derived from data/streets-geometry.js at load time rather than read from disk.

const fs = require("fs");
const path = require("path");
const osm = require("./osm.js");

const here = __dirname;
const ids = fs.readdirSync(here, { withFileTypes: true })
  // A folder whose name starts with "_" is PARKED: present on disk, ignored by
  // the model. Useful for setting a document aside without deleting it.
  .filter(e => e.isDirectory() && !e.name.startsWith(".") && !e.name.startsWith("_"))
  .map(e => e.name)
  .sort();

// A folder with no <id>.js yet (a scan downloaded or aligned, nothing read off
// it) is skipped. It is named in SKIPPED_FOLDERS and not printed here: every
// script that loads the registry used to print one line per folder, every run.
// tools/check-model.js counts them, and generated/report.md lists them.
const DOCUMENTS = [], SKIPPED_FOLDERS = [];
for (const id of ids) {
  const file = path.join(here, id, `${id}.js`);
  if (!fs.existsSync(file)) { SKIPPED_FOLDERS.push(id); continue; }
  const doc = require(file);
  if (doc.id !== id)
    throw new Error(`documents/${id}/${id}.js declares id "${doc.id}" — folder and id must match`);
  DOCUMENTS.push(doc);
}
DOCUMENTS.push(osm.load());

module.exports = { DOCUMENTS, SKIPPED_FOLDERS };
