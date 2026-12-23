# BuildQ

Site de métré pour le bâtiment (contexte béninois, montants en FCFA) : calcul de quantités (gros œuvre, toiture, matériaux) et devis. Dépôt GitHub : Jorys-Di/buildQ (branche `main`).

## À propos de l'utilisateur

Jorys est étudiant en informatique et débutant en React : il apprend en construisant. Réponds en français. À chaque étape, explique à quoi sert ce que tu fais, en termes simples. Dis les choses honnêtement, y compris quand tu n'es pas sûr. Ne reformule pas inutilement : va à l'essentiel.

## Commandes

- `npm run dev` : lance le site (http://localhost:5173)
- `npm test` : lance les tests Vitest (27 tests, 4 fichiers au dernier passage)

## Architecture

- `src/engine/` : moteur de calcul, fonctions pures sans affichage, toutes testées.
  - `grosOeuvre.js` : mur (surface nette avec déduction des ouvertures, volume), dalle, fouille (foisonnement), pertes. Exporte aussi `verifier` (garde-fou : refuse valeurs négatives ou non numériques).
  - `toiture.js` : toiture à deux versants symétriques (rampant = projection / cos(pente), surface, faîtage), chevrons par versant, nombre d'éléments de couverture.
  - `devis.js` : montant d'une ligne, total, majoration en %, arrondi des quantités à trois décimales (appliqué dans `ajouterLigne`).
  - `materiaux.js` : matériaux du béton (sacs de ciment, sable, gravier, eau), nombre de parpaings.
- `src/components/` : formulaires React (`Dalle`, `Fouille`, `Toiture`, `Materiaux`, `Devis`), `Champ` (case de saisie réutilisable) et `ChampLie` (case qui suit un autre formulaire tant que l'utilisateur n'y tape rien).
- `src/App.jsx` : formulaire du mur, valeurs et calcul de la dalle (transmis à `Dalle` et `Materiaux`), état des lignes du devis (`lignes`, `ajouterLigne`), assemblage de la page.
- `src/format.js` : `num` (champ vide = 0), `fmt` (nombres à la française) et `dateDuJour`.
- `src/App.css` : contient le style d'impression (`@media print`). Classe `ecran` = caché sur papier, `papier` = visible seulement sur papier.

## Conventions

- Toujours écrire la formule dans `src/engine/` avec son test **avant** de faire l'affichage. Les résultats attendus des tests sont calculés à la main en commentaire.
- Les composants ne calculent rien : ils appellent le moteur dans un `try/catch` et affichent l'erreur en rouge.
- Les formulaires reçoivent `onAjouter` pour envoyer une ligne au devis (désignation, quantité, unité).
- Les arrondis au supérieur utilisent `Math.ceil(x - 1e-9)` pour éviter les erreurs de virgule flottante (20 × 1,1 donne 22,000000000000004).
- Montants affichés en FCFA, arrondis au franc. Quantités sur trois décimales au maximum.

## Règles métier à respecter

- Ne jamais inventer de prix, de dosage ou de ratio comme s'ils étaient fiables. Les valeurs par défaut (dosage 350 kg de ciment par m³, surface utile d'un élément de couverture, etc.) sont des exemples modifiables, signalés comme tels.
- Les quantités sont des estimations de métré : à faire valider par un professionnel (maçon, charpentier, bureau d'études). Pas de dimensionnement de structure (RDM) dans l'outil.
- Chaque nouvelle formule doit pouvoir être vérifiée à la main par Jorys.

## État actuel

Fait et envoyé sur GitHub : moteur gros œuvre, toiture, devis, formulaires mur, dalle, fouille, toiture, devis en FCFA, README, calcul des matériaux relié automatiquement à la dalle (volume sans pertes) et au mur (surface nette), export PDF du devis par l'impression du navigateur (`window.print()`, sans bibliothèque), quantités du devis arrondies à trois décimales. Les pertes des matériaux ont leur propre case.

À trancher sur le devis imprimé : la ligne « Taxe / marge » révèle la marge au client ; une ligne sans prix s'imprime à 0 FCFA ; ajouter « Dalle (béton) » et ses matériaux compte le béton deux fois.

## Suite prévue

1. Exporter le devis en Excel.
2. Sauvegarder les projets (d'abord `localStorage`), puis fonctionnement hors connexion (PWA).
3. Autres formes de toiture (à un versant, à quatre pentes).
4. Mettre à jour le README au fil des ajouts.