// Bonus · Record<Kategori, string>: ett objekt med EN nyckel för varje kategori.
// TypeScript klagar om du glömmer en kategori eller stavar fel.
import type { Kategori } from "../types.ts";

export const kategoriBeskrivning: Record<Kategori, string> = {
  Verktyg: "Maskiner och handverktyg för hemmet",
  Sport: "Utrustning för friluftsliv och motion",
  Fest: "Allt som behövs när du ska bjuda hem folk",
  Trädgård: "Maskiner för trädgård och tomt",
  Teknik: "Elektronik och prylar med sladd",
};

export function beskrivKategori(kategori: Kategori): string {
  return kategoriBeskrivning[kategori];
}
