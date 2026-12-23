import { describe, it, expect } from "vitest";
import { totalLigne, totalDevis, majorer, arrondirQuantite } from "./devis";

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

  it("arrondit une quantité à trois décimales", () => {
    expect(arrondirQuantite(0.6048)).toBe(0.605);   // 0,6048 → 0,605
    expect(arrondirQuantite(1.2096)).toBe(1.21);    // 1,2096 → 1,210
    expect(arrondirQuantite(114.31535)).toBe(114.315);
    expect(arrondirQuantite(105)).toBe(105);        // un nombre entier ne change pas
  });

  it("montant calculé sur la quantité arrondie", () => {
    // 0,605 × 11 250 = 6 806,25 (et non 0,6048 × 11 250 = 6 804)
    expect(totalLigne({ quantite: arrondirQuantite(0.6048), prixUnitaire: 11250 })).toBeCloseTo(6806.25, 2);
  });

  it("refuse une quantité négative à arrondir", () => {
    expect(() => arrondirQuantite(-1)).toThrow();
  });
});
