import { describe, it, expect } from "vitest";
import {
  surfaceOuvertures, murSurface, murVolume,
  dalleVolume, fouilleVolume, avecPertes,
} from "./grosOeuvre";

const ouvertures = [
  { largeur: 0.9, hauteur: 2.1 },          // porte : 1,89 m²
  { largeur: 1.2, hauteur: 1.2, nb: 2 },   // 2 fenêtres : 2 × 1,44 = 2,88 m²
];

describe("gros œuvre", () => {
  it("surface des ouvertures", () => {
    expect(surfaceOuvertures(ouvertures)).toBeCloseTo(4.77); // 1,89 + 2,88
  });

  it("surface d'un mur avec ouvertures", () => {
    const r = murSurface({ longueur: 5, hauteur: 2.5, ouvertures });
    expect(r.brute).toBeCloseTo(12.5);       // 5 × 2,5
    expect(r.deductions).toBeCloseTo(4.77);
    expect(r.nette).toBeCloseTo(7.73);       // 12,5 − 4,77
  });

  it("volume d'un mur de 15 cm", () => {
    const v = murVolume({ longueur: 5, hauteur: 2.5, epaisseur: 0.15, ouvertures });
    expect(v).toBeCloseTo(1.1595);           // 7,73 × 0,15
  });

  it("volume d'une dalle", () => {
    expect(dalleVolume({ longueur: 4, largeur: 3, epaisseur: 0.12 })).toBeCloseTo(1.44);
  });

  it("fouille avec foisonnement de 25 %", () => {
    const f = fouilleVolume({ longueur: 10, largeur: 0.5, profondeur: 0.8, foisonnement: 25 });
    expect(f.enPlace).toBeCloseTo(4);        // 10 × 0,5 × 0,8
    expect(f.foisonne).toBeCloseTo(5);       // 4 × 1,25
  });

  it("pertes de 5 %", () => {
    expect(avecPertes(1.44, 5)).toBeCloseTo(1.512); // 1,44 × 1,05
  });

  it("refuse les valeurs négatives", () => {
    expect(() => dalleVolume({ longueur: -1, largeur: 3, epaisseur: 0.12 })).toThrow();
  });
});