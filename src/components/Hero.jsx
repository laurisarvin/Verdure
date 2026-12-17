function Hero() {
  return (
    <section className="hero">
      <div className="hero-texte">
        <p className="surtitre">Jardinerie de quartier</p>
        <h1>Des plantes faciles,<br />des conseils en plus</h1>
        <p className="intro">
          Plantes d’intérieur, pots et terreau livrés chez vous en 48 h. Et si vous avez
          un doute, nos jardiniers vous répondent.
        </p>
        <div className="hero-boutons">
          <a href="#boutique" className="bouton">Voir la boutique</a>
          <a href="#" className="bouton bouton-contour">Nos conseils</a>
        </div>
      </div>
      <div className="hero-image"></div>
    </section>
  );
}

export default Hero;
