// Steg 1 · En ren funktion som aldrig ändrar sin indata.
// I React får du ALDRIG ändra state direkt (inte push, inte splice). Du skapar en NY array.
export function toggleFavorit(favoriter: number[], id: number): number[] {
  if (favoriter.includes(id)) {
    // Finns redan: gör en ny array utan id:t. filter ändrar inte originalet.
    return favoriter.filter((f) => f !== id);
  }
  // Finns inte: gör en ny array med id:t sist. ...favoriter "packar upp" den gamla arrayen.
  return [...favoriter, id];
}
