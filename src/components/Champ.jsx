export default function Champ({ etiquette, valeur, onChange }) {
  return (
    <label>
      {etiquette}
      <input type="number" step="any" min="0" value={valeur}
             onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}