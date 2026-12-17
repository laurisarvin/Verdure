// Presque tout le site est écrit dans ce seul composant.
// Hero et Footer sont déjà extraits : servez-vous-en comme modèles.
// Partie 1 du TP : extraire CartePlante et Header.

import { useState } from "react";
import { plantes } from "./data/plantes.js";
import { formaterPrix } from "./utils/format.js";
import Hero from "./components/Hero.jsx";
import Footer from "./components/Footer.jsx";

const LIBELLES = { facile: "Facile", intermediaire: "Intermédiaire", expert: "Expert" };

function App() {
  const [sombre, setSombre] = useState(false);

  function basculerTheme() {
    setSombre(!sombre);
  }

  return (
    <div className={sombre ? "site sombre" : "site"}>
      <header className="header">
        <a href="#" className="logo">Verdure<span>.</span></a>
        <nav>
          <ul className="menu">
            <li><a href="#" className="actif">Accueil</a></li>
            <li><a href="#boutique">Boutique</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </nav>
        <div className="header-actions">
          <button type="button" className="bouton-theme" onClick={basculerTheme}>
            Thème sombre
          </button>
          <a href="#panier" className="bouton bouton-contour">Mon panier</a>
        </div>
      </header>

      <Hero />

      <div className="boutique-page" id="boutique">
        <section className="boutique">
          <div className="boutique-entete">
            <h2>Toutes nos plantes</h2>
            <p className="nb-plantes">{plantes.length} plantes</p>
          </div>

          <div className="outils">
            <input type="search" placeholder="Rechercher une plante…" />
            <select>
              <option value="toutes">Toutes les difficultés</option>
              <option value="facile">Facile</option>
              <option value="intermediaire">Intermédiaire</option>
              <option value="expert">Expert</option>
            </select>
          </div>

          <div className="produits">
            {plantes.map((plante) => (
              <article className="produit" key={plante.id}>
                <div>
                  <div className="produit-image" style={{ backgroundColor: plante.couleur }}></div>
                  <p className="etiquette">{LIBELLES[plante.difficulte]}</p>
                  <h3>{plante.nom}</h3>
                  <p className="nom-latin">{plante.nomLatin}</p>
                </div>
                <div className="produit-bas">
                  <p className="prix">{formaterPrix(plante.prix)}</p>
                  <button type="button" className="bouton-ajouter">Ajouter</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="panier" id="panier">
          <h2>Mon panier (0)</h2>
          <p className="panier-vide">Votre panier est vide.</p>
          <p className="panier-total">Total : 0,00 €</p>
          <button type="button" className="bouton">Vider le panier</button>
        </aside>
      </div>

      <Footer />
    </div>
  );
}

export default App;
