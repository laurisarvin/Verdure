import { formaterPrix } from "../utils/format.js";

function Panier({ lignes, onRetirer, onVider }) {
  const total = lignes.reduce((somme, ligne) => somme + ligne.prix, 0);

  return (
    <aside className="panier" id="panier">
      <h2>Mon panier ({lignes.length})</h2>

      {lignes.length === 0 ? (
        <p className="panier-vide">Votre panier est vide.</p>
      ) : (
        <ul>
          {lignes.map((ligne) => (
            <li key={ligne.cle}>
              <span>
                {ligne.nom} · {formaterPrix(ligne.prix)}
              </span>
              <button type="button" className="panier-retirer" onClick={() => onRetirer(ligne.cle)}>
                Retirer
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="panier-total">Total : {formaterPrix(total)}</p>
      <button type="button" className="bouton" onClick={onVider}>
        Vider le panier
      </button>
    </aside>
  );
}

export default Panier;