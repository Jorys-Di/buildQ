import { useState } from "react";
import { dalleVolume, avecPertes } from "../engine/grosOeuvre";
import { num, fmt } from "../format";
import Champ from "./Champ";

export default function Dalle({ onAjouter }) {
  const [d, setD] = useState({
    longueur: "4", largeur: "3", epaisseur: "0.12", pertes: "5",
  });
  const changer = (champ, valeur) => setD({ ...d, [champ]: valeur });

  let resultat = null;
  let erreur = null;
  try {
    const volume = dalleVolume({
      longueur: num(d.longueur), largeur: num(d.largeur), epaisseur: num(d.epaisseur),
    });
    resultat = { volume, avecPertes: avecPertes(volume, num(d.pertes)) };
  } catch (e) {
    erreur = e.message;
  }

  return (
    <section>
      <h2>Dalle</h2>
      <div className="grille">
        <Champ etiquette="Longueur (m)" valeur={d.longueur} onChange={(v) => changer("longueur", v)} />
        <Champ etiquette="Largeur (m)" valeur={d.largeur} onChange={(v) => changer("largeur", v)} />
        <Champ etiquette="Épaisseur (m)" valeur={d.epaisseur} onChange={(v) => changer("epaisseur", v)} />
        <Champ etiquette="Pertes (%)" valeur={d.pertes} onChange={(v) => changer("pertes", v)} />
      </div>
      {erreur ? (
        <p className="erreur">{erreur}</p>
      ) : (
        <ul>
          <li><strong>Volume : {fmt(resultat.volume)} m³</strong></li>
          <li>Volume avec pertes : {fmt(resultat.avecPertes)} m³</li>
        </ul>
      )}
      {!erreur && (
        <button onClick={() => onAjouter({
          designation: "Dalle (béton)", quantite: resultat.volume, unite: "m³",
        })}>
          Ajouter au devis
        </button>
      )}
    </section>
  );
}