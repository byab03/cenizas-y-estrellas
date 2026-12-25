const fs = require("fs");
const path = require("path");

const pbsDir = path.join(__dirname, "../data/pbs");

function loadMegaEvoluciones() {
  const text = fs.readFileSync(path.join(pbsDir, "megaevoluciones.txt"), "utf8");
  const megas = [];
  text.split(/\r?\n/).forEach(line => {
    line = line.trim();
    if (!line || line.startsWith("#")) return;
    const parts = line.split(",").map(s => s.trim());
    if (parts.length >= 4) {
      megas.push({
        id: parts[0],
        nombre: parts[1],
        pokemonBase: parts[2],
        megaTipo: parts[3],
        habilidadMega: parts[4] || "",
        objetoMega: parts[5] || ""
      });
    }
  });
  return megas;
}

test("Megaevoluciones definidas", () => {
  const megas = loadMegaEvoluciones();
  expect(megas.length).toBeGreaterThan(0);
});

test("Cada mega tiene id, nombre, pokemon base y tipo mega", () => {
  const megas = loadMegaEvoluciones();
  for (const m of megas) {
    expect(m.id).toBeDefined();
    expect(m.nombre).toBeDefined();
    expect(m.pokemonBase).toBeDefined();
    expect(m.megaTipo).toBeDefined();
  }
});

test("Incluye al menos 3 megaevoluciones de tipos nuevos", () => {
  const megas = loadMegaEvoluciones();
  const tiposNuevos = ["Luz","Espectral","Cristal","Estelar","Oscuro"];
  const conTipoNuevo = megas.filter(m => tiposNuevos.some(t => m.megaTipo.includes(t)));
  expect(conTipoNuevo.length).toBeGreaterThanOrEqual(3);
});
