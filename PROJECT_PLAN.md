# Cenizas y Estrellas — MVP Veridia Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the MVP of Pokémon: Cenizas y Estrellas (RPG Maker XP + Essentials 21.1) — 5 nuevos tipos, sistema Semi-Oscuro + purificación, combate base con captura, save/load, zonas de rencor, y cuaderno de viaje.

**Architecture:** RPG Maker XP (RGSS3/Ruby) + Pokémon Essentials 21.1. Scripts in `scripts/`, data in `data/pbs/`, tests in `tests/` (Ruby minitest or Jest for pure logic).

**Tech Stack:** RPG Maker XP, Ruby/RGSS3, Pokémon Essentials 21.1, Maker Studio.

**Spec:** `GDD.md` (1024 líneas), `design/gdd/` (11 docs de diseño), `production/session-state/active.md`.

## Global Constraints

- Motor: RPG Maker XP (RGSS3), resolución 640×480
- Essentials 21.1 provee: combate base, captura, save/load, Pokédex, menús
- 5 tipos nuevos: Luz, Espectral, Cristal, Estelar, Oscuro (con matriz de efectividad 5×5 simétrica)
- Triángulo: Oscuro→Cristal→Luz→Oscuro (x2 cada uno)
- Semi-Oscuro: tipo Oscuro puro, 4 movimientos fijos, no gana EXP, no evoluciona, tasa captura ×0.8
- Purificación: medidor 0-100, +1 combate/+1 cada 256 pasos/+3 participación, Altar del Perdón o Piedra de la Verdad
- Movimiento especial de purificación por tipo original (18 movimientos, 1 per type)
- 30 formas regionales oscuras con métodos de evolución especiales
- Zonas de Rencor: spawn de Semi-Oscuros 5-12%
- 8 Acreedores, 2 partes (Cenizas + Estrellas)
- Protagonista: joven artista, hijo de Saga (ex-Campeona)

## Review Focus

- Matriz de tipos 5×5 simétrica (cero asimetrías)
- Semi-Oscuro: 8 movimientos pool, 4 al azar sin repetición
- Purificación: medidor visible, convergencia a forma regional si existe
- Zonas de Rencor: porcentaje de spawn por zona

---

## Task 1: PBS Data — 5 New Types

**Files:**
- Create: `data/pbs/types.txt`
- Create: `data/pbs/type_effectiveness.txt`
- Create: `tests/types_test.js`

**Interfaces:**
- Consumes: nothing
- Produces: type definitions with effectiveness matrix

- [ ] **Step 1: Write failing test for type effectiveness matrix**

```javascript
test('Luz is super effective vs Siniestro, Fantasma, Veneno, Oscuro', () => {
  const types = loadTypes();
  expect(types.effectiveness('Luz', 'Siniestro')).toBe(2);
  expect(types.effectiveness('Luz', 'Fantasma')).toBe(2);
  expect(types.effectiveness('Luz', 'Veneno')).toBe(2);
  expect(types.effectiveness('Luz', 'Oscuro')).toBe(2);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test tests/types_test.js`
Expected: FAIL with "Cannot find module"

- [ ] **Step 3: Implement `data/pbs/types.txt` and `data/pbs/type_effectiveness.txt`**

PBS format for Essentials:
```
1,Luz,Luz,800
2,Espectral,Espectral,800
3,Cristal,Cristal,800
4,Estelar,Estelar,800
5,Oscuro,Oscuro,800
```

Type effectiveness matrix (5×5 for new types + interactions with 18 official types).

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test tests/types_test.js`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add data/pbs/types.txt data/pbs/type_effectiveness.txt tests/types_test.js
git commit -m "T1: PBS data - 5 new types with effectiveness matrix"
```

---

## Task 2: PBS Data — Semi-Oscuro Encounters & Zonas de Rencor

**Files:**
- Create: `data/pbs/encounters_semi_oscuro.txt`
- Create: `data/pbs/zonas_rencor.txt`
- Create: `tests/encounters_test.js`

**Interfaces:**
- Consumes: nothing
- Produces: encounter tables with Semi-Oscuro spawn rates

- [ ] **Step 1-5: TDD cycle**

Tests: encounter rates 5-12% per zona, specific zones listed, spawn rates within bounds.

---

## Task 3: RGSS Script — Type Effectiveness Logic

**Files:**
- Create: `scripts/PBTypes_new.rb`
- Create: `tests/type_logic_test.js`

**Interfaces:**
- Consumes: PBS type data
- Produces: `PBTypes.newTypeEffectiveness(type1, type2)` method

- [ ] **Step 1-5: TDD cycle**

Tests: matrix lookup returns correct multiplier, new types integrate with official types.

---

## Task 4: RGSS Script — Semi-Oscuro State & Purification Meter

**Files:**
- Create: `scripts/PBSemiOscuro.rb`
- Create: `tests/semi_oscuro_test.js`

**Interfaces:**
- Consumes: PBTypes
- Produces: `SemiOscuro` class with `addMeter(points)`, `isPurifiable()`, `purify()`, `getDarkMoves()`

- [ ] **Step 1-5: TDD cycle**

Tests: meter fills 100, isPurifiable returns true at 100, getDarkMoves returns 4 from pool of 8, purified Pokémon gets original type + special move.

---

## Task 5: RGSS Script — Purification Process (Altar/Menhir/Piedra)

**Files:**
- Create: `scripts/PBPurificacion.rb`
- Create: `tests/purificacion_test.js`

