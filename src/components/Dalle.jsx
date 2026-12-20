import { fmt } from "../format";
import Champ from "./Champ";

// Les valeurs et le résultat sont gardés dans App, car Materiaux en a aussi besoin.
export default function Dalle({ dalle, onChanger, resultat, erreur, onAjouter }) {
  return (
    <section>
      <h2>Dalle</h2>
      <div className="grille">
        <Champ etiquette="Longueur (m)" valeur={dalle.longueur} onChange={(v) => onChanger("longueur", v)} />
        <Champ etiquette="Largeur (m)" valeur={dalle.largeur} onChange={(v) => onChanger("largeur", v)} />
        <Champ etiquette="Épaisseur (m)" valeur={dalle.epaisseur} onChange={(v) => onChanger("epaisseur", v)} />
        <Champ etiquette="Pertes (%)" valeur={dalle.pertes} onChange={(v) => onChanger("pertes", v)} />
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