// Prylar skickar vidare vilka favoriter som finns och vad som ska hända vid klick.
import type { Pryl } from "../types.ts";
import PrylKort from "./PrylKort.tsx";

type PrylarProps = {
  prylar: Pryl[];
  favoriter: number[]; // id:n på favoritmarkerade prylar
  onToggleFavorit: (id: number) => void; // anropas med id när någon klickar på hjärtat
};

export default function Prylar({ prylar, favoriter, onToggleFavorit }: PrylarProps) {
  if (prylar.length === 0) {
    return <p>Inga prylar än.</p>;
  }

  return (
    <section id="prylar" aria-labelledby="prylar-rubrik">
      <h2 id="prylar-rubrik">Prylar att låna</h2>
      <div className="prylar">
        {prylar.map((pryl) => (
          <PrylKort
            key={pryl.id}
            pryl={pryl}
            favorit={favoriter.includes(pryl.id)}
            onToggleFavorit={onToggleFavorit}
          />
        ))}
      </div>
    </section>
  );
}
