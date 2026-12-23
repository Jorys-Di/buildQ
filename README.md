# BuildQ

Outil de métré pour le bâtiment : calcul des quantités (gros œuvre, toiture) et établissement d'un devis en FCFA.

## Ce que fait BuildQ

- **Mur** : surface brute, déduction des portes et fenêtres, surface nette, volume, pertes.
- **Dalle** : volume, pertes.
- **Fouille** : volume en place et volume foisonné (à évacuer).
- **Toiture à deux versants** : longueur du rampant, surface de couverture, hauteur du faîtage, nombre de chevrons, nombre d'éléments de couverture avec pertes.
- **Matériaux** : sacs de ciment, sable, gravier et eau pour le béton de la dalle, nombre de parpaings pour le mur. Les quantités suivent les formulaires Dalle et Mur, et peuvent être remplacées à la main. Le dosage est un exemple modifiable, à faire valider.
- **Devis** : les quantités se transfèrent d'un clic, les prix unitaires sont saisis par l'utilisateur, avec une majoration (taxe, marge) et un total en FCFA. Le devis s'imprime ou s'enregistre en PDF depuis la fenêtre d'impression du navigateur.

## Formules principales

| Ouvrage | Formule |
|---|---|
| Surface nette d'un mur | longueur × hauteur − ouvertures |
| Volume d'un mur | surface nette × épaisseur |
| Volume d'une dalle | longueur × largeur × épaisseur |
| Volume foisonné | volume en place × (1 + foisonnement) |
| Rampant d'un versant | (largeur / 2 + débord) / cos(pente) |
| Hauteur du faîtage | (largeur / 2) × tan(pente) |
| Quantité avec pertes | quantité × (1 + pertes) |
| Sacs de ciment | volume avec pertes × dosage / poids d'un sac, arrondi au supérieur |
| Nombre de parpaings | surface nette / ((longueur + joint) × (hauteur + joint)) × (1 + pertes), arrondi au supérieur |

## Lancer le projet

```bash
npm install
npm run dev     # lance le site sur http://localhost:5173
npm test        # lance les tests des formules
```

## Organisation du code

- `src/engine/` : le moteur de calcul (fonctions pures, sans affichage), testé avec Vitest.
- `src/components/` : les formulaires React qui appellent le moteur.

## Limites

- Les quantités sont des **estimations de métré**. Elles doivent être vérifiées par un professionnel (maçon, charpentier, bureau d'études) avant tout usage sur un vrai chantier.
- La toiture ne gère que les **deux versants symétriques**.
- BuildQ ne fait **pas de dimensionnement** de structure (RDM).
- Le devis n'est pas sauvegardé : recharger la page le remet à zéro.

## Prévu

Export Excel, sauvegarde des projets, fonctionnement hors connexion, autres formes de toiture.