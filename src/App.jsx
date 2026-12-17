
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
  const [recherche, setRecherche] = useState("");

  function basculerTheme() {
    setSombre(!sombre);
  }

  const conseils = [
    {
      titre: "Arroser moins",
      texte:
        "La plupart des plantes meurent à cause d'un excès d'eau. Touchez la terre avant d'arroser.",
    },
    {
      titre: "Tourner le pot",
      texte:
        "Tournez votre plante d'un quart de tour chaque semaine pour favoriser une croissance régulière.",
    },
    {
      titre: "Dépoussiérer les feuilles",
      texte:
        "Nettoyez les feuilles avec un chiffon humide pour qu'elles captent mieux la lumière.",
    },
  ];

  // F1 + F2 : filtrer les plantes par difficulté et par recherche
  const plantesFiltrees = plantes.filter((plante) => {
    const correspondDifficulte =
      difficulte === "toutes" || plante.difficulte === difficulte;

    const texteRecherche = recherche.toLowerCase().trim();

    const correspondRecherche =
      plante.nom.toLowerCase().includes(texteRecherche) ||
      plante.nomLatin.toLowerCase().includes(texteRecherche);

    return correspondDifficulte && correspondRecherche;
  });

  return (
    <div className={sombre ? "app sombre" : "app"}>
      <Header
        sombre={sombre}
        onBasculerTheme={basculerTheme}
      />

      <Bandeau message="Livraison offerte dès 40 € d’achat" />

      <Hero />

      <main>
        <section className="boutique">
          <div className="entete-boutique">
            <h2>Notre boutique</h2>
            <p>Découvrez notre sélection de plantes.</p>
          </div>

          <div className="outils-boutique">
            {/* F2 : recherche par nom commun ou nom latin */}
            <input
              type="text"
              placeholder="Rechercher une plante..."
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
            />

            {/* F1 : filtre par difficulté */}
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

          <p>
            {plantesFiltrees.length} plante
            {plantesFiltrees.length > 1 ? "s" : ""} trouvée
            {plantesFiltrees.length > 1 ? "s" : ""}
          </p>

          <div className="grille-plantes">
            {plantesFiltrees.map((plante) => (
              <CartePlante
                key={plante.id}
                plante={plante}
              />
            ))}
          </div>
        </section>

        <section className="panier">
          <h2>Mon panier</h2>
          <p>Votre panier est vide pour le moment.</p>
        </section>

        <section className="conseils">
          <h2>Nos conseils</h2>

          <div className="grille-conseils">
            {conseils.map((conseil, index) => (
              <Conseil
                key={index}
                titre={conseil.titre}
                texte={conseil.texte}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
