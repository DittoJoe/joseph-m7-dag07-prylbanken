// Steg 1 · Hämta data med fetch. Funktionen är async: den ger tillbaka ett Promise (ett löfte om data senare).
import type { Pryl } from "../types.ts";

// signal låter oss avbryta hämtningen (se useEffect i App). ? = valfri.
export async function hamtaPrylar(signal?: AbortSignal): Promise<Pryl[]> {
  const svar = await fetch("/prylar.json", { signal });

  // fetch kastar INTE fel för 404 eller 500. Vi måste kolla svar.ok själva.
  if (!svar.ok) {
    throw new Error(`Kunde inte hämta prylar (${svar.status})`);
  }

  // json() läser svaret som JSON. Vi talar om för TypeScript vad vi förväntar oss.
  return (await svar.json()) as Pryl[];
}
