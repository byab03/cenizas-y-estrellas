const fs = require("fs");
const path = require("path");

const pbsDir = path.join(__dirname, "../data/pbs");

function loadMapas() {
  const text = fs.readFileSync(path.join(pbsDir, "mapas_completos.txt"), "utf8");
  const mapas = [];
  text.split(/\r?\n/).forEach(line => {
    line = line.trim();
    if (!line || line.startsWith("#")) return;
    const parts = line.split(",").map(s => s.trim());
    if (parts.length >= 4) {
      mapas.push({
        id: parts[0],
        nombre: parts[1],
        tipo: parts[2],
        conexiones: parts[3]
      });
    }
  });
  return mapas;
}

test("Mapas de Veridia definidos", () => {
  const mapas = loadMapas();
  expect(mapas.length).toBeGreaterThanOrEqual(12);
});

test("Cada mapa tiene id, nombre, tipo y conexiones", () => {
  const mapas = loadMapas();
  for (const m of mapas) {
    expect(m.id).toBeDefined();
    expect(m.nombre).toBeDefined();
    expect(m.tipo).toBeDefined();
    expect(m.conexiones).toBeDefined();
  }
});

test("Incluye todas las zonas principales del GDD (Pueblo Ámbar, Ciudad Leteo, Aldea Ocrida, Villa Alba, Puerto Argento, Pueblo Vetro, Ciudad Nepente, Meseta del Ocaso)", () => {
  const mapas = loadMapas();
  const nombres = mapas.map(m => m.nombre.toLowerCase());
  expect(nombres.some(n => n.includes("ámbar") || n.includes("amar"))).toBe(true);
  expect(nombres.some(n => n.includes("leteo"))).toBe(true);
  expect(nombres.some(n => n.includes("ocrida"))).toBe(true);
  expect(nombres.some(n => n.includes("alba"))).toBe(true);
  expect(nombres.some(n => n.includes("argento"))).toBe(true);
  expect(nombres.some(n => n.includes("vetro"))).toBe(true);
  expect(nombres.some(n => n.includes("nepente"))).toBe(true);
  expect(nombres.some(n => n.includes("ocas") || n.includes("ocaso"))).toBe(true);
});
