// documents-browser-test fixture: the name entities the made-up documents'
// rows point at, in the real file's shape. Never the real data/names.js.
const NAME_ENTITIES = {
  "fx-old": {
    spellings: [{ forms: ["Old Street"] }],
    namedAfter: null, namedAfterLink: null, categories: [], sources: [],
    basis: "none", searched: "none", disputed: false, note: null,
    possiblySameAs: null, aliases: ["fx-olde"]
  },
  "fx-new": {
    spellings: [{ forms: ["Nue Street"] }, { forms: ["New Street"] }],
    namedAfter: null, namedAfterLink: null, categories: [], sources: [],
    basis: "none", searched: "none", disputed: false, note: null,
    possiblySameAs: null, aliases: []
  },
  // Two numbered streets, for the documents whose words name them as the ends
  // of a stretch ("from First to Second streets").
  "fx-first": {
    spellings: [{ forms: ["1st Street"] }],
    namedAfter: null, namedAfterLink: null, categories: [], sources: [],
    basis: "none", searched: "none", disputed: false, note: null,
    possiblySameAs: null, aliases: []
  },
  "fx-second": {
    spellings: [{ forms: ["2nd Street"] }],
    namedAfter: null, namedAfterLink: null, categories: [], sources: [],
    basis: "none", searched: "none", disputed: false, note: null,
    possiblySameAs: null, aliases: []
  },
  "fx-elm": {
    spellings: [{ forms: ["Elm Street"] }],
    namedAfter: null, namedAfterLink: null, categories: [], sources: [],
    basis: "none", searched: "none", disputed: false, note: null,
    possiblySameAs: null, aliases: []
  }
};

if (typeof module !== "undefined") module.exports = { NAME_ENTITIES };
