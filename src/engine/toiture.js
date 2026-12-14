import { verifier } from "./grosOeuvre";

const enRadians = (deg) => (deg * Math.PI) / 180;

function verifierPente(penteDeg) {
  if (!Number.isFinite(penteDeg) || penteDeg <= 0 || penteDeg >= 90) {
    throw new Error("penteDeg doit être comprise entre 0 et 90 (exclus)");
  }
}

// Toiture à deux versants symétriques.
// longueur : longueur du bâtiment (le long du faîtage), largeur : portée entre murs,
// penteDeg : pente en degrés, debord : avancée du toit au-delà des murs (m), sur les 4 côtés.
export function toiture2Versants({ longueur, largeur, penteDeg, debord = 0 }) {
  verifier("longueur", longueur);
  verifier("largeur", largeur);
  verifier("debord", debord);
  verifierPente(penteDeg);

  const alpha = enRadians(penteDeg);
  const projection = largeur / 2 + debord;   // distance horizontale mur → faîtage (+ débord)
  const rampant = projection / Math.cos(alpha); // longueur réelle d'un versant, en pente
  const longueurTotale = longueur + 2 * debord;
  const surfaceVersant = rampant * longueurTotale;

  return {
    rampant,
    surfaceVersant,
    surfaceTotale: 2 * surfaceVersant,
    hauteurFaitage: (largeur / 2) * Math.tan(alpha), // hauteur du faîtage au-dessus des murs
  };
}

// Nombre de chevrons sur UN versant (le +1 compte le dernier chevron, en bout).
export function chevrons({ longueurTotale, entraxe }) {
  verifier("longueurTotale", longueurTotale);
  verifier("entraxe", entraxe);
  if (entraxe === 0) throw new Error("entraxe doit être supérieur à 0");
  return Math.ceil(longueurTotale / entraxe - 1e-9) + 1;
}

// Nombre d'éléments de couverture (tuiles, tôles...) pour une surface donnée.
// surfaceUtile : surface réellement couverte par un élément, recouvrements déduits.
export function nombreElements({ surface, surfaceUtile, pertePct = 0 }) {
  verifier("surface", surface);
  verifier("surfaceUtile", surfaceUtile);
  verifier("pertePct", pertePct);
  if (surfaceUtile === 0) throw new Error("surfaceUtile doit être supérieure à 0");
  return Math.ceil((surface / surfaceUtile) * (1 + pertePct / 100) - 1e-9);
}