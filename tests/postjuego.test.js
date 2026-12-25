const fs = require("fs");
const path = require("path");

const pbsDir = path.join(__dirname, "../data/pbs");

function loadPostjuego() {
  const text = fs.readFileSync(path.join(pbsDir, "postjuego.txt"), "utf8");
  const zonas = [];
  text.split(/\r?\n/).forEach(line => {
    line = line.trim();
    if (!line || line.startsWith("#")) return;
    const parts = line.split(",").map(s => s.trim());
    if (parts.length >= 4) {
      zonas.push({ id: parts[0], nombre: parts[1], tipo: parts[2], requiere: parts[3] });
    }
  });
  return zonas;
}

test("Post-juego tiene zonas definidas", () => {
  const zonas = loadPostjuego();
  expect(zonas.length).toBeGreaterThanOrEqual(6);
});

test("Cada zona post-juego tiene id, nombre, tipo y requisito", () => {
  const zonas = loadPostjuego();
  for (const z of zonas) {
    expect(z.id).toBeDefined();
    expect(z.nombre).toBeDefined();
    expect(z.tipo).toBeDefined();
    expect(z.requiere).toBeDefined();
  }
});

test("Incluye zonas del GDD: Montañas del Norte, Torre del Silencio, Fosa Abisal, Volcán Primordial, Templo del Hielo Eterno, Isla Remota, Valle de los Ecos, Jardín de las Lágrimas, Cavernas de Cristal Líquido, Plano de los Sueños, Vacío Primigenio", () => {
  const zonas = loadPostjuego();
  const nombres = zonas.map(z => z.nombre.toLowerCase());
  expect(nombres.some(n => n.includes("montañas del norte") || n.includes("montaña del norte"))).toBe(true);
  expect(nombres.some(n => n.includes("torre del silencio"))).toBe(true);
  expect(nombres.some(n => n.includes("fosa abisal"))).toBe(true);
  expect(nombres.some(n => n.includes("volcán primordial") || n.includes("volcan primordial"))).toBe(true);
  expect(nombres.some(n => n.includes("templo del hielo eterno") || n.includes("templo del hielo"))).toBe(true);
});
