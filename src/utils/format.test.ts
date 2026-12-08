import { describe, it, expect } from "vitest";
import { formatPris } from "./format.ts";

// toLocaleString använder ett särskilt "hårt" mellanslag. \s matchar det, så vi byter till ett vanligt.
const utanHartMellanslag = (text: string) => text.replace(/\s/g, " ");

describe("formatPris", () => {
  it("skriver ett vanligt pris med kr efter", () => {
    expect(formatPris(120)).toBe("120 kr");
  });

  it("sätter mellanrum mellan tusentalen", () => {
    expect(utanHartMellanslag(formatPris(4200))).toBe("4 200 kr");
  });

  it("klarar noll", () => {
    expect(formatPris(0)).toBe("0 kr");
  });

  it("använder komma som decimaltecken", () => {
    expect(formatPris(12.5)).toBe("12,5 kr");
  });
});
