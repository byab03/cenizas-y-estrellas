#==============================================================================
# ** PBZonasRencor — Sistema de Zonas de Rencor y Spawn de Semi-Oscuros
#------------------------------------------------------------------------------
#  Gestiona las zonas donde aparecen Pokémon Semi-Oscuros con tasas del 5-12%.
#==============================================================================

module PBZonasRencor
  # Datos de zonas de rencor: zone_id => spawn_rate %
  ZONA_RENCOR_DATA = {
    "ZR01" => 8,   # Bosque Espina
    "ZR02" => 10,  # Mansión Abandonada
    "ZR03" => 8,   # Faro de Villa Alba
    "ZR04" => 10,  # Mina de Vetro
    "ZR05" => 8,   # Orfanato Nepente
    "ZR06" => 5,   # Cueva del Origen
    "ZR07" => 12   # Fosa Abisal
  }.freeze

  # Retorna la tasa de spawn para una zona dada
  def self.spawnRate(zoneId)
    ZONA_RENCOR_DATA[zoneId] || 0
  end

  # Determina si debe aparecer un Pokémon Semi-Oscuro en esta zona
  def self.shouldSpawnSemiOscuro?(zoneId)
    rate = spawnRate(zoneId)
    return false if rate <= 0
    rand(100) < rate
  end

  # Retorna todas las zonas de rencor definidas
  def self.allZones
    ZONA_RENCOR_DATA.keys
  end

  # Retorna el nombre de la zona
  def self.zoneName(zoneId)
    names = {
      "ZR01" => "Bosque Espina",
      "ZR02" => "Mansión Abandonada",
      "ZR03" => "Faro de Villa Alba",
      "ZR04" => "Mina de Vetro",
      "ZR05" => "Orfanato Nepente",
      "ZR06" => "Cueva del Origen",
      "ZR07" => "Fosa Abisal"
    }
    names[zoneId] || zoneId
  end
end
