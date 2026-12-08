// Steg 1 · Härledd data: lista ut resultatet av filtret varje gång, lagra det inte.
// Funktionen är "ren": samma indata ger alltid samma utdata och inget ändras utanför.
import type { Filter, Pryl } from "../types.ts";

// Ett filter som inte filtrerar bort något. Används som startvärde och vid "Rensa filter".
export const tomtFilter: Filter = { sok: "", kategori: "Alla", baraLediga: false, maxPris: null };

export function filtreraPrylar(prylar: Pryl[], filter: Filter): Pryl[] {
  // Gör söktexten till små bokstäver en gång, så att "BOR" hittar "Borrmaskin".
  const sok = filter.sok.trim().toLowerCase();

  // filter behåller bara de prylar där ALLA villkor stämmer.
  return prylar.filter((pryl) => {
    const matcharNamn = pryl.namn.toLowerCase().includes(sok); // tom text finns i alla namn
    const matcharKategori = filter.kategori === "Alla" || pryl.kategori === filter.kategori;
    const matcharLedig = !filter.baraLediga || pryl.ledig;
    const matcharPris = filter.maxPris === null || pryl.prisPerDag <= filter.maxPris;
    return matcharNamn && matcharKategori && matcharLedig && matcharPris;
  });
}
