// Steg 1 · En reducer är en ren funktion: (gammalt state, handling) → nytt state.
// Den ändrar ALDRIG det gamla statet. Den bygger en ny lista. Det gör den enkel att testa utan React.
import type { Lan, LanAction } from "../types.ts";

export const MIN_DAGAR = 1;
export const MAX_DAGAR = 14;

// Hjälp som hindrar oss från att glömma en handling i switch. Om alla fall är hanterade är action av typen never.
function ingenMer(action: never): never {
  throw new Error(`Okänd handling: ${JSON.stringify(action)}`);
}

export function lanReducer(state: Lan[], action: LanAction): Lan[] {
  switch (action.typ) {
    case "laggTill": {
      // En utlånad pryl går inte att låna, och samma pryl läggs inte till två gånger.
      if (!action.pryl.ledig) return state;
      if (state.some((l) => l.pryl.id === action.pryl.id)) return state;
      return [...state, { pryl: action.pryl, dagar: MIN_DAGAR }];
    }
    case "taBort":
      return state.filter((l) => l.pryl.id !== action.id);
    case "andraDagar": {
      // Håll dagar mellan 1 och 14. Math.min/Math.max "klämmer fast" värdet.
      const dagar = Math.min(MAX_DAGAR, Math.max(MIN_DAGAR, action.dagar));
      // map ger en NY lista där bara rätt lån byts ut. {...l, dagar} kopierar l med nytt dagar.
      return state.map((l) => (l.pryl.id === action.id ? { ...l, dagar } : l));
    }
    case "tomma":
      return [];
    default:
      return ingenMer(action);
  }
}

// Summa för hela listan: pris per dag gånger antal dagar, för alla lån.
export function totalSumma(lan: Lan[]): number {
  return lan.reduce((summa, l) => summa + l.pryl.prisPerDag * l.dagar, 0);
}
