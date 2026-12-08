import type { Pryl } from "../types.ts";

// Vår låtsasdata. På dag 5 flyttar vi den till en fil som hämtas med fetch.
export const prylar: Pryl[] = [
  { id: 1, namn: "Borrmaskin", kategori: "Verktyg", prisPerDag: 40, emoji: "🔧", ledig: true, agare: "Sara" },
  { id: 2, namn: "Stege", kategori: "Verktyg", prisPerDag: 25, emoji: "🪜", ledig: true, agare: "Omar" },
  { id: 3, namn: "Cykelpump", kategori: "Sport", prisPerDag: 10, emoji: "🚲", ledig: false, agare: "Lisa" },
  { id: 4, namn: "Tält 3 personer", kategori: "Sport", prisPerDag: 60, emoji: "⛺", ledig: true, agare: "Johan" },
  { id: 5, namn: "Partytält", kategori: "Fest", prisPerDag: 150, emoji: "🎪", ledig: true, agare: "Emma" },
  { id: 6, namn: "Högtryckstvätt", kategori: "Trädgård", prisPerDag: 80, emoji: "💦", ledig: false, agare: "Karim" },
  { id: 7, namn: "Gräsklippare", kategori: "Trädgård", prisPerDag: 50, emoji: "🌱", ledig: true, agare: "Anna" },
  { id: 8, namn: "Projektor", kategori: "Teknik", prisPerDag: 120, emoji: "📽️", ledig: true, agare: "Peter" },
];
