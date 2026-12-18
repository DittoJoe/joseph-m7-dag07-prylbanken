// Steg 5 · App blir kort och tydlig: hooks sköter hämtning och sparande, context delar Mina lån.
// UPPGIFT:
//   - byt useState för favoriter mot: const [favoriter, setFavoriter] = useLocalStorage<number[]>("favoriter", []);
//   - byt ut hela useEffect-blocket + hamtning/forsok-state mot: const { hamtning, forsokIgen } = usePrylar();
//   - omslut allt som returneras i <LanProvider> ... </LanProvider> (import från ./context/LanContext.tsx)
import { useState } from "react";
import Layout from "./components/Layout.tsx";
import Prylar from "./components/Prylar.tsx";
import Filter from "./components/Filter.tsx";
import Card from "./components/Card.tsx";
import Laddar from "./components/Laddar.tsx";
import Felmeddelande from "./components/Felmeddelande.tsx";
import Lanelista from "./components/Lanelista.tsx";
import { toggleFavorit } from "./utils/favoriter.ts";
import { filtreraPrylar, tomtFilter } from "./utils/filter.ts";
import type { Filter as FilterTyp } from "./types.ts";
import { usePrylar } from "./hooks/usePrylar.ts";
import { LanProvider } from "./context/LanContext.tsx";
import { useLocalStorage } from "./hooks/useLocalStorage.ts";

export default function App() {
  const [favoriter, setFavoriter] = useLocalStorage<number[]>("favoriter", []);
  const [filter, setFilter] = useState<FilterTyp>(tomtFilter);
  const { hamtning, forsokIgen } = usePrylar();

  function innehall() {
    if (hamtning.status === "laddar") return <Laddar />;
    if (hamtning.status === "fel") {
      return <Felmeddelande meddelande={hamtning.meddelande} onForsokIgen={forsokIgen} />;
    }
    const synliga = filtreraPrylar(hamtning.prylar, filter);
    return (
      <>
        <Filter filter={filter} onChange={setFilter} />
        <p className="antal" aria-live="polite">
          Visar {synliga.length} av {hamtning.prylar.length} prylar
        </p>
        {synliga.length === 0 ? (
          <p>Inga prylar matchar dina filter.</p>
        ) : (
          <Prylar prylar={synliga} favoriter={favoriter} onToggleFavorit={(id) => setFavoriter(toggleFavorit(favoriter, id))} />
        )}
      </>
    );
  }

  return (
   <LanProvider>
      <Layout antalFavoriter={favoriter.length}>
        {innehall()}
        <Lanelista />
        <Card rubrik="Så funkar det">
          <ol>
            <li>Hitta en pryl hos en granne.</li>
            <li>Tryck på Låna.</li>
            <li>Hämta, använd och lämna tillbaka.</li>
          </ol>
        </Card>
      </Layout>
    </LanProvider>
  );
}
