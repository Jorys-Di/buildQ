import Champ from "./Champ";

// Case reliée à un autre formulaire.
// auto : valeur calculée ailleurs (null si ce formulaire est en erreur).
// saisie : null = on suit la valeur automatique, sinon le texte tapé par l'utilisateur.
export default function ChampLie({ etiquette, auto, source, saisie, onSaisir }) {
  const valeurAuto = auto === null ? "" : String(Number(auto.toFixed(3)));
  return (
    <div>
      <Champ etiquette={etiquette} valeur={saisie ?? valeurAuto} onChange={onSaisir} />
      {saisie === null ? (
        <small>Repris de « {source} »</small>
      ) : (
        <button onClick={() => onSaisir(null)}>Reprendre « {source} »</button>
      )}
    </div>
  );
}
