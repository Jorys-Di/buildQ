export const num = (v) => (v === "" ? 0 : Number(v));
export const fmt = (n) => n.toLocaleString("fr-FR", { maximumFractionDigits: 3 });
export const dateDuJour = () => new Date().toLocaleDateString("fr-FR");
