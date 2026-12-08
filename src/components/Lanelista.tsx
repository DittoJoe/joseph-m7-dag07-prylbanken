// Steg 2 · Komponenten visar listan och skickar HANDLINGAR uppåt. Den ändrar inget själv.
import type { Lan, LanAction } from "../types.ts";
import { MAX_DAGAR, MIN_DAGAR, totalSumma } from "../utils/lanReducer.ts";
import { formatPris } from "../utils/format.ts";
import Card from "./Card.tsx";
import Button from "./Button.tsx";

export default function Lanelista() {
  // Steg 4 · Inga props längre: listan och dispatch kommer från context.
  // UPPGIFT: byt de två raderna nedan mot: const { lan, dispatch } = useLan();
  const lan: Lan[] = [];
  const dispatch = (action: LanAction) => void action;

  if (lan.length === 0) {
    return (
      <Card rubrik="Mina lån">
        <p>Du har inte lånat något än.</p>
      </Card>
    );
  }

  return (
    <Card rubrik="Mina lån">
      <ul className="lan">
        {lan.map(({ pryl, dagar }) => (
          <li key={pryl.id}>
            <span className="lan__namn">{pryl.namn}</span>
            <Button
              variant="sekundar"
              etikett={`Färre dagar: ${pryl.namn}`}
              disabled={dagar <= MIN_DAGAR}
              onClick={() => dispatch({ typ: "andraDagar", id: pryl.id, dagar: dagar - 1 })}
            >
              −
            </Button>
            <span>{dagar} dagar</span>
            <Button
              variant="sekundar"
              etikett={`Fler dagar: ${pryl.namn}`}
              disabled={dagar >= MAX_DAGAR}
              onClick={() => dispatch({ typ: "andraDagar", id: pryl.id, dagar: dagar + 1 })}
            >
              +
            </Button>
            <span className="lan__summa">{formatPris(pryl.prisPerDag * dagar)}</span>
            <Button variant="sekundar" etikett={`Ta bort: ${pryl.namn}`} onClick={() => dispatch({ typ: "taBort", id: pryl.id })}>
              Ta bort
            </Button>
          </li>
        ))}
      </ul>
      <p>
        <strong>Totalt: {formatPris(totalSumma(lan))}</strong>
      </p>
      <Button onClick={() => dispatch({ typ: "tomma" })}>Töm listan</Button>
    </Card>
  );
}
