import { useState } from "react";
import { materiauxBeton, nombreParpaings } from "../engine/materiaux";
import { num, fmt } from "../format";
import Champ from "./Champ";
import ChampLie from "./ChampLie";

// Choisit la quantité à utiliser : celle tapée par l'utilisateur, sinon l'automatique.
function choisirQuantite({ saisie, auto, source }) {
  if (saisie !== null) return num(saisie);
  if (auto === null) throw new Error(`Corrige d'abord le formulaire « ${source} »`);
  return auto;
}

function Beton({ volumeDalle, onAjouter }) {
  const [volumeSaisi, setVolumeSaisi] = useState(null);
  const [b, setB] = useState({
    ciment: "350", sable: "0.4", gravier: "0.8", eau: "175", poidsSac: "50", pertes: "5",
  });
  const changer = (champ, valeur) => setB({ ...b, [champ]: valeur });

  let resultat = null;
  let erreur = null;
  try {
    resultat = materiauxBeton({
      volume: choisirQuantite({ saisie: volumeSaisi, auto: volumeDalle, source: "Dalle" }),
      dosage: {
        ciment: num(b.ciment), sable: num(b.sable), gravier: num(b.gravier), eau: num(b.eau),
      },
      poidsSac: num(b.poidsSac),
      pertePct: num(b.pertes),
    });
  } catch (e) {
    erreur = e.message;
  }

  const ajouterBeton = () => {
    onAjouter({ designation: `Ciment (sacs de ${fmt(num(b.poidsSac))} kg)`, quantite: resultat.sacs, unite: "sacs" });
    onAjouter({ designation: "Sable", quantite: resultat.sable, unite: "m³" });
    onAjouter({ designation: "Gravier", quantite: resultat.gravier, unite: "m³" });
  };

  return (
    <>
      <h3>Béton</h3>
      <div className="grille">
        <ChampLie etiquette="Volume de béton, sans pertes (m³)" auto={volumeDalle} source="Dalle"
                  saisie={volumeSaisi} onSaisir={setVolumeSaisi} />
        <Champ etiquette="Pertes (%)" valeur={b.pertes} onChange={(v) => changer("pertes", v)} />
        <Champ etiquette="Poids d'un sac (kg)" valeur={b.poidsSac} onChange={(v) => changer("poidsSac", v)} />
      </div>
      <p>Dosage pour 1 m³ de béton (exemple à faire valider par un professionnel) :</p>
      <div className="grille">
        <Champ etiquette="Ciment (kg)" valeur={b.ciment} onChange={(v) => changer("ciment", v)} />
        <Champ etiquette="Sable (m³)" valeur={b.sable} onChange={(v) => changer("sable", v)} />
        <Champ etiquette="Gravier (m³)" valeur={b.gravier} onChange={(v) => changer("gravier", v)} />
        <Champ etiquette="Eau (litres)" valeur={b.eau} onChange={(v) => changer("eau", v)} />
      </div>
      {erreur ? (
        <p className="erreur">{erreur}</p>
      ) : (
        <>
          <ul>
            <li><strong>Ciment : {resultat.sacs} sacs</strong> ({fmt(resultat.cimentKg)} kg)</li>
            <li>Sable : {fmt(resultat.sable)} m³</li>
            <li>Gravier : {fmt(resultat.gravier)} m³</li>
            <li>Eau : {fmt(resultat.eau)} litres</li>
          </ul>
          <button onClick={ajouterBeton}>Ajouter au devis</button>
        </>
      )}
    </>
  );
}

function Parpaings({ surfaceMur, onAjouter }) {
  const [surfaceSaisie, setSurfaceSaisie] = useState(null);
  const [p, setP] = useState({
    longueur: "0.5", hauteur: "0.2", joint: "0.01", pertes: "5",
  });
  const changer = (champ, valeur) => setP({ ...p, [champ]: valeur });

  let nombre = null;
  let erreur = null;
  try {
    nombre = nombreParpaings({
      surface: choisirQuantite({ saisie: surfaceSaisie, auto: surfaceMur, source: "Mur" }),
      longueur: num(p.longueur), hauteur: num(p.hauteur),
      joint: num(p.joint), pertePct: num(p.pertes),
    });
  } catch (e) {
    erreur = e.message;
  }

  return (
    <>
      <h3>Parpaings</h3>
      <div className="grille">
        <ChampLie etiquette="Surface de mur, sans pertes (m²)" auto={surfaceMur} source="Mur"
                  saisie={surfaceSaisie} onSaisir={setSurfaceSaisie} />
        <Champ etiquette="Pertes (%)" valeur={p.pertes} onChange={(v) => changer("pertes", v)} />
      </div>
      <p>Dimensions d'un bloc (exemple à adapter) :</p>
      <div className="grille">
        <Champ etiquette="Longueur (m)" valeur={p.longueur} onChange={(v) => changer("longueur", v)} />
        <Champ etiquette="Hauteur (m)" valeur={p.hauteur} onChange={(v) => changer("hauteur", v)} />
        <Champ etiquette="Joint (m)" valeur={p.joint} onChange={(v) => changer("joint", v)} />
      </div>
      {erreur ? (
        <p className="erreur">{erreur}</p>
      ) : (
        <>
          <ul>
            <li><strong>Parpaings : {nombre}</strong></li>
          </ul>
          <button onClick={() => onAjouter({
            designation: "Parpaings", quantite: nombre, unite: "u",
          })}>
            Ajouter au devis
          </button>
        </>
      )}
    </>
  );
}

// volumeDalle (m³) et surfaceMur (m²) viennent d'App ; null si leur formulaire est en erreur.
export default function Materiaux({ volumeDalle, surfaceMur, onAjouter }) {
  return (
    <section>
      <h2>Matériaux</h2>
      <Beton volumeDalle={volumeDalle} onAjouter={onAjouter} />
      <Parpaings surfaceMur={surfaceMur} onAjouter={onAjouter} />
    </section>
  );
}
