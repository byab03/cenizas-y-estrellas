const fs = require("fs");
const path = require("path");

const pbsDir = path.join(__dirname, "../data/pbs");

function loadMusica() {
  const text = fs.readFileSync(path.join(pbsDir, "musica.txt"), "utf8");
  const pistas = [];
  text.split(/\r?\n/).forEach(line => {
    line = line.trim();
    if (!line || line.startsWith("#")) return;
    const parts = line.split(",").map(s => s.trim());
    if (parts.length >= 3) {
      pistas.push({ id: parts[0], nombre: parts[1], tipo: parts[2], ubicacion: parts[3] || "" });
    }
  });
  return pistas;
}

test("Música de Veridia definida", () => {
  const pistas = loadMusica();
  expect(pistas.length).toBeGreaterThanOrEqual(8);
});

test("Cada pista tiene id, nombre y tipo", () => {
  const pistas = loadMusica();
  for (const p of pistas) {
    expect(p.id).toBeDefined();
    expect(p.nombre).toBeDefined();
    expect(p.tipo).toBeDefined();
  }
});

test("Incluye temas para pueblo, ruta, ciudad, cueva, jefe", () => {
  const pistas = loadMusica();
  const tipos = pistas.map(p => p.tipo);
  expect(tipos).toContain("pueblo");
  expect(tipos).toContain("ruta");
  expect(tipos).toContain("ciudad");
  expect(tipos).toContain("cueva");
  expect(tipos).toContain("jefe");
});
