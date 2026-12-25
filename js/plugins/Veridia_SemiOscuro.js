class SemiOscuro {
  constructor() {
    this.pool = [
      "Tinieblas", "Pulso Umbrío", "Garra Sombra", "Onda de Rencor",
      "Puño del Vacío", "Niebla Abisal", "Auto-Rencor", "Venganza Umbría"
    ];
  }

  getDarkMoves(count = 4) {
    const shuffled = [...this.pool].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  }

  addMeter(pokemon, points) {
    pokemon.semiOscuroMeter = Math.min(100, (pokemon.semiOscuroMeter || 0) + points);
  }

  isPurifiable(pokemon) {
    return (pokemon.semiOscuroMeter || 0) >= 100;
  }

  isSemiOscuro(pokemon) {
    return pokemon.isSemiOscuro === true;
  }

  setSemiOscuro(pokemon, value = true) {
    pokemon.isSemiOscuro = value;
    if (value) {
      pokemon.semiOscuroMeter = pokemon.semiOscuroMeter || 0;
    }
  }

  getMeter(pokemon) {
    return pokemon.semiOscuroMeter || 0;
  }
}

module.exports = SemiOscuro;
