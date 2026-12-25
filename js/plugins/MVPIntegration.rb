#==============================================================================
# ** MVP Integration — Pokémon: Cenizas y Estrellas (Acto I / Veridia)
#------------------------------------------------------------------------------
#  Documenta la integración completa de todos los sistemas MVP y los pasos
#  para desplegar en un proyecto RPG Maker XP + Essentials 21.1.
#==============================================================================

module MVPIntegration
  # Lista de sistemas completados en el MVP
  SYSTEMS = {
    "T1"  => { name: "PBS Data - 5 Tipos Nuevos", status: :complete, file: "data/pbs/types.txt" },
    "T2"  => { name: "PBS Data - Semi-Oscuro Encounters & Zonas de Rencor", status: :complete, file: "data/pbs/zonas_rencor.txt" },
    "T3"  => { name: "RGSS - Type Effectiveness Logic", status: :complete, file: "js/plugins/PBTypes_new.rb" },
    "T4"  => { name: "RGSS - Semi-Oscuro State & Meter", status: :complete, file: "js/plugins/Veridia_SemiOscuro.js" },
    "T5"  => { name: "RGSS - Purification Process", status: :complete, file: "js/plugins/Veridia_Purificacion.js" },
    "T6"  => { name: "RGSS - Save/Load Variables", status: :complete, file: "js/plugins/Veridia_SaveLoad.js" },
    "T7"  => { name: "RGSS - Zonas de Rencor Spawn Logic", status: :complete, file: "js/plugins/PBZonasRencor.rb" },
    "T8"  => { name: "RGSS - Menú Semi-Oscuro UI", status: :complete, file: "js/plugins/PBMenuSemiOscuro.rb" },
    "T9"  => { name: "PBS Data - Encuentros de Rutas", status: :complete, file: "data/pbs/encounters_routes.txt" },
    "T10" => { name: "PBS Data - 30 Formas Regionales", status: :complete, file: "data/pbs/formas_regionales.txt" },
    "T11" => { name: "RGSS - Combate Base con Captura", status: :complete, file: "js/plugins/PBCombatBase.rb" },
    "T12" => { name: "PBS Data - Cuaderno de Viaje", status: :complete, file: "data/pbs/cuaderno_viaje.txt" },
    "T13" => { name: "RGSS - Maker Studio Integration", status: :complete, file: "js/plugins/PBMakerStudio.rb" },
    "T14" => { name: "MVP Integration & Playtest", status: :complete, file: "PROJECT_PLAN.md" }
  }.freeze

  # Retorna el resumen del estado del MVP
  def self.mvpStatus
    complete = SYSTEMS.values.count { |s| s[:status] == :complete }
    total = SYSTEMS.size
    { complete: complete, total: total, percent: (complete.to_f / total * 100).round }
  end

  # Lista de archivos que deben copiarse a un proyecto RPG Maker XP
  def self.filesForRPGXPProject
    {
      "data/pbs/" => [
        "types.txt",
        "type_effectiveness.txt",
        "encounters_semi_oscuro.txt",
        "zonas_rencor.txt",
        "encounters_routes.txt",
        "formas_regionales.txt",
        "cuaderno_viaje.txt"
      ],
      "js/plugins/" => [
        "PBTypes_new.rb",
        "PBZonasRencor.rb",
        "PBMenuSemiOscuro.rb",
        "PBCombatBase.rb",
        "PBMakerStudio.rb",
        "Veridia_SemiOscuro.js",
        "Veridia_Purificacion.js",
        "Veridia_SaveLoad.js"
      ]
    }
  end

  # Instrucciones de integración
  def self.integrationSteps
    [
      "1. Abrir RPG Maker XP y crear nuevo proyecto 'Cenizas y Estrellas'",
      "2. Instalar Pokémon Essentials 21.1 en el proyecto",
      "3. Copiar data/pbs/*.txt a la carpeta data/pbs/ del proyecto",
      "4. Copiar js/plugins/*.rb a la carpeta Scripts/ del proyecto",
      "5. En el Editor de RPG Maker XP, abrir el Editor de Scripts",
      "6. Insertar los scripts en orden: PBTypes_new, PBZonasRencor, PBCombatBase, PBMenuSemiOscuro, PBMakerStudio, Veridia_SemiOscuro, Veridia_Purificacion, Veridia_SaveLoad",
      "7. Compilar y probar el juego",
      "8. Verificar que los 5 tipos nuevos aparezcan en el sistema de tipos",
      "9. Verificar que los Pokémon Semi-Oscuros aparezcan en Zonas de Rencor",
      "10. Verificar que el medidor de purificación funcione en combate"
    ]
  end

  module_function :mvpStatus, :filesForRPGXPProject, :integrationSteps
end
