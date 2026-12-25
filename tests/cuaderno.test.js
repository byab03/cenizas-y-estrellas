const fs = require("fs");
const path = require("path");

const pbsDir = path.join(__dirname, "../data/pbs");

function loadCuaderno() {
  const text = fs.readFileSync(path.join(pbsDir, "cuaderno_viaje.txt"), "utf8");
  const entries = [];
  text.split(/\r?\n/).forEach(line => {
    line = line.trim();
    if (!line || line.startsWith("#")) return;
    const parts = line.split(",").map(s => s.trim());
    if (parts.length >= 5) {
      entries.push({
        id: parts[0],
        type: parts[1],
        title: parts[2],
        description: parts[3],
        unlockCondition: parts[4]
      });
    }
  });
  return entries;
}

test("Cuaderno de Viaje has quest entries", () => {
  const entries = loadCuaderno();
  const quests = entries.filter(e => e.type === "Quest");
  expect(quests.length).toBeGreaterThanOrEqual(10);
});

test("Cuaderno has 8 Acreedor marks", () => {
  const entries = loadCuaderno();
  const marcas = entries.filter(e => e.type === "Marca");
  expect(marcas.length).toBe(8);
});

test("Cuaderno has 4 flashbacks", () => {
  const entries = loadCuaderno();
  const flashbacks = entries.filter(e => e.type === "Flashback");
  expect(flashbacks.length).toBe(4);
});

test("Each entry has unlock condition", () => {
  const entries = loadCuaderno();
  for (const e of entries) {
    expect(e.unlockCondition.length).toBeGreaterThan(0);
  }
});

test("Quest entries cover all 8 Acreedores + Guardián del Vacío", () => {
  const entries = loadCuaderno();
  const quests = entries.filter(e => e.type === "Quest");
  const titles = quests.map(q => q.title);
  expect(titles.some(t => t.includes("Byron"))).toBe(true);
  expect(titles.some(t => t.includes("Lira"))).toBe(true);
  expect(titles.some(t => t.includes("Mortimer"))).toBe(true);
  expect(titles.some(t => t.includes("Orfeo"))).toBe(true);
  expect(titles.some(t => t.includes("Coralia"))).toBe(true);
  expect(titles.some(t => t.includes("Goran"))).toBe(true);
  expect(titles.some(t => t.includes("Marina"))).toBe(true);
  expect(titles.some(t => t.includes("Vesper"))).toBe(true);
  expect(titles.some(t => t.includes("Guardián del Vacío"))).toBe(true);
});
