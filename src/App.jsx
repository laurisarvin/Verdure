
import { useState } from "react";
import { plantes } from "./data/plantes.js";
import Hero from "./components/Hero.jsx";
import Footer from "./components/Footer.jsx";
import CartePlante from "./components/CartePlante.jsx";
import Header from "./components/Header.jsx";
import Conseil from "./components/Conseil.jsx";
import Bandeau from "./components/Bandeau.jsx";

function App() {
  const [sombre, setSombre] = useState(false);
  const [difficulte, setDifficulte] = useState("toutes");

  const conseils = [
    {
      titre: "Arroser moins",
      texte: "La plupart des plantes meurent d’un excès d’eau, touchez la terre avant d’arroser.",
    },
    {
      titre: "Tourner le pot",
      texte: "Un quart de tour chaque semaine pour une pousse bien droite.",
    },
    {
      titre: "Dépoussiérer",
      texte: "Un chiffon humide sur les feuilles, elles captent mieux la lumière.",
    },
  ];

  function basculerTheme() {
    setSombre(!sombre);
  }

  // F1 : filtrer les plantes par difficulté
  const plantesFiltrees =
    difficulte === "toutes"
      ? plantes
      : plantes.filter((plante) => plante.difficulte === difficulte);

  return (
    <div className={sombre ? "site sombre" : "site"}>
      <Header
        sombre={sombre}
        onBasculerTheme={basculerTheme}
      />

      <Bandeau message="Livraison offerte dès 40 € d’achat" />

      <Hero />

      <div className="boutique-page" id="boutique">
        <section className="boutique">
          <div className="boutique-entete">
            <h2>Toutes nos plantes</h2>
            <p className="nb-plantes">
              {plantesFiltrees.length} plantes
            </p>
          </div>

          <div className="outils">
            <input
              type="search"
              placeholder="Rechercher une plante…"
            />

            <select
              value={difficulte}
              onChange={(e) => setDifficulte(e.target.value)}
            >
              <option value="toutes">Toutes les difficultés</option>
              <option value="facile">Facile</option>
              <option value="intermediaire">Intermédiaire</option>
              <option value="expert">Expert</option>
            </select>
          </div>

          <div className="produits">
            {plantesFiltrees.map((plante) => (
              <CartePlante
                key={plante.id}
                plante={plante}
              />
            ))}
          </div>
        </section>

        <aside className="panier" id="panier">
          <h2>Mon panier (0)</h2>
          <p className="panier-vide">Votre panier est vide.</p>
          <p className="panier-total">Total : 0,00 €</p>
          <button type="button" className="bouton">
            Vider le panier
          </button>
        </aside>
      </div>

      <section className="conseils">
        {conseils.map((conseil) => (
          <Conseil
            key={conseil.titre}
            titre={conseil.titre}
            texte={conseil.texte}
          />
        ))}
      </section>

      <Footer />
    </div>
  );
}

export default App;
