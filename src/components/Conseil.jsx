function Conseil({ titre, texte }) {
  return (
    <article className="conseil">
      <h3>{titre}</h3>
      <p>{texte}</p>
    </article>
  );
}

export default Conseil;