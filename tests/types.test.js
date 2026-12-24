const fs = require("fs");
const path = require("path");

const pbsDir = path.join(__dirname, "../data/pbs");

function loadTypes() {
  const typesText = fs.readFileSync(path.join(pbsDir, "types.txt"), "utf8");
  const effText = fs.readFileSync(path.join(pbsDir, "type_effectiveness.txt"), "utf8");
  
  const types = {};
  typesText.split(/\r?\n/).forEach(line => {
    line = line.trim();
    if (!line || line.startsWith("#")) return;
    const parts = line.split(",").map(s => s.trim());
    if (parts.length >= 3) {
      types[parts[1]] = { id: parseInt(parts[0]), name: parts[1], internal: parts[2] };
    }
  });
  
  const effectiveness = {};
  effText.split(/\r?\n/).forEach(line => {
    line = line.trim();
    if (!line || line.startsWith("#")) return;
    const parts = line.split(",").map(s => s.trim());
    if (parts.length >= 3) {
      effectiveness[[parts[0], parts[1]]] = parseFloat(parts[2]);
    }
  });
  
  return { types, effectiveness };
}

test("5 new types are defined in PBS", () => {
  const { types } = loadTypes();
  expect(types.Luz).toBeDefined();
  expect(types.Espectral).toBeDefined();
  expect(types.Cristal).toBeDefined();
  expect(types.Estelar).toBeDefined();
  expect(types.Oscuro).toBeDefined();
});

test("Luz is super effective vs Siniestro, Fantasma, Veneno, Oscuro", () => {
  const { effectiveness } = loadTypes();
  expect(effectiveness[["Luz", "Siniestro"]]).toBe(2);
  expect(effectiveness[["Luz", "Fantasma"]]).toBe(2);
  expect(effectiveness[["Luz", "Veneno"]]).toBe(2);
  expect(effectiveness[["Luz", "Oscuro"]]).toBe(2);
});

test("Espectral is super effective vs Psíquico, Hada, Espectral", () => {
  const { effectiveness } = loadTypes();
  expect(effectiveness[["Espectral", "Psíquico"]]).toBe(2);
  expect(effectiveness[["Espectral", "Hada"]]).toBe(2);
  expect(effectiveness[["Espectral", "Espectral"]]).toBe(2);
});

test("Cristal is super effective vs Dragón, Volador, Agua, Luz", () => {
  const { effectiveness } = loadTypes();
  expect(effectiveness[["Cristal", "Dragón"]]).toBe(2);
  expect(effectiveness[["Cristal", "Volador"]]).toBe(2);
  expect(effectiveness[["Cristal", "Agua"]]).toBe(2);
  expect(effectiveness[["Cristal", "Luz"]]).toBe(2);
});

test("Estelar is super effective vs Dragón, Psíquico, Fantasma", () => {
  const { effectiveness } = loadTypes();
  expect(effectiveness[["Estelar", "Dragón"]]).toBe(2);
  expect(effectiveness[["Estelar", "Psíquico"]]).toBe(2);
  expect(effectiveness[["Estelar", "Fantasma"]]).toBe(2);
});

test("Oscuro is super effective vs Psíquico, Hada, Cristal", () => {
  const { effectiveness } = loadTypes();
  expect(effectiveness[["Oscuro", "Psíquico"]]).toBe(2);
  expect(effectiveness[["Oscuro", "Hada"]]).toBe(2);
  expect(effectiveness[["Oscuro", "Cristal"]]).toBe(2);
});

test("Triangle: Oscuro > Cristal > Luz > Oscuro", () => {
  const { effectiveness } = loadTypes();
  expect(effectiveness[["Oscuro", "Cristal"]]).toBe(2);
  expect(effectiveness[["Cristal", "Luz"]]).toBe(2);
  expect(effectiveness[["Luz", "Oscuro"]]).toBe(2);
});

test("Symmetric self-interactions", () => {
  const { effectiveness } = loadTypes();
  expect(effectiveness[["Espectral", "Espectral"]]).toBe(2);
  expect(effectiveness[["Estelar", "Estelar"]]).toBe(0.5);
  expect(effectiveness[["Oscuro", "Oscuro"]]).toBe(0.5);
  expect(effectiveness[["Estelar", "Oscuro"]]).toBe(0.5);
  expect(effectiveness[["Oscuro", "Estelar"]]).toBe(0.5);
});
