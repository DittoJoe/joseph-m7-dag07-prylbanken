// Steg 1 · TypeScript-repetition från modul 5: en vanlig funktion med typer.
// Gör om ett tal till text med "kr" efter: formatPris(4200) ger "4 200 kr".
// pris: number betyder att bara tal får skickas in. : string betyder att funktionen ger tillbaka text.
export function formatPris(pris: number): string {
  // toLocaleString("sv-SE") sätter ett mellanrum mellan tusentalen och komma som decimaltecken.
  return `${pris.toLocaleString("sv-SE")} kr`;
}
