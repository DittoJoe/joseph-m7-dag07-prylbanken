// Steg 2 · Kontrollerade inputs: värdet i fältet kommer från state (props), inte från webbläsaren.
// Vid varje tangenttryck anropar vi onChange med ett NYTT filterobjekt (...filter kopierar det gamla).
import type { ChangeEvent } from "react";
import type { Filter as FilterTyp, Kategori } from "../types.ts";
import { kategorier } from "../data/kategorier.ts";
import { tomtFilter } from "../utils/filter.ts";

type FilterProps = {
  filter: FilterTyp;
  onChange: (filter: FilterTyp) => void;
};

export default function Filter({ filter, onChange }: FilterProps) {
  // ChangeEvent<HTMLInputElement> är typen för en händelse från ett <input>.
  function hanteraSok(e: ChangeEvent<HTMLInputElement>) {
    onChange({ ...filter, sok: e.target.value });
  }
  function hanteraKategori(e: ChangeEvent<HTMLSelectElement>) {
    // Värdet från en select är alltid text. Vi vet att det är en av våra kategorier eller "Alla".
    onChange({ ...filter, kategori: e.target.value as Kategori | "Alla" });
  }
  function hanteraLediga(e: ChangeEvent<HTMLInputElement>) {
    onChange({ ...filter, baraLediga: e.target.checked }); // checkbox använder checked, inte value
  }
  function hanteraMaxPris(e: ChangeEvent<HTMLInputElement>) {
    const text = e.target.value;
    // Tomt fält = ingen gräns (null). Annars gör vi om texten till ett tal.
    onChange({ ...filter, maxPris: text === "" ? null : Number(text) });
  }

  return (
    <form className="filter" aria-label="Filtrera prylar" onSubmit={(e) => e.preventDefault()}>
      <label>
        Sök
        <input type="text" value={filter.sok} onChange={hanteraSok} />
      </label>
      <label>
        Kategori
        <select value={filter.kategori} onChange={hanteraKategori}>
          <option value="Alla">Alla</option>
          {kategorier.map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
      </label>
      <label>
        Max pris per dag
        <input type="number" min={0} value={filter.maxPris ?? ""} onChange={hanteraMaxPris} />
      </label>
      <label className="filter__check">
        <input type="checkbox" checked={filter.baraLediga} onChange={hanteraLediga} />
        Bara lediga
      </label>
      <button type="button" onClick={() => onChange(tomtFilter)}>
        Rensa filter
      </button>
    </form>
  );
}
