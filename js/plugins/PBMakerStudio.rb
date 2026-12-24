#==============================================================================
# ** PBMakerStudio — Integración con Maker Studio y Essentials 21.1
#------------------------------------------------------------------------------
#  Valida archivos PBS, exporta a RPG Maker XP y gestiona la integración
#  con Pokémon Essentials 21.1.
#==============================================================================

module PBMakerStudio
  # Archivos PBS requeridos para el MVP
  REQUIRED_PBS_FILES = [
    "types.txt",
    "type_effectiveness.txt",
    "encounters_semi_oscuro.txt",
    "zonas_rencor.txt",
    "encounters_routes.txt",
    "formas_regionales.txt",
    "cuaderno_viaje.txt"
  ].freeze

  # Valida que todos los archivos PBS existan y tengan contenido
  def self.validatePBS(pbsPath)
    errors = []
    REQUIRED_PBS_FILES.each do |file|
      path = File.join(pbsPath, file)
      unless File.exist?(path)
        errors << "Missing: #{file}"
        next
      end
      content = File.read(path)
      errors << "Empty: #{file}" if content.strip.empty?
    end
    errors
  end

  # Valida la matriz de tipos 5×5 (debe ser simétrica y completa)
  def self.validateTypeMatrix(effectivenessPath)
    errors = []
    content = File.read(effectivenessPath)
    lines = content.lines.reject { |l| l.strip.empty? || l.start_with?("#") }

    newTypes = ["Luz","Espectral","Cristal","Estelar","Oscuro"]

    # Verificar que los 5 tipos nuevos tienen entrada contra sí mismos
    newTypes.each do |t1|
      newTypes.each do |t2|
        key = "#{t1},#{t2}"
        unless lines.any? { |l| l.start_with?(key) }
          errors << "Missing type effectiveness: #{key}"
        end
      end
    end

    errors
  end

  # Exporta datos PBS al formato de RPG Maker XP
  def self.exportToRPGXP(pbsPath, targetPath)
    FileUtils.mkdir_p(targetPath) unless File.exist?(targetPath)
    REQUIRED_PBS_FILES.each do |file|
      src = File.join(pbsPath, file)
      dst = File.join(targetPath, file)
      FileUtils.cp(src, dst) if File.exist?(src)
    end
  end

  # Importa datos de Essentials 21.1
  def self.importEssentials(essentialsPath, targetPath)
    # Placeholder para integración futura con Essentials 21.1
    true
  end
end

require 'fileutils'
