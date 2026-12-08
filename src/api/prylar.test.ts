import { describe, it, expect, afterEach, vi } from "vitest";
import { hamtaPrylar } from "./prylar.ts";
import { prylar } from "../data/prylar.ts";
import { mockaFetchOk, mockaFetchFel } from "../test/hjalp.ts";
import json from "../../public/prylar.json";

afterEach(() => {
  vi.unstubAllGlobals(); // återställ riktiga fetch efter varje test
});

describe("hamtaPrylar", () => {
  it("hämtar från /prylar.json och ger tillbaka datan", async () => {
    const fetchMock = mockaFetchOk(prylar);
    const resultat = await hamtaPrylar();
    expect(fetchMock).toHaveBeenCalledWith("/prylar.json", expect.anything());
    expect(resultat).toEqual(prylar);
  });
  it("skickar med signalen så att hämtningen kan avbrytas", async () => {
    const fetchMock = mockaFetchOk(prylar);
    const controller = new AbortController();
    await hamtaPrylar(controller.signal);
    expect(fetchMock).toHaveBeenCalledWith("/prylar.json", { signal: controller.signal });
  });
  it("kastar ett fel med statuskoden när servern svarar med fel", async () => {
    mockaFetchFel(500);
    await expect(hamtaPrylar()).rejects.toThrow("Kunde inte hämta prylar (500)");
  });
  it("public/prylar.json innehåller samma data som data/prylar.ts", () => {
    expect(json).toEqual(prylar);
  });
});
