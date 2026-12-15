import { describe, it, expect } from "vitest";
import { totalLigne, totalDevis, majorer } from "./devis";

describe("devis", () => {
  it("montant d'une ligne", () => {
    expect(totalLigne({ quantite: 1.44, prixUnitaire: 100000 })).toBeCloseTo(144000, 2); // 1,44 × 100 000
  });

  it("total d'un devis", () => {
    const lignes = [
      { quantite: 10, prixUnitaire: 5000 },   // 50 000
      { quantite: 2, prixUnitaire: 25000 },   // 50 000
    ];
    expect(totalDevis(lignes)).toBeCloseTo(100000, 2);
  });

  it("devis vide", () => {
    expect(totalDevis([])).toBe(0);
  });

  it("majoration de 18 %", () => {
    expect(majorer(100000, 18)).toBeCloseTo(118000, 2); // 100 000 × 1,18
  });

  it("refuse un prix négatif", () => {
    expect(() => totalLigne({ quantite: 2, prixUnitaire: -5 })).toThrow();
  });
});