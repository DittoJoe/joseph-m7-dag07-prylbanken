import { describe, it, expect } from "vitest";
import { filtreraPrylar, tomtFilter } from "./filter.ts";
import { prylar } from "../data/prylar.ts";

describe("filtreraPrylar", () => {
  it("returnerar alla prylar med tomt filter", () => {
    expect(filtreraPrylar(prylar, tomtFilter)).toHaveLength(prylar.length);
  });
  it("söker i namnet utan hänsyn till stora och små bokstäver", () => {
    const res = filtreraPrylar(prylar, { ...tomtFilter, sok: "BOR" });
    expect(res.map((p) => p.namn)).toEqual(["Borrmaskin"]);
  });
  it("ignorerar mellanslag runt söktexten", () => {
    expect(filtreraPrylar(prylar, { ...tomtFilter, sok: "  stege " })).toHaveLength(1);
  });
  it("filtrerar på kategori", () => {
    const res = filtreraPrylar(prylar, { ...tomtFilter, kategori: "Trädgård" });
    expect(res.map((p) => p.namn)).toEqual(["Högtryckstvätt", "Gräsklippare"]);
  });
  it("visar bara lediga när baraLediga är true", () => {
    const res = filtreraPrylar(prylar, { ...tomtFilter, baraLediga: true });
    expect(res.every((p) => p.ledig)).toBe(true);
    expect(res).toHaveLength(6);
  });
  it("filtrerar på maxpris (gränsen ingår)", () => {
    const res = filtreraPrylar(prylar, { ...tomtFilter, maxPris: 40 });
    expect(res.map((p) => p.namn)).toEqual(["Borrmaskin", "Stege", "Cykelpump"]);
  });
  it("kombinerar flera villkor", () => {
    const res = filtreraPrylar(prylar, { sok: "", kategori: "Trädgård", baraLediga: true, maxPris: 100 });
    expect(res.map((p) => p.namn)).toEqual(["Gräsklippare"]);
  });
  it("ger tom lista när inget matchar", () => {
    expect(filtreraPrylar(prylar, { ...tomtFilter, sok: "xyz" })).toEqual([]);
  });
  it("ändrar inte den ursprungliga listan", () => {
    const kopia = [...prylar];
    filtreraPrylar(prylar, { ...tomtFilter, sok: "bor" });
    expect(prylar).toEqual(kopia);
  });
});
