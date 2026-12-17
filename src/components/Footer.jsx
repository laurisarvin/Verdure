function Footer() {
  return (
    <footer className="footer">
      <div className="footer-haut">
        <div className="footer-marque">
          <p className="logo">Verdure<span>.</span></p>
          <p>La jardinerie de votre quartier, depuis 2015.</p>
        </div>
        <div className="footer-colonne">
          <h4>Boutique</h4>
          <ul>
            <li><a href="#">Plantes</a></li>
            <li><a href="#">Pots</a></li>
            <li><a href="#">Accessoires</a></li>
          </ul>
        </div>
        <div className="footer-colonne">
          <h4>Nous trouver</h4>
          <ul>
            <li>8 place des Tilleuls</li>
            <li>Du mardi au samedi</li>
            <li>9 h – 19 h</li>
          </ul>
        </div>
      </div>
      <div className="footer-bas">
        <p>© 2026 Verdure</p>
        <ul className="footer-liens">
          <li><a href="#">Mentions légales</a></li>
          <li><a href="#">CGV</a></li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
