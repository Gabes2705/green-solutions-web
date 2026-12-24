import assert from "node:assert/strict";
import { test } from "node:test";
import { ANNEES, MONDE_2026, SECTEURS, TEXTES, total } from "./sap-secteurs.ts";

test("les 20 cultures retombent sur les totaux mondiaux du classeur", () => {
  const monde = total(SECTEURS.flatMap((s) => s.cultures));
  assert.equal(SECTEURS.flatMap((s) => s.cultures).length, 20);
  // Arrondi à la tonne près : l'écart ne dépasse pas quelques tonnes.
  assert.ok(Math.abs(monde[0] - 80000) <= 5 && Math.abs(monde[10] - MONDE_2026) <= 5);
  for (const s of SECTEURS) for (const c of s.cultures) assert.equal(c.length, ANNEES.length);
});

test("chaque langue nomme tous les secteurs et toutes les cultures", () => {
  assert.equal(Object.keys(TEXTES).length, 14);
  for (const t of Object.values(TEXTES))
    assert.deepEqual(t.s.map(([, c]) => c.length), SECTEURS.map((s) => s.cultures.length));
});
