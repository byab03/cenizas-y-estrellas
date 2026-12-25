class SaveLoad {
  constructor() {
    this.saves = {};
  }

  createSave(slotId, playerState) {
    const slot = {
      id: slotId,
      player: JSON.parse(JSON.stringify(playerState)),
      timestamp: new Date().toISOString()
    };
    this.saves[slotId] = slot;
    return slot;
  }

  loadSave(slotId) {
    if (!this.saves[slotId]) return null;
    return JSON.parse(JSON.stringify(this.saves[slotId]));
  }

  listSaves() {
    return Object.values(this.saves).map(s => ({
      id: s.id,
      playerName: s.player.name,
      currentMap: s.player.currentMap,
      timestamp: s.timestamp
    }));
  }

  saveSemiOscuroState(pokemonId, state) {
    if (!this.semiOscuroStates) this.semiOscuroStates = {};
    this.semiOscuroStates[pokemonId] = JSON.parse(JSON.stringify(state));
  }

  loadSemiOscuroState(pokemonId) {
    if (!this.semiOscuroStates) return null;
    return this.semiOscuroStates[pokemonId] ? JSON.parse(JSON.stringify(this.semiOscuroStates[pokemonId])) : null;
  }

  registerPurification(pokemonId, originalType, specialMoveId) {
    if (!this.purifications) this.purifications = {};
    this.purifications[pokemonId] = {
      pokemonId,
      originalType,
      specialMoveId,
      purifiedAt: new Date().toISOString()
    };
  }

  getPurification(pokemonId) {
    if (!this.purifications) return null;
    return this.purifications[pokemonId] || null;
  }
}

module.exports = SaveLoad;
