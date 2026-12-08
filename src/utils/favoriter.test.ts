import { describe, it, expect } from "vitest";
import { toggleFavorit } from "./favoriter.ts";

describe("toggleFavorit", () => {
  it("lägger till ett id som inte finns", () => {
    expect(toggleFavorit([1, 2], 3)).toEqual([1, 2, 3]);
  });
  it("tar bort ett id som redan finns", () => {
    expect(toggleFavorit([1, 2, 3], 2)).toEqual([1, 3]);
  });
  it("fungerar på en tom lista", () => {
    expect(toggleFavorit([], 5)).toEqual([5]);
  });
  it("ändrar aldrig originallistan", () => {
    const original = [1, 2];
    const resultat = toggleFavorit(original, 3);
    expect(original).toEqual([1, 2]);
    expect(resultat).not.toBe(original);
  });
});
