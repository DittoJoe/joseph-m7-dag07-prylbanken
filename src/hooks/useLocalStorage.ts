// Steg 1 · En egen hook: en funktion som börjar med "use" och som får använda andra hooks.
// useLocalStorage fungerar som useState, men värdet sparas i webbläsaren och finns kvar efter omladdning.
// UPPGIFT:
//   - const [varde, setVarde] = useState<T>(() => { ... });
//       funktionen i useState körs bara en gång. Läs localStorage.getItem(nyckel):
//       null → returnera startvarde, annars JSON.parse(sparat) as T. Lägg allt i try/catch och returnera startvarde vid fel.
//   - useEffect(() => { localStorage.setItem(nyckel, JSON.stringify(varde)); }, [nyckel, varde]);
//   - return [varde, setVarde];
import { useEffect, useState } from "react";
import type { Dispatch, SetStateAction } from "react";

export function useLocalStorage<T>(
  nyckel: string,
  startvarde: T
): [T, Dispatch<SetStateAction<T>>] {
  const [varde, setVarde] = useState<T>(() => {
    try {
      const sparat = window.localStorage.getItem(nyckel);
      if (sparat === null) {
        return startvarde;
      }
      return JSON.parse(sparat) as T;
    } catch {
      return startvarde;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(nyckel, JSON.stringify(varde));
    } catch {
      // Ignorera skrivfel (t.ex. full storage eller blockerad lagring)
    }
  }, [nyckel, varde]);

  return [varde, setVarde];
}
