import { useState } from "react";
import { totalLigne, totalDevis, majorer } from "../engine/devis";
import { num, fmt, dateDuJour } from "../format";
import Champ from "./Champ";
const fmtFcfa = (n) => Math.round(n).toLocaleString("fr-FR");

// Classes : "ecran" = caché à l'impression, "papier" = visible seulement à l'impression (voir App.css).
export default function Devis({ lignes, setLignes }) {
  const [taxe, setTaxe] = useState("0");

  const changerPrix = (id, valeur) =>
    setLignes(lignes.map((l) => (l.id === id ? { ...l, prixUnitaire: valeur } : l)));
  const retirer = (id) => setLignes(lignes.filter((l) => l.id !== id));

  let calcul = null;
  let erreur = null;
  try {
    const lignesNum = lignes.map((l) => ({
      quantite: l.quantite, prixUnitaire: num(l.prixUnitaire),
    }));
    const ht = totalDevis(lignesNum);
    calcul = {
      totaux: lignesNum.map(totalLigne),
      ht,
      final: majorer(ht, num(taxe)),
    };
  } catch (e) {
    erreur = e.message;
  }

  return (
    <section className="devis">
      <h2>Devis</h2>
      <p className="papier">Date : {dateDuJour()}</p>
      {lignes.length === 0 ? (
        <p>Aucune ligne. Utilise les boutons « Ajouter au devis » ci-dessus.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Désignation</th><th>Quantité</th>
              <th>Prix unitaire (FCFA)</th><th>Montant (FCFA)</th><th className="ecran"></th>
            </tr>
          </thead>
          <tbody>
            {lignes.map((l, i) => (
              <tr key={l.id}>
                <td>{l.designation}</td>
                <td>{fmt(l.quantite)} {l.unite}</td>
                <td>
                  <input className="ecran" type="number" step="any" min="0" value={l.prixUnitaire}
                         onChange={(e) => changerPrix(l.id, e.target.value)} />
                  <span className="papier">{fmt(num(l.prixUnitaire))}</span>
                </td>
                <td>{calcul ? fmtFcfa(calcul.totaux[i]) : "—"}</td>
                <td className="ecran"><button onClick={() => retirer(l.id)}>Retirer</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div className="grille ecran">
        <Champ etiquette="Taxe / marge (%)" valeur={taxe} onChange={setTaxe} />
      </div>
      {erreur ? (
        <p className="erreur">{erreur}</p>
      ) : (
        calcul && (
          <ul>
            <li>Total avant majoration : {fmtFcfa(calcul.ht)} FCFA</li>
            <li className="papier">Taxe / marge : {fmt(num(taxe))} %</li>
            <li><strong>Total final : {fmtFcfa(calcul.final)} FCFA</strong></li>
          </ul>
        )
      )}

      {calcul && lignes.length > 0 && (
        <button className="ecran" onClick={() => window.print()}>
          Imprimer / enregistrer en PDF
        </button>
      )}
      <p className="papier note">
        Quantités estimées par métré, à faire valider par un professionnel avant travaux.
      </p>
    </section>
  );
}