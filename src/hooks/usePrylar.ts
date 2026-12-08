// Steg 2 · Flytta logik ur komponenten till en hook. App blir kortare och hämtningen kan återanvändas.
// UPPGIFT: Flytta hämtningen från App.tsx hit (den ligger kvar där tills du är klar):
//   - state: hamtning (useState<Hamtning>({ status: "laddar" })) och forsok (useState(0))
//   - useEffect med AbortController och hamtaPrylar, precis som i App idag (beroende: [forsok])
//   - function forsokIgen() { setHamtning({ status: "laddar" }); setForsok((f) => f + 1); }
//   - return { hamtning, forsokIgen };
import type { Hamtning } from "../types.ts";

export function usePrylar(): { hamtning: Hamtning; forsokIgen: () => void } {
  return { hamtning: { status: "laddar" }, forsokIgen: () => {} };
}
