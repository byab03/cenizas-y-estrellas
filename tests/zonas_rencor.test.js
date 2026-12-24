const fs = require("fs");
const path = require("path");

const pbsDir = path.join(__dirname, "../data/pbs");

function loadZonasRencor() {
  const text = fs.readFileSync(path.join(pbsDir, "zonas_rencor.txt"), "utf8");
  const zonas = {};
  text.split(/\r?\n/).forEach(line => {
    line = line.trim();
    if (!line || line.startsWith("#")) return;
    const parts = line.split(",").map(s => s.trim());
    if (parts.length >= 3) {
      zonas[parts[0]] = { id: parts[0], name: parts[1], rate: parseFloat(parts[2]) };
    }
  });
  return zonas;
}

function loadEncountersSemiOscuro() {
  const text = fs.readFileSync(path.join(pbsDir, "encounters_semi_oscuro.txt"), "utf8");
  const encounters = {};
  text.split(/\r?\n/).forEach(line => {
    line = line.trim();
    if (!line || line.startsWith("#")) return;
    const parts = line.split(",").map(s => s.trim());
    if (parts.length >= 3) {
      encounters[parts[0]] = { zoneId: parts[0], pokemon: parts[1], rate: parseFloat(parts[2]) };
    }
  });
  return encounters;
}

test("Zonas de Rencor have spawn rates between 5% and 12%", () => {
  const zonas = loadZonasRencor();
  expect(Object.keys(zonas).length).toBeGreaterThan(0);
  for (const [id, z] of Object.entries(zonas)) {
    expect(z.rate).toBeGreaterThanOrEqual(5);
    expect(z.rate).toBeLessThanOrEqual(12);
  }
});

test("Specific zones defined: ZR01 Bosque Espina, ZR02 Mansión Abandonada, ZR03 Faro, ZR04 Mina de Vetro, ZR05 Orfanato", () => {
  const zonas = loadZonasRencor();
  expect(zonas["ZR01"]).toBeDefined();
  expect(zonas["ZR01"].name).toBe("Bosque Espina");
  expect(zonas["ZR02"]).toBeDefined();
  expect(zonas["ZR02"].name).toBe("Mansión Abandonada");
  expect(zonas["ZR03"]).toBeDefined();
  expect(zonas["ZR03"].name).toBe("Faro de Villa Alba");
  expect(zonas["ZR04"]).toBeDefined();
  expect(zonas["ZR04"].name).toBe("Mina de Vetro");
  expect(zonas["ZR05"]).toBeDefined();
  expect(zonas["ZR05"].name).toBe("Orfanato Nepente");
});

test("Semi-Oscuro encounters defined for Zonas de Rencor", () => {
  const encs = loadEncountersSemiOscuro();
  expect(Object.keys(encs).length).toBeGreaterThan(0);
  for (const [id, e] of Object.entries(encs)) {
    expect(e.pokemon).toBeDefined();
    expect(e.rate).toBeGreaterThan(0);
    expect(e.rate).toBeLessThanOrEqual(100);
  }
});

test("Zonas de Rencor rates match GDD: ZR01 8%, ZR02 10%, ZR03 8%, ZR04 10%, ZR05 8%", () => {
  const zonas = loadZonasRencor();
  expect(zonas["ZR01"].rate).toBe(8);
  expect(zonas["ZR02"].rate).toBe(10);
  expect(zonas["ZR03"].rate).toBe(8);
  expect(zonas["ZR04"].rate).toBe(10);
  expect(zonas["ZR05"].rate).toBe(8);
});
