// Hjälpfunktioner för tester: låtsas-fetch så att testerna aldrig går ut på nätet.
import { vi } from "vitest";
import type { Pryl } from "../types.ts";

// Låtsas-svar: fetch lyckas och ger tillbaka data som JSON.
export function mockaFetchOk(data: Pryl[]) {
  const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => data });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

// Låtsas-svar: servern svarar med ett felkod (t.ex. 500).
export function mockaFetchFel(status = 500) {
  const fetchMock = vi.fn().mockResolvedValue({ ok: false, status, json: async () => ({}) });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

// Låtsas-svar: fetch som aldrig blir klar. Bra för att testa laddningsläget.
export function mockaFetchHang() {
  const fetchMock = vi.fn().mockReturnValue(new Promise(() => {}));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}
