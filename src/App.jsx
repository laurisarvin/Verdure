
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
  const [tri, setTri] = useState("");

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

  // A1 : trier les plantes
  const plantesTriees = [...plantesFiltrees];

  if (tri === "prix-croissant") {
    plantesTriees.sort((a, b) => a.prix - b.prix);
  } else if (tri === "prix-decroissant") {
    plantesTriees.sort((a, b) => b.prix - a.prix);
  } else if (tri === "nom") {
    plantesTriees.sort((a, b) => a.nom.localeCompare(b.nom));
  }

  return (
    <div className={sombre ? "site sombre" : "site"}>
      <Header
        sombre={sombre}
        onBasculerTheme={basculerTheme}
      />

      <Bandeau message="Livraison offerte dès 40 € d’achat" />

      <Hero />

      {/* Boutique et panier : disposition originale */}
      <div className="boutique-page" id="boutique">

        <section className="boutique">
          <div className="boutique-entete">
            <h2>Notre boutique</h2>
            <p>Découvrez notre sélection de plantes.</p>
          </div>

          {/* F1, F2 et A1 : outils de recherche, filtre et tri */}
          <div className="outils">

            {/* F2 : recherche */}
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

            {/* A1 : tri */}
            <select
              value={tri}
              onChange={(e) => setTri(e.target.value)}
            >
              <option value="">Ordre par défaut</option>
              <option value="prix-croissant">Prix croissant</option>
              <option value="prix-decroissant">Prix décroissant</option>
              <option value="nom">Nom (A-Z)</option>
            </select>

          </div>

          {/* Nombre de plantes affichées */}
          <p className="nb-plantes">
            {plantesFiltrees.length} plante
            {plantesFiltrees.length > 1 ? "s" : ""} trouvée
            {plantesFiltrees.length > 1 ? "s" : ""}
          </p>

          {/* Cartes des plantes : classe CSS originale */}
          <div className="produits">
            {plantesTriees.map((plante) => (
              <CartePlante
                key={plante.id}
                plante={plante}
              />
            ))}
          </div>
        </section>

        {/* Panier à droite : disposition originale */}
        <aside className="panier" id="panier">
          <h2>Mon panier</h2>
          <p className="panier-vide">
            Votre panier est vide pour le moment.
          </p>
        </aside>

      </div>

      {/* Conseils */}
      <section className="conseils">
        <h2>Nos conseils</h2>

        {conseils.map((conseil, index) => (
          <Conseil
            key={index}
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
