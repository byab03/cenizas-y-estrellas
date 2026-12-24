const fs = require("fs");
const path = require("path");

const pbsDir = path.join(__dirname, "../data/pbs");

function loadEncounters() {
  const text = fs.readFileSync(path.join(pbsDir, "encounters_routes.txt"), "utf8");
  const encounters = [];
  text.split(/\r?\n/).forEach(line => {
    line = line.trim();
    if (!line || line.startsWith("#")) return;
    const parts = line.split(",").map(s => s.trim());
    if (parts.length >= 6) {
      encounters.push({
        zoneId: parts[0],
        zoneName: parts[1],
        pokemon: parts[2],
        levelMin: parseInt(parts[3]),
        levelMax: parseInt(parts[4]),
        rate: parseFloat(parts[5]),
        isSemiOscuro: parts[6] === "true"
      });
    }
  });
  return encounters;
}

test("Encounters routes have all routes RUT01-RUT09", () => {
  const encs = loadEncounters();
  const zones = [...new Set(encs.map(e => e.zoneId))];
  expect(zones).toContain("RUT01");
  expect(zones).toContain("RUT02");
  expect(zones).toContain("RUT03");
  expect(zones).toContain("RUT04");
  expect(zones).toContain("RUT05");
  expect(zones).toContain("RUT06");
  expect(zones).toContain("RUT07");
  expect(zones).toContain("RUT08");
  expect(zones).toContain("RUT09");
});

test("Each route has at least 3 encounters", () => {
  const encs = loadEncounters();
  const zoneCounts = {};
  for (const e of encs) {
    zoneCounts[e.zoneId] = (zoneCounts[e.zoneId] || 0) + 1;
  }
  for (const [zone, count] of Object.entries(zoneCounts)) {
    expect(count).toBeGreaterThanOrEqual(3);
  }
});

test("Semi-Oscuro encounters have isSemiOscuro=true", () => {
  const encs = loadEncounters();
  const semiOscuros = encs.filter(e => e.isSemiOscuro);
  expect(semiOscuros.length).toBeGreaterThan(0);
  for (const e of semiOscuros) {
    expect(e.pokemon.includes("SemiOscuro")).toBe(true);
  }
});

test("Levels are within reasonable ranges per route", () => {
  const encs = loadEncounters();
  for (const e of encs) {
    expect(e.levelMin).toBeGreaterThanOrEqual(2);
    expect(e.levelMax).toBeLessThanOrEqual(54);
    expect(e.levelMax).toBeGreaterThanOrEqual(e.levelMin);
  }
});
