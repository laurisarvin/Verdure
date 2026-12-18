import { useState } from "react";
import { plantes } from "./data/plantes.js";
import Hero from "./components/Hero.jsx";
import Footer from "./components/Footer.jsx";
import CartePlante from "./components/CartePlante.jsx";
import Header from "./components/Header.jsx";
import Conseil from "./components/Conseil.jsx";
import Bandeau from "./components/Bandeau.jsx";
import Panier from "./components/Panier.jsx";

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

function App() {
  const [sombre, setSombre] = useState(false);
  const [difficulte, setDifficulte] = useState("toutes");
  const [recherche, setRecherche] = useState("");
  const [panier, setPanier] = useState([]);
  const [tri, setTri] = useState("");

  function basculerTheme() {
    setSombre(!sombre);
  }

  // F3
  function reinitialiser() {
    setRecherche("");
    setDifficulte("toutes");
  }

  // F4
  function ajouter(plante) {
    const ligne = {
      cle: crypto.randomUUID(),
      nom: plante.nom,
      prix: plante.prix,
    };
    setPanier([...panier, ligne]);
  }

  function retirer(cle) {
    setPanier(panier.filter((ligne) => ligne.cle !== cle));
  }

  function vider() {
    setPanier([]);
  }

  // F1 + F2 : liste calculée (pas un état)
  const texteRecherche = recherche.toLowerCase().trim();
  const plantesFiltrees = plantes.filter((plante) => {
    const correspondDifficulte =
      difficulte === "toutes" || plante.difficulte === difficulte;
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
      <Header sombre={sombre} onBasculerTheme={basculerTheme} />

      <Bandeau message="Livraison offerte dès 40 € d’achat" />

      <Hero />

      <div className="boutique-page" id="boutique">
        <section className="boutique">
          <div className="boutique-entete">
            <h2>Toutes nos plantes</h2>
            <p className="nb-plantes">
              {plantesFiltrees.length} plante
              {plantesFiltrees.length > 1 ? "s" : ""}
            </p>
          </div>

          <div className="outils">
            <input
              type="search"
              placeholder="Rechercher une plante…"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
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

          {plantesFiltrees.length === 0 ? (
            <div className="message-vide">
              <p>Aucune plante ne correspond à votre recherche.</p>
              <button type="button" className="bouton" onClick={reinitialiser}>
                Réinitialiser
              </button>
            </div>
          ) : (
            <div className="produits">
              {plantesFiltrees.map((plante) => (
                <CartePlante
                  key={plante.id}
                  plante={plante}
                  onAjouter={ajouter}
                />
              ))}
            </div>
          )}
        </section>

        <Panier lignes={panier} onRetirer={retirer} onVider={vider} />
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