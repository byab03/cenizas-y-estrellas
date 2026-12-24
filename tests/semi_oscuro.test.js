const SemiOscuro = require("../js/plugins/Valholl_SemiOscuro");

test("Semi-Oscuro getDarkMoves returns 4 moves from pool of 8", () => {
  const so = new SemiOscuro();
  const moves = so.getDarkMoves(4);
  expect(moves.length).toBe(4);
  // All moves should be from the pool
  const pool = new Set(so.getDarkMoves(8));
  for (const m of moves) {
    expect(pool.has(m)).toBe(true);
  }
});

test("Semi-Oscuro getDarkMoves has no repetition", () => {
  const so = new SemiOscuro();
  const moves = so.getDarkMoves(4);
  const unique = new Set(moves);
  expect(unique.size).toBe(4);
});

test("Semi-Oscuro addMeter fills up to 100", () => {
  const so = new SemiOscuro();
  const pokemon = { semiOscuroMeter: 0 };
  so.addMeter(pokemon, 50);
  expect(pokemon.semiOscuroMeter).toBe(50);
  so.addMeter(pokemon, 60);
  expect(pokemon.semiOscuroMeter).toBe(100);
});

test("Semi-Oscuro isPurifiable returns true at meter 100", () => {
  const so = new SemiOscuro();
  const pokemon = { semiOscuroMeter: 100 };
  expect(so.isPurifiable(pokemon)).toBe(true);
});

test("Semi-Oscuro isPurifiable returns false below 100", () => {
  const so = new SemiOscuro();
  const pokemon = { semiOscuroMeter: 99 };
  expect(so.isPurifiable(pokemon)).toBe(false);
});

test("Semi-Oscuro setSemiOscuro marks pokemon", () => {
  const so = new SemiOscuro();
  const pokemon = {};
  so.setSemiOscuro(pokemon);
  expect(pokemon.isSemiOscuro).toBe(true);
  expect(pokemon.semiOscuroMeter).toBeDefined();
});
