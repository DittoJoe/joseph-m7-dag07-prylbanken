// Steg 2 · Flytta logik ur komponenten till en hook. App blir kortare och hämtningen kan återanvändas.
// UPPGIFT: Flytta hämtningen från App.tsx hit (den ligger kvar där tills du är klar):
//   - state: hamtning (useState<Hamtning>({ status: "laddar" })) och forsok (useState(0))
//   - useEffect med AbortController och hamtaPrylar, precis som i App idag (beroende: [forsok])
//   - function forsokIgen() { setHamtning({ status: "laddar" }); setForsok((f) => f + 1); }
//   - return { hamtning, forsokIgen };
import { useEffect, useState } from "react";
import { hamtaPrylar } from "../api/prylar.ts";
import type { Hamtning } from "../types.ts";

export function usePrylar(): { hamtning: Hamtning; forsokIgen: () => void } {
  const [hamtning, setHamtning] = useState<Hamtning>({ status: "laddar" });
  const [forsok, setForsok] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    hamtaPrylar(controller.signal)
      .then((prylar) => setHamtning({ status: "klar", prylar }))
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        const meddelande = err instanceof Error ? err.message : "Något gick fel";
        setHamtning({ status: "fel", meddelande });
      });
    return () => controller.abort();
  }, [forsok]);

  function forsokIgen() {
    setHamtning({ status: "laddar" });
    setForsok(forsok + 1);
  }

  return { hamtning, forsokIgen };
}
