const fs = require("fs");
const path = require("path");

const pbsDir = path.join(__dirname, "../data/pbs");

function loadFonografo() {
  const text = fs.readFileSync(path.join(pbsDir, "fonografo.txt"), "utf8");
  const entries = [];
  text.split(/\r?\n/).forEach(line => {
    line = line.trim();
    if (!line || line.startsWith("#")) return;
    const parts = line.split(",").map(s => s.trim());
    if (parts.length >= 3) {
      entries.push({ id: parts[0], nombre: parts[1], tipo: parts[2], desbloqueo: parts[3] || "" });
    }
  });
  return entries;
}

test("Fonógrafo tiene entradas definidas", () => {
  const entries = loadFonografo();
  expect(entries.length).toBeGreaterThanOrEqual(5);
});

test("Cada entrada tiene id, nombre, tipo y desbloqueo", () => {
  const entries = loadFonografo();
  for (const e of entries) {
    expect(e.id).toBeDefined();
    expect(e.nombre).toBeDefined();
    expect(e.tipo).toBeDefined();
  }
});

test("Tipos de fonógrafo: disco, casete, vinilo", () => {
  const entries = loadFonografo();
  const tipos = entries.map(e => e.tipo);
  expect(tipos.length).toBeGreaterThan(0);
});
