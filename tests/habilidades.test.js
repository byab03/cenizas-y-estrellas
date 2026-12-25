const fs = require("fs");
const path = require("path");

const pbsDir = path.join(__dirname, "../data/pbs");

function loadHabilidades() {
  const text = fs.readFileSync(path.join(pbsDir, "habilidades.txt"), "utf8");
  const habilidades = [];
  text.split(/\r?\n/).forEach(line => {
    line = line.trim();
    if (!line || line.startsWith("#")) return;
    const parts = line.split(",").map(s => s.trim());
    if (parts.length >= 5) {
      habilidades.push({
        id: parts[0],
        nombre: parts[1],
        tipo: parts[2],
        categoria: parts[3],
        poder: parts[4],
        precision: parts[5] || "100",
        pp: parts[6] || "10"
      });
    }
  });
  return habilidades;
}

test("10 habilidades nuevas definidas", () => {
  const habs = loadHabilidades();
  expect(habs.length).toBe(10);
});

test("Cada habilidad tiene id, nombre, tipo, categoria y poder", () => {
  const habs = loadHabilidades();
  for (const h of habs) {
    expect(h.id).toBeDefined();
    expect(h.nombre).toBeDefined();
    expect(h.tipo).toBeDefined();
    expect(h.categoria).toBeDefined();
    expect(h.poder).toBeDefined();
  }
});

test("Habilidades cubren los 5 tipos nuevos", () => {
  const habs = loadHabilidades();
  const tipos = habs.map(h => h.tipo);
  expect(tipos).toContain("Luz");
  expect(tipos).toContain("Espectral");
  expect(tipos).toContain("Cristal");
  expect(tipos).toContain("Estelar");
  expect(tipos).toContain("Oscuro");
});

test("Cada habilidad tiene potencia numérica válida (0 para estado)", () => {
  const habs = loadHabilidades();
  for (const h of habs) {
    const poder = parseFloat(h.poder);
    expect(poder).toBeGreaterThanOrEqual(0);
  }
});
