import { describe, it, expect } from "vitest";
import { lanReducer, totalSumma, MAX_DAGAR } from "./lanReducer.ts";
import { prylar } from "../data/prylar.ts";
import type { Lan } from "../types.ts";

const borr = prylar[0]; // ledig, 40 kr
const stege = prylar[1]; // ledig, 25 kr
const pump = prylar[2]; // utlånad

describe("lanReducer", () => {
  it("laggTill lägger till en pryl med 1 dag", () => {
    expect(lanReducer([], { typ: "laggTill", pryl: borr })).toEqual([{ pryl: borr, dagar: 1 }]);
  });
  it("laggTill lägger inte till samma pryl två gånger", () => {
    const state: Lan[] = [{ pryl: borr, dagar: 3 }];
    expect(lanReducer(state, { typ: "laggTill", pryl: borr })).toEqual(state);
  });
  it("laggTill ignorerar en utlånad pryl", () => {
    expect(lanReducer([], { typ: "laggTill", pryl: pump })).toEqual([]);
  });
  it("taBort tar bort rätt lån", () => {
    const state: Lan[] = [{ pryl: borr, dagar: 1 }, { pryl: stege, dagar: 2 }];
    expect(lanReducer(state, { typ: "taBort", id: borr.id })).toEqual([{ pryl: stege, dagar: 2 }]);
  });
  it("andraDagar ändrar bara rätt lån", () => {
    const state: Lan[] = [{ pryl: borr, dagar: 1 }, { pryl: stege, dagar: 2 }];
    const nytt = lanReducer(state, { typ: "andraDagar", id: stege.id, dagar: 5 });
    expect(nytt).toEqual([{ pryl: borr, dagar: 1 }, { pryl: stege, dagar: 5 }]);
  });
  it("andraDagar går aldrig under 1", () => {
    const state: Lan[] = [{ pryl: borr, dagar: 1 }];
    expect(lanReducer(state, { typ: "andraDagar", id: borr.id, dagar: 0 })[0].dagar).toBe(1);
  });
  it("andraDagar går aldrig över max", () => {
    const state: Lan[] = [{ pryl: borr, dagar: 1 }];
    expect(lanReducer(state, { typ: "andraDagar", id: borr.id, dagar: 99 })[0].dagar).toBe(MAX_DAGAR);
  });
  it("tomma ger en tom lista", () => {
    expect(lanReducer([{ pryl: borr, dagar: 1 }], { typ: "tomma" })).toEqual([]);
  });
  it("ändrar aldrig det gamla statet", () => {
    const state: Lan[] = [{ pryl: borr, dagar: 1 }];
    const kopia = JSON.parse(JSON.stringify(state));
    lanReducer(state, { typ: "andraDagar", id: borr.id, dagar: 4 });
    lanReducer(state, { typ: "laggTill", pryl: stege });
    lanReducer(state, { typ: "taBort", id: borr.id });
    expect(state).toEqual(kopia);
  });
});

describe("totalSumma", () => {
  it("är 0 för en tom lista", () => {
    expect(totalSumma([])).toBe(0);
  });
  it("räknar pris per dag gånger dagar för alla lån", () => {
    const state: Lan[] = [{ pryl: borr, dagar: 3 }, { pryl: stege, dagar: 2 }];
    expect(totalSumma(state)).toBe(40 * 3 + 25 * 2);
  });
});
