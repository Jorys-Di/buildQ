import { useState } from "react";
import { murSurface, murVolume, dalleVolume, avecPertes } from "./engine/grosOeuvre";
import { arrondirQuantite } from "./engine/devis";
import Dalle from "./components/Dalle";
import Fouille from "./components/Fouille";
import Toiture from "./components/Toiture";
import Materiaux from "./components/Materiaux";
import Devis from "./components/Devis";
import "./App.css";

const num = (v) => (v === "" ? 0 : Number(v));
const fmt = (n) => n.toLocaleString("fr-FR", { maximumFractionDigits: 3 });

export default function App() {
  const [mur, setMur] = useState({
    longueur: "5", hauteur: "2.5", epaisseur: "0.15", pertes: "5",
  });
  const [ouvertures, setOuvertures] = useState([
    { largeur: "0.9", hauteur: "2.1", nb: "1" },
  ]);
  const [dalle, setDalle] = useState({
    longueur: "4", largeur: "3", epaisseur: "0.12", pertes: "5",
  });
  const [lignes, setLignes] = useState([]);

  const ajouterLigne = (ligne) =>
    setLignes((anciennes) => [
      ...anciennes,
      {
        ...ligne,
        quantite: arrondirQuantite(ligne.quantite),
        id: crypto.randomUUID(),
        prixUnitaire: "",
      },
    ]);

  const changerMur = (champ, valeur) => setMur({ ...mur, [champ]: valeur });
  const changerDalle = (champ, valeur) => setDalle({ ...dalle, [champ]: valeur });
  const changerOuverture = (i, champ, valeur) =>
    setOuvertures(ouvertures.map((o, j) => (j === i ? { ...o, [champ]: valeur } : o)));
  const ajouter = () =>
    setOuvertures([...ouvertures, { largeur: "", hauteur: "", nb: "1" }]);
  const retirer = (i) => setOuvertures(ouvertures.filter((_, j) => j !== i));

  let resultat = null;
  let erreur = null;
  try {
    const params = {
      longueur: num(mur.longueur),
      hauteur: num(mur.hauteur),
      ouvertures: ouvertures.map((o) => ({
        largeur: num(o.largeur), hauteur: num(o.hauteur), nb: num(o.nb),
      })),
    };
    const surface = murSurface(params);
    const volume = murVolume({ ...params, epaisseur: num(mur.epaisseur) });
    resultat = { surface, volume, avecPertes: avecPertes(volume, num(mur.pertes)) };
  } catch (e) {
    erreur = e.message;
  }

  let resultatDalle = null;
  let erreurDalle = null;
  try {
    const volume = dalleVolume({
      longueur: num(dalle.longueur), largeur: num(dalle.largeur), epaisseur: num(dalle.epaisseur),
    });
    resultatDalle = { volume, avecPertes: avecPertes(volume, num(dalle.pertes)) };
  } catch (e) {
    erreurDalle = e.message;
  }

  const champ = (etiquette, valeur, onChange) => (
    <label>
      {etiquette}
      <input type="number" step="any" min="0" value={valeur}
             onChange={(e) => onChange(e.target.value)} />
    </label>
  );

  return (
    <main>
      <h1>BuildQ</h1>
      <h2>Mur</h2>
      <div className="grille">
        {champ("Longueur (m)", mur.longueur, (v) => changerMur("longueur", v))}
        {champ("Hauteur (m)", mur.hauteur, (v) => changerMur("hauteur", v))}
        {champ("Épaisseur (m)", mur.epaisseur, (v) => changerMur("epaisseur", v))}
        {champ("Pertes (%)", mur.pertes, (v) => changerMur("pertes", v))}
      </div>

      <h3>Ouvertures (portes, fenêtres)</h3>
      {ouvertures.map((o, i) => (
        <div className="grille" key={i}>
          {champ("Largeur (m)", o.largeur, (v) => changerOuverture(i, "largeur", v))}
          {champ("Hauteur (m)", o.hauteur, (v) => changerOuverture(i, "hauteur", v))}
          {champ("Nombre", o.nb, (v) => changerOuverture(i, "nb", v))}
          <button onClick={() => retirer(i)}>Retirer</button>
        </div>
      ))}
      <button onClick={ajouter}>+ Ajouter une ouverture</button>

      <h3>Résultats</h3>
      {erreur ? (
        <p className="erreur">{erreur}</p>
      ) : (
        <>
          <ul>
            <li>Surface brute : {fmt(resultat.surface.brute)} m²</li>
            <li>Ouvertures déduites : {fmt(resultat.surface.deductions)} m²</li>
            <li><strong>Surface nette : {fmt(resultat.surface.nette)} m²</strong></li>
            <li><strong>Volume : {fmt(resultat.volume)} m³</strong></li>
            <li>Volume avec pertes : {fmt(resultat.avecPertes)} m³</li>
          </ul>
          <button onClick={() => ajouterLigne({
            designation: "Mur (surface nette)",
            quantite: resultat.surface.nette,
            unite: "m²",
          })}>
            Ajouter au devis
          </button>
        </>
      )}

      <Dalle dalle={dalle} onChanger={changerDalle}
             resultat={resultatDalle} erreur={erreurDalle} onAjouter={ajouterLigne} />
      <Fouille onAjouter={ajouterLigne} />
      <Toiture onAjouter={ajouterLigne} />
      <Materiaux volumeDalle={resultatDalle?.volume ?? null}
                 surfaceMur={resultat?.surface.nette ?? null}
                 onAjouter={ajouterLigne} />
      <Devis lignes={lignes} setLignes={setLignes} />
    </main>
  );
}