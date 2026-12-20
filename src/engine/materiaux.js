import { verifier } from "./grosOeuvre";
import { nombreElements } from "./toiture";

// Béton : matériaux pour un volume donné.
// dosage : { ciment (kg par m³), sable (m³ par m³), gravier (m³ par m³), eau (litres par m³) }
export function materiauxBeton({ volume, dosage, poidsSac = 50, pertePct = 0 }) {
  verifier("volume", volume);
  verifier("poidsSac", poidsSac);
  verifier("pertePct", pertePct);
  if (poidsSac === 0) throw new Error("poidsSac doit être supérieur à 0");
  const { ciment, sable, gravier, eau } = dosage;
  verifier("ciment", ciment);
  verifier("sable", sable);
  verifier("gravier", gravier);
  verifier("eau", eau);

  const v = volume * (1 + pertePct / 100);
  const cimentKg = v * ciment;
  return {
    cimentKg,
    sacs: Math.ceil(cimentKg / poidsSac - 1e-9),
    sable: v * sable,
    gravier: v * gravier,
    eau: v * eau,
  };
}

// Parpaings (ou briques) : la surface couverte par un bloc, joint compris,
// sert à compter combien il en faut pour une surface de mur.
// longueur et hauteur : dimensions de la face visible du bloc (m).
export function nombreParpaings({ surface, longueur, hauteur, joint = 0, pertePct = 0 }) {
  verifier("longueur", longueur);
  verifier("hauteur", hauteur);
  verifier("joint", joint);
  const surfaceUtile = (longueur + joint) * (hauteur + joint);
  return nombreElements({ surface, surfaceUtile, pertePct });
}