#==============================================================================
# ** PBTypes_new — 5 Tipos Nuevos para Pokémon: Cenizas y Estrellas
#------------------------------------------------------------------------------
#  Añade los 5 tipos nuevos (Luz, Espectral, Cristal, Estelar, Oscuro) al
#  sistema de tipos de Pokémon Essentials 21.1 para RPG Maker XP.
#==============================================================================

module PBTypes
  # Nueva matriz de efectividad 5×5 para los tipos nuevos
  # Filas = atacante, Columnas = defensor
  NEW_TYPE_CHART = {
    # Luz
    ["Luz","Siniestro"]=>2, ["Luz","Fantasma"]=>2, ["Luz","Veneno"]=>2, ["Luz","Oscuro"]=>2,
    ["Luz","Planta"]=>0.5, ["Luz","Psíquico"]=>0.5, ["Luz","Acero"]=>0.5,
    # Espectral
    ["Espectral","Psíquico"]=>2, ["Espectral","Hada"]=>2, ["Espectral","Espectral"]=>2,
    ["Espectral","Siniestro"]=>0.5, ["Espectral","Acero"]=>0.5, ["Espectral","Normal"]=>0.5,
    ["Espectral","Psíquico"]=>0.5, ["Espectral","Hada"]=>0.5, ["Espectral","Fantasma"]=>0.5,
    # Cristal
    ["Cristal","Dragón"]=>2, ["Cristal","Volador"]=>2, ["Cristal","Agua"]=>2, ["Cristal","Luz"]=>2,
    ["Cristal","Fuego"]=>0.5, ["Cristal","Lucha"]=>0.5, ["Cristal","Acero"]=>0.5,
    ["Cristal","Dragón"]=>0.5, ["Cristal","Volador"]=>0.5, ["Cristal","Psíquico"]=>0.5,
    # Estelar
    ["Estelar","Dragón"]=>2, ["Estelar","Psíquico"]=>2, ["Estelar","Fantasma"]=>2,
    ["Estelar","Acero"]=>0.5, ["Estelar","Roca"]=>0.5, ["Estelar","Hielo"]=>0.5,
    ["Estelar","Estelar"]=>0.5, ["Estelar","Oscuro"]=>0.5,
    ["Estelar","Psíquico"]=>0.5, ["Estelar","Fantasma"]=>0.5, ["Estelar","Oscuro"]=>0.5,
    # Oscuro
    ["Oscuro","Psíquico"]=>2, ["Oscuro","Hada"]=>2, ["Oscuro","Cristal"]=>2,
    ["Oscuro","Lucha"]=>0.5, ["Oscuro","Acero"]=>0.5, ["Oscuro","Estelar"]=>0.5, ["Oscuro","Oscuro"]=>0.5,
    ["Oscuro","Psíquico"]=>0.5, ["Oscuro","Veneno"]=>0.5, ["Oscuro","Oscuro"]=>0.5, ["Oscuro","Estelar"]=>0.5,
    # Inmunidad
    ["Oscuro","Normal"]=>0
  }.freeze

  # Retorna el multiplicador de efectividad para atacante vs defensor
  def self.newTypeEffectiveness(attackerType, defenderType)
    key = [attackerType, defenderType]
    return NEW_TYPE_CHART[key] if NEW_TYPE_CHART.key?(key)
    1.0
  end

  # Verifica si un tipo es uno de los 5 nuevos
  def self.isNewType?(type)
    ["Luz","Espectral","Cristal","Estelar","Oscuro"].include?(type)
  end

  # Retorna el color del tipo para UI
  def self.typeColor(type)
    case type
    when "Luz"   then Color.new(255, 220, 100)   # Dorado claro
    when "Espectral" then Color.new(180, 200, 220) # Azul pálido
    when "Cristal" then Color.new(150, 230, 230)   # Cian claro
    when "Estelar" then Color.new(130, 80, 180)    # Violeta profundo
    when "Oscuro"  then Color.new(40, 30, 60)      # Negro profundo
    else Color.new(200, 200, 200)
    end
  end
end
