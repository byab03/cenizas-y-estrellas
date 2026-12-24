const fs = require("fs");
const path = require("path");

const pbsDir = path.join(__dirname, "../data/pbs");

function loadFormasRegionales() {
  const text = fs.readFileSync(path.join(pbsDir, "formas_regionales.txt"), "utf8");
  const forms = [];
  text.split(/\r?\n/).forEach(line => {
    line = line.trim();
    if (!line || line.startsWith("#")) return;
    const parts = line.split(",").map(s => s.trim());
    if (parts.length >= 6) {
      forms.push({
        id: parts[0],
        originalName: parts[1],
        originalType: parts[2],
        veridiaType: parts[3],
        evolutionMethod: parts[4],
        specialMove: parts[5]
      });
    }
  });
  return forms;
}

test("30 Formas Regionales Oscuras defined", () => {
  const forms = loadFormasRegionales();
  expect(forms.length).toBe(30);
});

test("Each form has Oscuro type (either /Oscuro or Oscuro puro)", () => {
  const forms = loadFormasRegionales();
  for (const f of forms) {
    expect(f.veridiaType).toMatch(/(^|\/)Oscuro/);
  }
});

test("Each form has evolution method defined", () => {
  const forms = loadFormasRegionales();
  for (const f of forms) {
    expect(f.evolutionMethod.length).toBeGreaterThan(0);
  }
});

test("Each form has special move defined", () => {
  const forms = loadFormasRegionales();
  for (const f of forms) {
    expect(f.specialMove.length).toBeGreaterThan(0);
  }
});

test("Spectreon is Oscuro puro (no slash)", () => {
  const forms = loadFormasRegionales();
  const spectreon = forms.find(f => f.id === "FR30");
  expect(spectreon).toBeDefined();
  expect(spectreon.veridiaType).toBe("Oscuro puro");
});

test("Togekiss requires 5 Marcas de Acreedores", () => {
  const forms = loadFormasRegionales();
  const togekiss = forms.find(f => f.id === "FR25");
  expect(togekiss).toBeDefined();
  expect(togekiss.evolutionMethod).toContain("5 Marcas de Acreedores");
});
