#==============================================================================
# ** PBCombatBase — Combate Base con Captura e Integración de Tipos Nuevos
#------------------------------------------------------------------------------
#  Extiende el sistema de combate de Essentials para soportar los 5 tipos
#  nuevos y el modificador de captura de Semi-Oscuros (×0.8).
#==============================================================================

module PBCombatBase
  # Calcula el multiplicador de daño basado en tipos atacante/defensor
  def self.typeEffectivenessMultiplier(attackerType, defenderType)
    mult = 1.0

    # Usar el sistema de tipos nuevos si aplica
    if PBTypes.isNewType?(attackerType) || PBTypes.isNewType?(defenderType)
      mult *= PBTypes.newTypeEffectiveness(attackerType, defenderType)
    end

    mult
  end

  # Calcula la tasa de captura considerando Semi-Oscuro (×0.8 según GDD)
  def self.captureRateModifier(pokemon, ballRate, statusBonus)
    rate = ballRate.to_f
    rate *= statusBonus if statusBonus > 0

    # Semi-Oscuros tienen tasa de captura reducida (multiplicador 0.8)
    rate *= 0.8 if pokemon.isSemiOscuro

    rate
  end

  # Determina si un movimiento puede ser usado por un Pokémon Semi-Oscuro
  # (Solo 4 movimientos Oscuros fijos según GDD)
  def self.validMoveForSemiOscuro?(move)
    darkMoves = [
      "Tinieblas", "Pulso Umbrío", "Garra Sombra", "Onda de Rencor",
      "Puño del Vacío", "Niebla Abisal", "Auto-Rencor", "Venganza Umbría"
    ]
    darkMoves.include?(move)
  end

  # Retorna los 4 movimientos oscuros asignados a un Pokémon Semi-Oscuro
  def self.assignDarkMoves(pokemon)
    pool = [
      "Tinieblas", "Pulso Umbrío", "Garra Sombra", "Onda de Rencor",
      "Puño del Vacío", "Niebla Abisal", "Auto-Rencor", "Venganza Umbría"
    ]
    pool.sort_by { rand }.first(4)
  end
end
