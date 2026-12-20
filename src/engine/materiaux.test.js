import { describe, it, expect } from "vitest";
import { materiauxBeton, nombreParpaings } from "./materiaux";

const dosage = { ciment: 350, sable: 0.4, gravier: 0.8, eau: 175 };

describe("matériaux", () => {
  it("béton pour 1,44 m³", () => {
    const m = materiauxBeton({ volume: 1.44, dosage });
    expect(m.cimentKg).toBeCloseTo(504, 2);   // 1,44 × 350
    expect(m.sacs).toBe(11);                  // 504 / 50 = 10,08 → 11
    expect(m.sable).toBeCloseTo(0.576, 3);    // 1,44 × 0,4
    expect(m.gravier).toBeCloseTo(1.152, 3);  // 1,44 × 0,8
    expect(m.eau).toBeCloseTo(252, 2);        // 1,44 × 175
  });

  it("béton : nombre de sacs exact", () => {
    expect(materiauxBeton({ volume: 1, dosage }).sacs).toBe(7); // 350 / 50
  });

  it("béton avec 10 % de pertes", () => {
    const m = materiauxBeton({ volume: 1, dosage, pertePct: 10 });
    expect(m.cimentKg).toBeCloseTo(385, 2);   // 350 × 1,1
    expect(m.sacs).toBe(8);                   // 385 / 50 = 7,7 → 8
  });

  it("parpaings 50 × 20 avec joint de 1 cm", () => {
    // surface d'un bloc joint compris : 0,51 × 0,21 = 0,1071 m²
    expect(nombreParpaings({ surface: 10, longueur: 0.5, hauteur: 0.2, joint: 0.01 })).toBe(94); // 10 / 0,1071 = 93,4
  });

  it("parpaings sans joint", () => {
    expect(nombreParpaings({ surface: 10, longueur: 0.5, hauteur: 0.2 })).toBe(100); // 10 / 0,1
  });

  it("refuse un dosage négatif", () => {
    expect(() => materiauxBeton({ volume: 1, dosage: { ...dosage, ciment: -1 } })).toThrow();
  });
});