const fs = require("fs");
const path = require("path");

const pbsDir = path.join(__dirname, "../data/pbs");

function loadClimas() {
  const text = fs.readFileSync(path.join(pbsDir, "climas.txt"), "utf8");
  const climas = [];
  text.split(/\r?\n/).forEach(line => {
    line = line.trim();
    if (!line || line.startsWith("#")) return;
    const parts = line.split(",").map(s => s.trim());
    if (parts.length >= 4) {
      climas.push({
        id: parts[0],
        nombre: parts[1],
        tipo: parts[2],
        efecto: parts[3]
      });
    }
  });
  return climas;
}

test("4 climas nuevos definidos", () => {
  const climas = loadClimas();
  expect(climas.length).toBe(4);
});

test("Cada clima tiene id, nombre, tipo y efecto", () => {
  const climas = loadClimas();
  for (const c of climas) {
    expect(c.id).toBeDefined();
    expect(c.nombre).toBeDefined();
    expect(c.tipo).toBeDefined();
    expect(c.efecto).toBeDefined();
  }
});

test("Tipos de clima válidos: niebla, tormenta, nieve, soleado_extremo", () => {
  const climas = loadClimas();
  const tipos = climas.map(c => c.tipo);
  expect(tipos).toContain("niebla");
  expect(tipos).toContain("tormenta");
  expect(tipos).toContain("nieve");
  expect(tipos).toContain("soleado_extremo");
});
