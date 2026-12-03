#!/bin/bash
# Double-click me. Serves the project folder and opens the DOCUMENTS tool.
#
# The documents tool is the review utility for TEXTUAL documents (an ordinance,
# a newspaper column, minutes), the way the map tool is for a sheet: the clip
# beside the rows that rest on it, each row explained in plain words, and a
# Confirm button that changes that one row in the document's own file. The
# file's comments and hand formatting survive.
#
# The tools have to be SERVED rather than opened as file:// — the File System
# Access API (writing the file) needs a secure context, and the documents tool
# fetches documents/ over HTTP.
#
# This window IS the server. Leave it open while you work; close it (or press
# Ctrl-C) to stop.

# It lives in utilities/, so everything below runs from the PROJECT
# FOLDER one level up — the server's root, so the pages (which live here in
# utilities/) can reach documents/, data/ and generated/.
cd "$(dirname "$0")/.." || { echo "Could not find the project folder."; exit 1; }

PAGE="utilities/documents-tool.html"
PORT=8000
MAXPORT=8010

if ! command -v python3 >/dev/null 2>&1; then
  echo "python3 is not installed."
  echo "On macOS, running  xcode-select --install  in Terminal will provide it."
  echo
  read -r -p "Press return to close."
  exit 1
fi

if [ ! -f "$PAGE" ]; then
  echo "Can't see $PAGE in $(pwd)."
  echo "This script needs to live in utilities/, next to documents-tool.html."
  echo
  read -r -p "Press return to close."
  exit 1
fi

if [ ! -f "data/names.js" ]; then
  echo "Can't see data/names.js in $(pwd) — this doesn't look like the project folder."
  echo
  read -r -p "Press return to close."
  exit 1
fi

# Is something already serving this folder? If a server on this port can hand
# back our own page, reuse it rather than starting a second one. If the port is
# busy with something else, move up until we find one that's free.
#
# NB the probe asks for the map tool, not $PAGE: the map tool's launcher may
# already be serving this folder, and the point is to notice THAT server and
# reuse it rather than start a second one on another port. All the tools want the
# same origin — they share the remembered project-folder handle, which the
# browser scopes per origin, so two ports means granting access twice.
REUSE=""
while [ "$PORT" -le "$MAXPORT" ]; do
  CODE=$(curl -s -o /dev/null -m 1 -w "%{http_code}" "http://localhost:$PORT/utilities/map-tool.html" 2>/dev/null)
  if [ "$CODE" = "200" ]; then REUSE="yes"; break; fi          # already ours
  if [ -z "$CODE" ] || [ "$CODE" = "000" ]; then break; fi      # nothing there — free
  PORT=$((PORT + 1))                                            # someone else's
done

if [ "$PORT" -gt "$MAXPORT" ]; then
  echo "Ports 8000-$MAXPORT are all busy. Close whatever is using them and try again."
  echo
  read -r -p "Press return to close."
  exit 1
fi

# The tool needs to be able to TELL you which folder to connect: a directory
# picker shows names only, and a served page cannot see the filesystem it came
# from. So write the name here, where the page can fetch it.
printf '{ "folder": %s, "path": %s, "note": "written by utilities/start-documents-tool.command" }\n' \
  "\"$(basename "$(pwd)")\"" "\"$(pwd)\"" > utilities/project-info.json

BASE="http://localhost:$PORT"
echo
echo "  Streetymology — serving $(pwd)"
echo
echo "    documents tool  $BASE/utilities/documents-tool.html"
echo "    names tool      $BASE/utilities/names-tool.html"
echo "    map tool        $BASE/utilities/map-tool.html"
echo "    the map         $BASE/index.html"
echo
echo "  The documents tool writes a document's own file IN PLACE, one row at a"
echo "  time. A confirmed row reaches the map, so after confirming, double-click"
echo "      utilities/check-and-generate.command"
echo "  before committing: generated/streets-data.js must be committed with the change."
echo

# Open in Chrome if it's there (the File System Access API is a Chrome
# feature), otherwise whatever the default browser is.
if [ -d "/Applications/Google Chrome.app" ]; then
  ( sleep 1; open -a "Google Chrome" "$BASE/$PAGE" ) &
else
  echo "  (Google Chrome not found — opening the default browser. Saving needs"
  echo "   Chrome; other browsers have no directory access at all.)"
  echo
  ( sleep 1; open "$BASE/$PAGE" ) &
fi

if [ -n "$REUSE" ]; then
  echo "  A server was already running on port $PORT — reusing it."
  echo "  Close ITS window to stop serving. This one can be closed now."
  echo
  read -r -p "Press return to close."
  exit 0
fi

echo "  Leave this window open while you work. Ctrl-C (or closing it) stops the server."
echo
# See start-map-tools.command: the stock server lets Chrome cache the tool and
# the data files, so edits can fail to show until a hard reload.
python3 - "$PORT" <<'PY'
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
class H(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        self.send_header("Expires", "0")
        super().end_headers()
ThreadingHTTPServer(("", int(sys.argv[1])), H).serve_forever()
PY
