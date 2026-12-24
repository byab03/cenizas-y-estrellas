class Purification {
  constructor() {
    this.specialMoves = {
      Fuego: { id: "llama_perdon", nombre: "Llama del Perdón", tipo: "Luz", categoria: "Especial", poder: 95, precision: 100, pp: 10 },
      Agua: { id: "marea_celestial", nombre: "Marea Celestial", tipo: "Estelar", categoria: "Especial", poder: 85, precision: 100, pp: 10 },
      Planta: { id: "raiz_verdad", nombre: "Raíz de la Verdad", tipo: "Cristal", categoria: "Físico", poder: 80, precision: 100, pp: 15 },
      Eléctrico: { id: "relampago_alba", nombre: "Relámpago del Alba", tipo: "Luz", categoria: "Especial", poder: 90, precision: 100, pp: 10 },
      Hielo: { id: "velo_silencio", nombre: "Velo del Silencio", tipo: "Oscuro", categoria: "Estado", poder: null, precision: null, pp: 10 },
      Lucha: { id: "puño_perdon", nombre: "Puño del Perdón", tipo: "Luz", categoria: "Físico", poder: 85, precision: 100, pp: 10 },
      Veneno: { id: "niebla_olvido", nombre: "Niebla del Olvido", tipo: "Espectral", categoria: "Estado", poder: null, precision: 90, pp: 10 },
      Tierra: { id: "cristalizacion", nombre: "Cristalización", tipo: "Cristal", categoria: "Físico", poder: 90, precision: 100, pp: 10 },
      Volador: { id: "canto_alba", nombre: "Canto del Alba", tipo: "Estelar", categoria: "Especial", poder: 100, precision: 100, pp: 5 },
      Psíquico: { id: "recuerdo_estrelar", nombre: "Recuerdo Estelar", tipo: "Estelar", categoria: "Especial", poder: 80, precision: 100, pp: 10 },
      Bicho: { id: "danza_eclipse", nombre: "Danza del Eclipse", tipo: "Oscuro", categoria: "Estado", poder: null, precision: null, pp: 5 },
      Roca: { id: "fragmentacion", nombre: "Fragmentación", tipo: "Cristal", categoria: "Físico", poder: 80, precision: 100, pp: 15 },
      Fantasma: { id: "eco_pasado", nombre: "Eco del Pasado", tipo: "Espectral", categoria: "Especial", poder: 80, precision: 100, pp: 10 },
      Dragón: { id: "graviton", nombre: "Gravitón", tipo: "Estelar", categoria: "Especial", poder: 80, precision: 100, pp: 5 },
      Siniestro: { id: "venganza_umbria", nombre: "Venganza Umbría", tipo: "Oscuro", categoria: "Físico", poder: 100, precision: 100, pp: 5 },
      Hada: { id: "gracia_matinal", nombre: "Gracia Matinal", tipo: "Luz", categoria: "Estado", poder: null, precision: null, pp: 5 },
      Normal: { id: "vínculo_estrelar", nombre: "Vínculo Estelar", tipo: "Estelar", categoria: "Estado", poder: null, precision: null, pp: 5 },
      Acero: { id: "muro_prisma", nombre: "Muro Prisma", tipo: "Cristal", categoria: "Estado", poder: null, precision: null, pp: 10 }
    };
  }

  getSpecialMove(originalType) {
    return this.specialMoves[originalType] || null;
  }

  purifyAtAltar(pokemon) {
    if (!pokemon.isSemiOscuro) return { success: false, reason: "Not Semi-Oscuro" };
    if ((pokemon.semiOscuroMeter || 0) < 100) return { success: false, reason: "Meter not full" };
    pokemon.isSemiOscuro = false;
    pokemon.semiOscuroMeter = 0;
    pokemon.type = pokemon.originalType;
    const specialMove = this.getSpecialMove(pokemon.originalType);
    if (specialMove) {
      pokemon.specialMove = specialMove;
    }
    return { success: true, pokemon };
  }

  purifyWithStone(pokemon) {
    if (!pokemon.isSemiOscuro) return { success: false, reason: "Not Semi-Oscuro" };
    pokemon.isSemiOscuro = false;
    pokemon.semiOscuroMeter = 0;
    pokemon.type = pokemon.originalType;
    const specialMove = this.getSpecialMove(pokemon.originalType);
    if (specialMove) {
      pokemon.specialMove = specialMove;
    }
    return { success: true, pokemon };
  }
}

module.exports = Purification;
