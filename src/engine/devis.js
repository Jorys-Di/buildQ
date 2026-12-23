import { verifier } from "./grosOeuvre";

// Montant d'une ligne = quantité × prix unitaire.
export function totalLigne({ quantite, prixUnitaire }) {
  verifier("quantite", quantite);
  verifier("prixUnitaire", prixUnitaire);
  return quantite * prixUnitaire;
}

// Total d'un devis = somme des lignes.
export function totalDevis(lignes = []) {
  return lignes.reduce((somme, ligne) => somme + totalLigne(ligne), 0);
}

// Ajoute un pourcentage à un montant (TVA, marge, imprévus...).
export function majorer(montant, pct) {
  verifier("montant", montant);
  verifier("pct", pct);
  return montant * (1 + pct / 100);
}
// Quantité d'une ligne de devis : trois décimales, comme à l'affichage,
// pour que quantité × prix unitaire se vérifie à la calculatrice.
const DECIMALES_QUANTITE = 1000;
export function arrondirQuantite(quantite) {
  verifier("quantite", quantite);
  return Math.round(quantite * DECIMALES_QUANTITE) / DECIMALES_QUANTITE;
}
