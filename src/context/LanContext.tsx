// Steg 3 · Context: dela data med många komponenter utan att skicka props genom varje nivå.
// UPPGIFT:
//   - const LanContext = createContext<LanContextVarde | null>(null);
//   - LanProvider: const [lan, setLan] = useLocalStorage<Lan[]>("lan", []);
//       function dispatch(action) { setLan((prev) => lanReducer(prev, action)); }
//       return <LanContext.Provider value={{ lan, dispatch }}>{children}</LanContext.Provider>;
//   - useLan: const varde = useContext(LanContext); är den null? kasta
//       new Error("useLan måste användas inuti en LanProvider"), annars returnera värdet.
import type { ReactNode } from "react";
import type { Lan, LanAction } from "../types.ts";

export type LanContextVarde = {
  lan: Lan[];
  dispatch: (action: LanAction) => void;
};

export function LanProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export function useLan(): LanContextVarde {
  return { lan: [], dispatch: () => {} };
}
