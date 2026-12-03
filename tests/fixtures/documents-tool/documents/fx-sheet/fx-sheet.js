// documents-browser-test fixture: a SHEET with an unconfirmed row. Sheets are
// reviewed in the map tool, so this must not be listed here, only counted.
module.exports = {
  id: "fx-sheet",
  title: "A fixture tract", shortTitle: "Fixture Tract",
  url: "http://fixture.invalid/sheet", scan: null, transcription: null,
  date: { on: "1886" }, form: "drawn", type: "tract-map", attests: "planned-by",
  completeness: "incidental", readBy: "human",
  coverage: [[10, 10], [90, 10], [90, 90], [10, 90]],
  alignment: { image: "documents/fx-sheet/fx-sheet-100dpi.png", dpi: 100,
               points: [{ px: [0, 0], ll: [34.05, -118.25] }, { px: [100, 0], ll: [34.05, -118.249] },
                        { px: [0, 100], ll: [34.049, -118.25] }] },
  sweptFully: false, sweptFor: [],
  rows: [
    { kind: "state", asWritten: "OLD ST", street: "Old Street", from: { px: [10, 50] }, to: { px: [90, 50] },
      name: "fx-old", basis: "alignment", confirmed: false }
  ]
};
