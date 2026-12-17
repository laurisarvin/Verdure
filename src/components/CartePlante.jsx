
import { formaterPrix } from "../utils/format.js";
import { useState } from "react";

const LIBELLES = {
  facile: "Facile",
  intermediaire: "Intermédiaire",
  expert: "Expert"
};

function CartePlante({ plante }) {

  const [likes, setLikes] = useState(0);
  return (
    <article className="produit">
      <div>
        <div
          className="produit-image"
          style={{ backgroundColor: plante.couleur }}
        ></div>

        <p className="etiquette">
          {LIBELLES[plante.difficulte]}
        </p>

        <h3>{plante.nom}</h3>
        <p className="nom-latin">{plante.nomLatin}</p>
        <button
         type="button"
         className="lien-details"
         onClick={() => setLikes(likes + 1)}
          >
          J’aime ({likes})
         </button>
      </div>

      <div className="produit-bas">
        <p className="prix">{formaterPrix(plante.prix)}</p>
        <button type="button" className="bouton-ajouter">
          Ajouter
        </button>
      </div>
    </article>
  );
}

export default CartePlante;
