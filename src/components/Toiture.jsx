import { useState } from "react";
import { toiture2Versants, chevrons, nombreElements } from "../engine/toiture";
import { num, fmt } from "../format";
import Champ from "./Champ";

export default function Toiture({ onAjouter }) {
  const [t, setT] = useState({
    longueur: "10", largeur: "8", pente: "30", debord: "0.5",
    entraxe: "0.6", surfaceUtile: "0.5", pertes: "10",
  });
  const changer = (champ, valeur) => setT({ ...t, [champ]: valeur });

  let resultat = null;
  let erreur = null;
  try {
    const debord = num(t.debord);
    const toit = toiture2Versants({
      longueur: num(t.longueur), largeur: num(t.largeur),
      penteDeg: num(t.pente), debord,
    });
    const parVersant = chevrons({
      longueurTotale: num(t.longueur) + 2 * debord, entraxe: num(t.entraxe),
    });
    const elements = nombreElements({
      surface: toit.surfaceTotale, surfaceUtile: num(t.surfaceUtile), pertePct: num(t.pertes),
    });
    resultat = { ...toit, parVersant, elements };
  } catch (e) {
    erreur = e.message;
  }

  return (
    <section>
      <h2>Toiture à deux versants</h2>
      <div className="grille">
        <Champ etiquette="Longueur du bâtiment (m)" valeur={t.longueur} onChange={(v) => changer("longueur", v)} />
        <Champ etiquette="Largeur entre murs (m)" valeur={t.largeur} onChange={(v) => changer("largeur", v)} />
        <Champ etiquette="Pente (°)" valeur={t.pente} onChange={(v) => changer("pente", v)} />
        <Champ etiquette="Débord (m)" valeur={t.debord} onChange={(v) => changer("debord", v)} />
      </div>
      <div className="grille">
        <Champ etiquette="Entraxe chevrons (m)" valeur={t.entraxe} onChange={(v) => changer("entraxe", v)} />
        <Champ etiquette="Surface utile par élément (m²)" valeur={t.surfaceUtile} onChange={(v) => changer("surfaceUtile", v)} />
        <Champ etiquette="Pertes (%)" valeur={t.pertes} onChange={(v) => changer("pertes", v)} />
      </div>
      {erreur ? (
        <p className="erreur">{erreur}</p>
      ) : (
        <ul>
          <li>Longueur d'un versant (rampant) : {fmt(resultat.rampant)} m</li>
          <li>Surface d'un versant : {fmt(resultat.surfaceVersant)} m²</li>
          <li><strong>Surface totale à couvrir : {fmt(resultat.surfaceTotale)} m²</strong></li>
          <li>Hauteur du faîtage : {fmt(resultat.hauteurFaitage)} m</li>
          <li>Chevrons : {resultat.parVersant} par versant ({resultat.parVersant * 2} au total)</li>
          <li><strong>Éléments de couverture : {resultat.elements}</strong></li>
        </ul>
      )}
      {!erreur && (
        <button onClick={() => onAjouter({
          designation: "Couverture", quantite: resultat.surfaceTotale, unite: "m²",
        })}>
          Ajouter au devis
        </button>
      )}
    </section>
  );
}