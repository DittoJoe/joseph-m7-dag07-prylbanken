// Dag 6 · Låna-knappen skickar prylen uppåt. (Favorit från dag 3.): kortet får veta om det är favorit och en funktion att anropa vid klick.
import type { Lan, LanAction, Pryl } from "../types.ts";
import { formatPris } from "../utils/format.ts";
import StatusBadge from "./StatusBadge.tsx";
import Button from "./Button.tsx";
import styles from "./PrylKort.module.css";

type PrylKortProps = {
  pryl: Pryl;
  favorit: boolean;
  // Funktionstyp: tar emot ett tal (id) och ger inget tillbaka (void).
  onToggleFavorit: (id: number) => void;
};

export default function PrylKort({ pryl, favorit, onToggleFavorit }: PrylKortProps) {
  // Steg 4 · Kortet hämtar själv det det behöver från context. Inga props som bara går vidare.
  // UPPGIFT: byt de två raderna nedan mot: const { lan, dispatch } = useLan();
  //          och räkna ut lanad: lan.some((l) => l.pryl.id === pryl.id)
  const lan: Lan[] = [];
  const dispatch = (action: LanAction) => void action;
  const lanad = lan.some((l) => l.pryl.id === pryl.id);

  return (
    <article className={styles.kort}>
      <div className={styles.bild} aria-hidden="true">
        {pryl.emoji}
      </div>
      <h3>{pryl.namn}</h3>
      <p className={styles.kategori}>{pryl.kategori}</p>
      <p className={styles.agare}>Ägare: {pryl.agare}</p>
      <p className={styles.pris}>{formatPris(pryl.prisPerDag)} per dag</p>
      <StatusBadge ledig={pryl.ledig} />
      {/* Avstängd om prylen är utlånad eller redan ligger i Mina lån */}
      <Button disabled={!pryl.ledig || lanad} onClick={() => dispatch({ typ: "laggTill", pryl })}>
        {lanad ? "I din lista" : "Låna"}
      </Button>
      {/* Favoritknapp: pressed berättar om den är nedtryckt. onClick anropar funktionen vi fick som prop. */}
      <Button
        variant="sekundar"
        pressed={favorit}
        etikett={`Favorit: ${pryl.namn}`}
        onClick={() => onToggleFavorit(pryl.id)}
      >
        {favorit ? "♥" : "♡"}
      </Button>
    </article>
  );
}
