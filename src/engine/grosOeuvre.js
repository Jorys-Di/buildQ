// Moteur de métré du gros œuvre. Unités : mètres (m), m², m³.

export function verifier(nom, valeur) {
  if (!Number.isFinite(valeur) || valeur < 0) {
    throw new Error(`${nom} doit être un nombre positif ou nul`);
  }
}

export function surfaceOuvertures(ouvertures = [], seuil = 0) {
  return ouvertures.reduce((total, { largeur, hauteur, nb = 1 }) => {
    verifier("largeur", largeur);
    verifier("hauteur", hauteur);
    const s = largeur * hauteur;
    return s < seuil ? total : total + s * nb;
  }, 0);
}

export function murSurface({ longueur, hauteur, ouvertures = [], seuil = 0 }) {
  verifier("longueur", longueur);
  verifier("hauteur", hauteur);
  const brute = longueur * hauteur;
  const deductions = surfaceOuvertures(ouvertures, seuil);
  return { brute, deductions, nette: brute - deductions };
}

export function murVolume({ epaisseur, ...mur }) {
  verifier("epaisseur", epaisseur);
  return murSurface(mur).nette * epaisseur;
}

export function dalleVolume({ longueur, largeur, epaisseur }) {
  verifier("longueur", longueur);
  verifier("largeur", largeur);
  verifier("epaisseur", epaisseur);
  return longueur * largeur * epaisseur;
}

export function fouilleVolume({ longueur, largeur, profondeur, foisonnement = 0 }) {
  verifier("longueur", longueur);
  verifier("largeur", largeur);
  verifier("profondeur", profondeur);
  verifier("foisonnement", foisonnement);
  const enPlace = longueur * largeur * profondeur;
  return { enPlace, foisonne: enPlace * (1 + foisonnement / 100) };
}

export function avecPertes(quantite, pertePct) {
  verifier("quantite", quantite);
  verifier("pertePct", pertePct);
  return quantite * (1 + pertePct / 100);
}