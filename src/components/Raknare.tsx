// Steg 2 · useState: komponentens minne. Ändras state ritar React om komponenten.
import { useState } from "react";

export default function Raknare() {
  // useState(0) ger ett par: [värdet, funktionen som ändrar värdet]. 0 är startvärdet.
  const [antal, setAntal] = useState(0);

  return (
    <div>
      <p>Antal dagar: {antal}</p>
      {/* onClick får en funktion. setAntal(antal + 1) ber React ändra värdet och rita om */}
      <button type="button" onClick={() => setAntal(antal + 1)}>
        Plus
      </button>
      {/* disabled när antal är 0, så att man inte kan gå under noll */}
      <button type="button" onClick={() => setAntal(antal - 1)} disabled={antal === 0}>
        Minus
      </button>
      <button type="button" onClick={() => setAntal(0)}>
        Nollställ
      </button>
    </div>
  );
}
