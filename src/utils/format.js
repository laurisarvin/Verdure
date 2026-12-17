// Outil fourni : formaterPrix(24.9) renvoie "24,90 €".
export const formaterPrix = (prix) => `${prix.toFixed(2).replace(".", ",")} €`;