**Interfaces:**
- Consumes: PBSemiOscuro
- Produces: `Purification` class with `purifyAtAltar(pokemon)`, `purifyWithStone(pokemon)`, `getSpecialMove(type)`

- [ ] **Step 1-5: TDD cycle**

Tests: purification at altar consumes meter, purification with stone skips meter, special move matches original type, convergence to regional form if exists.

---

## Task 6: RGSS Script — Save/Load Variables (Semi-Oscuro state, meter, purifications)

**Files:**
- Create: `scripts/PBSaveLoad.rb`
- Create: `tests/save_load_test.js`

**Interfaces:**
- Consumes: nothing (Essentials save system)
- Produces: `SaveLoad` class with `saveSemiOscuroState(pokemon)`, `loadSemiOscuroState(pokemon)`, `registerPurification(pokemonId, type)`

- [ ] **Step 1-5: TDD cycle**

Tests: save/load preserves meter value, purification history persists, regional form convergence recorded.

---

## Task 7: RGSS Script — Zonas de Rencor Spawn Logic

**Files:**
- Create: `scripts/PBZonasRencor.rb`
- Create: `tests/zonas_rencor_test.js`

**Interfaces:**
- Consumes: encounter data, PBSemiOscuro
- Produces: `ZonasRencor` class with `spawnRate(zone)`, `shouldSpawnSemiOscuro(zone)`, `getDarkMoves(pokemon)`

- [ ] **Step 1-5: TDD cycle**

Tests: spawn rate 5-12% per zone, dark moves pool of 8 with 4 selected, no repetition.

---

## Task 8: RGSS Script — Menú Semi-Oscuro (medidor, purificación)

**Files:**
- Create: `scripts/PBMenuSemiOscuro.rb`
- Create: `tests/menu_semi_oscuro_test.js`

**Interfaces:**
- Consumes: PBSemiOscuro, PBPurificacion
- Produces: `MenuSemiOscuro` class with `showMeter(pokemon)`, `showPurificationOptions(pokemon)`

- [ ] **Step 1-5: TDD cycle**

Tests: meter displays 0-100, color changes at thresholds, purification options available when meter=100.

---

## Task 9: PBS Data — Encuentros de Mapas (Rutas y Zonas)

**Files:**
- Create: `data/pbs/encounters_routes.txt`
- Create: `tests/encounters_routes_test.js`

**Interfaces:**
- Consumes: nothing
- Produces: encounter tables for routes 1-9, cities, dungeons

- [ ] **Step 1-5: TDD cycle**

Tests: each route has encounter table, levels appropriate, Semi-Oscuro variants in Zonas de Rencor.

---

## Task 10: PBS Data — 30 Formas Regionales Oscuras

**Files:**
- Create: `data/pbs/formas_regionales.txt`
- Create: `tests/formas_regionales_test.js`

**Interfaces:**
- Consumes: PBS type data
- Produces: regional form definitions with evolution methods

- [ ] **Step 1-5: TDD cycle**

Tests: 30 forms defined, each has original type + Oscuro, evolution method specified, special move on purification.

---

## Task 11: RGSS Script — Combate Base con Captura (Essentials integration)

**Files:**
- Create: `scripts/PBCombatBase.rb`
- Create: `tests/combat_base_test.js`

**Interfaces:**
- Consumes: PBTypes, PBSemiOscuro
- Produces: `CombatBase` class with `calculateDamage(attacker, defender, move)`, `captureChance(pokemon, ball, status)`

- [ ] **Step 1-5: TDD cycle**

Tests: damage calculation with new types, capture rate with Semi-Oscuro ×0.8 modifier.

---

## Task 12: PBS Data — Cuaderno de Viaje (Quest Log + Marcas)

**Files:**
- Create: `data/pbs/cuaderno_viaje.txt`
- Create: `tests/cuaderno_test.js`

**Interfaces:**
- Consumes: nothing
- Produces: quest entries, acreedor marks, flashback flags

- [ ] **Step 1-5: TDD cycle**

Tests: 8 acreedor marks defined, quest entries for each act, flashback unlock conditions.

---

## Task 13: RGSS Script — Integración Maker Studio + PE21.1

**Files:**
- Create: `scripts/PBMakerStudio.rb`
- Create: `tests/maker_studio_test.js`

**Interfaces:**
- Consumes: all PBS data and RGSS scripts
- Produces: `MakerStudio` class with `validatePBS()`, `exportToRPGXP()`, `importEssentials()`

- [ ] **Step 1-5: TDD cycle**

Tests: PBS validation passes, Essentials integration exports correctly, no missing references.

---

## Task 14: MVP Integration & Playtest

**Files:**
- Modify: all previous files as needed
- Create: `tests/mvp_integration_test.js`

**Interfaces:**
- Consumes: all previous systems
- Produces: integrated MVP

- [ ] **Step 1: Run full test suite**
- [ ] **Step 2: Fix any integration failures**
- [ ] **Step 3: Commit all MVP code**

```bash
git add -A
git commit -m "MVP Veridia complete: 5 tipos, Semi-Oscuro, Purificación, Combate, Save/Load, Zonas de Rencor, Encuentros, Cuaderno"
```

---

**Plan complete.** Please review the plan. Does it capture what you want, and which execution approach should we use?

- **Subagent-driven** - Fresh subagent implements each task with fresh reviewer
- **Native** - I implement every task myself, one fresh reviewer at the end

I recommend **Native** because the tasks are tightly coupled through shared PBS data and RGSS interfaces, and there are only 14 tasks.
