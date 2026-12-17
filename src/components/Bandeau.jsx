
import { useState } from "react";

function Bandeau({ message }) {
  const [visible, setVisible] = useState(true);

  if (!visible) {
    return null;
  }

  return (
    <div className="bandeau">
      <p>{message}</p>

      <button type="button" onClick={() => setVisible(false)}>
        Fermer
      </button>
    </div>
  );
}

export default Bandeau;
