import { describe, it, expect } from "vitest";
import { toiture2Versants, chevrons, nombreElements } from "./toiture";

describe("toiture", () => {
  it("deux versants à 30°, sans débord", () => {
    const t = toiture2Versants({ longueur: 10, largeur: 8, penteDeg: 30 });
    expect(t.rampant).toBeCloseTo(4.6188, 3);        // 4 / cos 30° = 4 / 0,8660
    expect(t.surfaceVersant).toBeCloseTo(46.188, 2); // 4,6188 × 10
    expect(t.surfaceTotale).toBeCloseTo(92.376, 2);  // × 2 versants
    expect(t.hauteurFaitage).toBeCloseTo(2.3094, 3); // 4 × tan 30° = 4 × 0,5774
  });

  it("deux versants à 30°, avec débord de 0,5 m", () => {
    const t = toiture2Versants({ longueur: 10, largeur: 8, penteDeg: 30, debord: 0.5 });
    expect(t.rampant).toBeCloseTo(5.1962, 3);         // (4 + 0,5) / 0,8660
    expect(t.surfaceVersant).toBeCloseTo(57.158, 2);  // 5,1962 × (10 + 1)
    expect(t.surfaceTotale).toBeCloseTo(114.315, 2);
  });

  it("nombre de chevrons par versant", () => {
    expect(chevrons({ longueurTotale: 10, entraxe: 0.6 })).toBe(18); // 10 / 0,6 = 16,67 → 17, + 1
  });

  it("chevrons : cas où la division tombe juste", () => {
    expect(chevrons({ longueurTotale: 12, entraxe: 0.6 })).toBe(21); // 12 / 0,6 = 20, + 1
  });

  it("nombre d'éléments de couverture avec pertes", () => {
    expect(nombreElements({ surface: 10, surfaceUtile: 0.5, pertePct: 10 })).toBe(22); // 20 × 1,1
  });

  it("refuse une pente impossible", () => {
    expect(() => toiture2Versants({ longueur: 10, largeur: 8, penteDeg: 0 })).toThrow();
    expect(() => toiture2Versants({ longueur: 10, largeur: 8, penteDeg: 90 })).toThrow();
  });
});