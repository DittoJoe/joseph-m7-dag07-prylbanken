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
import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage.ts";
import { lanReducer } from "../utils/lanReducer.ts";

export type LanContextVarde = {
  lan: Lan[];
  dispatch: (action: LanAction) => void;
};

const LanContext = createContext<LanContextVarde | null>(null);

export function LanProvider({ children }: { children: ReactNode }) {
  const [lan, setLan] = useLocalStorage<Lan[]>("lan", []);

  function dispatch(action: LanAction) {
    setLan((prev) => lanReducer(prev, action));
  }

  return (
    <LanContext.Provider value={{ lan, dispatch }}>
      {children}
    </LanContext.Provider>
  );
}

export function useLan(): LanContextVarde {
  const varde = useContext(LanContext);
  if (!varde) {
    throw new Error("useLan måste användas inuti en LanProvider");
  }
  return varde;
}
