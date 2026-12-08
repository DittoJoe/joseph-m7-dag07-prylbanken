import { describe, it, expect } from "vitest";
import { kategoriBeskrivning, beskrivKategori } from "./kategori.ts";

describe("kategori (bonus)", () => {
  it("har en beskrivning för varje kategori", () => {
    for (const text of Object.values(kategoriBeskrivning)) {
      expect(text.length).toBeGreaterThan(5);
    }
  });
  it("beskrivKategori ger rätt text", () => {
    expect(beskrivKategori("Verktyg")).toBe(kategoriBeskrivning.Verktyg);
    expect(beskrivKategori("Teknik")).toBe(kategoriBeskrivning.Teknik);
  });
});
