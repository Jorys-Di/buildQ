import { useState } from "react";
import { fouilleVolume } from "../engine/grosOeuvre";
import { num, fmt } from "../format";
import Champ from "./Champ";

export default function Fouille({ onAjouter }) {
  const [f, setF] = useState({
    longueur: "10", largeur: "0.5", profondeur: "0.8", foisonnement: "25",
  });
  const changer = (champ, valeur) => setF({ ...f, [champ]: valeur });

  let resultat = null;
  let erreur = null;
  try {
    resultat = fouilleVolume({
      longueur: num(f.longueur), largeur: num(f.largeur),
      profondeur: num(f.profondeur), foisonnement: num(f.foisonnement),
    });
  } catch (e) {
    erreur = e.message;
  }

  return (
    <section>
      <h2>Fouille</h2>
      <div className="grille">
        <Champ etiquette="Longueur (m)" valeur={f.longueur} onChange={(v) => changer("longueur", v)} />
        <Champ etiquette="Largeur (m)" valeur={f.largeur} onChange={(v) => changer("largeur", v)} />
        <Champ etiquette="Profondeur (m)" valeur={f.profondeur} onChange={(v) => changer("profondeur", v)} />
        <Champ etiquette="Foisonnement (%)" valeur={f.foisonnement} onChange={(v) => changer("foisonnement", v)} />
      </div>
      {erreur ? (
        <p className="erreur">{erreur}</p>
      ) : (
        <ul>
          <li><strong>Volume en place : {fmt(resultat.enPlace)} m³</strong></li>
          <li>Volume foisonné (à évacuer) : {fmt(resultat.foisonne)} m³</li>
        </ul>
      )}
      {!erreur && (
        <button onClick={() => onAjouter({
          designation: "Fouille (terrassement)", quantite: resultat.enPlace, unite: "m³",
        })}>
          Ajouter au devis
        </button>
      )}
    </section>
  );
}