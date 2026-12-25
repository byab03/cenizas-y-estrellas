const SaveLoad = require("../js/plugins/Veridia_SaveLoad");

test("SaveLoad createSave stores player state", () => {
  const sl = new SaveLoad();
  const player = { name: "Eirik", hp: 120, fury: 45, currentMap: "midgard_01" };
  const slot = sl.createSave("slot1", player);
  expect(slot).toBeDefined();
  expect(slot.player.name).toBe("Eirik");
  expect(slot.timestamp).toBeDefined();
});

test("SaveLoad save and load round-trip", () => {
  const sl = new SaveLoad();
  const player = { name: "Sigrid", hp: 100, fury: 0, currentMap: "bosque_espina" };
  sl.createSave("slot1", player);
  const loaded = sl.loadSave("slot1");
  expect(loaded).toBeDefined();
  expect(loaded.player.name).toBe("Sigrid");
  expect(loaded.player.currentMap).toBe("bosque_espina");
});

test("SaveLoad listSaves returns all slots", () => {
  const sl = new SaveLoad();
  sl.createSave("slot1", { name: "Eirik", hp: 100, fury: 0, currentMap: "mapa1" });
  sl.createSave("slot2", { name: "Fenja", hp: 90, fury: 10, currentMap: "mapa2" });
  const slots = sl.listSaves();
  expect(slots.length).toBe(2);
  expect(slots[0].id).toBe("slot1");
  expect(slots[1].id).toBe("slot2");
});

test("SaveLoad loadSave returns null for nonexistent slot", () => {
  const sl = new SaveLoad();
  expect(sl.loadSave("nonexistent")).toBeNull();
});

test("SaveLoad saveSemiOscuroState and loadSemiOscuroState", () => {
  const sl = new SaveLoad();
  const state = { isSemiOscuro: true, meter: 75, darkMoves: ["Tinieblas", "Garra Sombra"] };
  sl.saveSemiOscuroState("pkm_001", state);
  const loaded = sl.loadSemiOscuroState("pkm_001");
  expect(loaded).toBeDefined();
  expect(loaded.isSemiOscuro).toBe(true);
  expect(loaded.meter).toBe(75);
});

test("SaveLoad registerPurification and getPurification", () => {
  const sl = new SaveLoad();
  sl.registerPurification("pkm_001", "Fuego", "llama_perdon");
  const purif = sl.getPurification("pkm_001");
  expect(purif).toBeDefined();
  expect(purif.originalType).toBe("Fuego");
  expect(purif.specialMoveId).toBe("llama_perdon");
});
