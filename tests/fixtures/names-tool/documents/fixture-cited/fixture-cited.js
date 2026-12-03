// names-browser-test fixture: a sheet that an entity cites but that does NOT
// letter it. names-browser-test copies this into its throwaway project copy.
module.exports = {
  id: "fixture-cited",
  title: "Fixture sheet A", shortTitle: "Fixture sheet A",
  url: "http://fixture.invalid/sheet-a",
  date: { on: "1884" }, type: "tract-map", attests: "planned-by",
  // One row, for no entity. A sheet with NO rows letters nothing, and citing
  // one is not flagged (2026-12-02); this one has been read and does not show
  // the name, which is the case the warning is for. The row names nobody, so
  // it adds to no entity's document count.
  rows: [
    { kind: "unnamed", street: "Fixture Street", confirmed: true }
  ]
};
