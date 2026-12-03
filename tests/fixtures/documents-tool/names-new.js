// documents-browser-test fixture: one entity minted in review, as the map tool
// leaves them, so the tool is seen to read both name files.
const NEW_NAME_ENTITIES = {
  "fx-oak": {
    sightings: [],
    spellings: [{"forms":["Oak Street"]}],
    namedAfter: null, namedAfterLink: null, categories: [], sources: [],
    disputed: false, note: null, internalNote: null, possiblySameAs: null, aliases: []
  }
};

if (typeof module !== "undefined") module.exports = { NEW_NAME_ENTITIES };
