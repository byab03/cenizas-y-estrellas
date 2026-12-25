const Purification = require("../js/plugins/Veridia_Purificacion");

test("Purification getSpecialMove returns correct move for each type", () => {
  const p = new Purification();
  const fuego = p.getSpecialMove("Fuego");
  expect(fuego.nombre).toBe("Llama del Perdón");
  expect(fuego.tipo).toBe("Luz");
  
  const agua = p.getSpecialMove("Agua");
  expect(agua.nombre).toBe("Marea Celestial");
  expect(agua.tipo).toBe("Estelar");
  
  const planta = p.getSpecialMove("Planta");
  expect(planta.nombre).toBe("Raíz de la Verdad");
  expect(planta.tipo).toBe("Cristal");
});

test("Purification purifyAtAltar requires meter 100", () => {
  const p = new Purification();
  const pokemon = { isSemiOscuro: true, semiOscuroMeter: 50, originalType: "Fuego", type: "Oscuro" };
  const result = p.purifyAtAltar(pokemon);
  expect(result.success).toBe(false);
  expect(result.reason).toBe("Meter not full");
});

test("Purification purifyAtAltar succeeds at meter 100", () => {
  const p = new Purification();
  const pokemon = { isSemiOscuro: true, semiOscuroMeter: 100, originalType: "Fuego", type: "Oscuro" };
  const result = p.purifyAtAltar(pokemon);
  expect(result.success).toBe(true);
  expect(pokemon.isSemiOscuro).toBe(false);
  expect(pokemon.semiOscuroMeter).toBe(0);
  expect(pokemon.type).toBe("Fuego");
  expect(pokemon.specialMove.nombre).toBe("Llama del Perdón");
});

test("Purification purifyWithStone skips meter requirement", () => {
  const p = new Purification();
  const pokemon = { isSemiOscuro: true, semiOscuroMeter: 10, originalType: "Agua", type: "Oscuro" };
  const result = p.purifyWithStone(pokemon);
  expect(result.success).toBe(true);
  expect(pokemon.type).toBe("Agua");
  expect(pokemon.specialMove.nombre).toBe("Marea Celestial");
});

test("Purification purifyWithStone fails if not Semi-Oscuro", () => {
  const p = new Purification();
  const pokemon = { isSemiOscuro: false, semiOscuroMeter: 0, originalType: "Fuego", type: "Fuego" };
  const result = p.purifyWithStone(pokemon);
  expect(result.success).toBe(false);
  expect(result.reason).toBe("Not Semi-Oscuro");
});

test("Purification covers all 18 official types", () => {
  const p = new Purification();
  const types = ["Fuego","Agua","Planta","Eléctrico","Hielo","Lucha","Veneno","Tierra","Volador","Psíquico","Bicho","Roca","Fantasma","Dragón","Siniestro","Hada","Normal","Acero"];
  for (const t of types) {
    const move = p.getSpecialMove(t);
    expect(move).toBeDefined();
    expect(move.nombre).toBeDefined();
    expect(move.tipo).toBeDefined();
  }
});
