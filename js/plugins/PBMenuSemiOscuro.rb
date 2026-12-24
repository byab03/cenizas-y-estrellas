#==============================================================================
# ** PBMenuSemiOscuro — UI de Furia/Medidor de Purificación
#------------------------------------------------------------------------------
#  Muestra el medidor de purificación de Pokémon Semi-Oscuros en el menú de
#  combate y en el menú principal.
#==============================================================================

module PBMenuSemiOscuro
  # Umbrales de color para el medidor
  COLOR_NORMAL   = Color.new(100, 200, 100)   # Verde: 0-49
  COLOR_ADVERTENCIA = Color.new(220, 180, 50) # Ámbar: 50-99
  COLOR_CRITICO  = Color.new(210, 160, 0)     # Dorado: 100

  # Retorna el porcentaje de purificación (0-100)
  def self.furyPct(pokemon)
    return 0 unless pokemon.isSemiOscuro
    [0, [100, (pokemon.semiOscuroMeter || 0)].min].max
  end

  # Retorna el color del medidor según el nivel
  def self.furyColor(pokemon)
    pct = furyPct(pokemon)
    return COLOR_NORMAL if pct < 50
    return COLOR_ADVERTENCIA if pct < 100
    COLOR_CRITICO
  end

  # Texto de la barra: "XX/100"
  def self.barText(pokemon)
    return "0/100" unless pokemon.isSemiOscuro
    "#{furyPct(pokemon)}/100"
  end

  # ¿Debe mostrarse la barra? (solo si tiene furia > 0)
  def self.isVisible(pokemon)
    return false unless pokemon.isSemiOscuro
    (pokemon.semiOscuroMeter || 0) > 0
  end

  # Opciones de purificación disponibles
  def self.purificationOptions(pokemon)
    return [] unless pokemon.isSemiOscuro
    options = []
    options[:altar] = true if (pokemon.semiOscuroMeter || 0) >= 100
    options[:piedra] = true  # Siempre disponible si tiene Piedra de la Verdad
    options
  end
end
