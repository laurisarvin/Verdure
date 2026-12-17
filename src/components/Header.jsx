function Header({ sombre, onBasculerTheme }) {
  return (
    <header className="header">
      <a href="#" className="logo">
        Verdure<span>.</span>
      </a>

      <nav>
        <ul className="menu">
          <li><a href="#" className="actif">Accueil</a></li>
          <li><a href="#boutique">Boutique</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </nav>

      <div className="header-actions">
        <button
          type="button"
          className="bouton-theme"
          onClick={onBasculerTheme}
        >
          {sombre ? "Thème clair" : "Thème sombre"}
        </button>

        <a href="#panier" className="bouton bouton-contour">
          Mon panier
        </a>
      </div>
    </header>
  );
}

export default Header;