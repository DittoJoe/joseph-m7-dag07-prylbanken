import { describe, it, expect, afterEach, vi } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";
import { usePrylar } from "./usePrylar.ts";
import { prylar } from "../data/prylar.ts";
import { mockaFetchOk, mockaFetchFel } from "../test/hjalp.ts";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("usePrylar", () => {
  it("börjar i laddar-läge", () => {
    mockaFetchOk(prylar);
    const { result } = renderHook(() => usePrylar());
    expect(result.current.hamtning).toEqual({ status: "laddar" });
  });
  it("blir klar med prylarna", async () => {
    mockaFetchOk(prylar);
    const { result } = renderHook(() => usePrylar());
    await waitFor(() => expect(result.current.hamtning.status).toBe("klar"));
    expect(result.current.hamtning).toEqual({ status: "klar", prylar });
  });
  it("ger ett felläge med meddelande", async () => {
    mockaFetchFel(404);
    const { result } = renderHook(() => usePrylar());
    await waitFor(() => expect(result.current.hamtning.status).toBe("fel"));
    expect(result.current.hamtning).toEqual({ status: "fel", meddelande: "Kunde inte hämta prylar (404)" });
  });
  it("hämtar igen med forsokIgen", async () => {
    mockaFetchFel(500);
    const { result } = renderHook(() => usePrylar());
    await waitFor(() => expect(result.current.hamtning.status).toBe("fel"));
    mockaFetchOk(prylar);
    act(() => result.current.forsokIgen());
    await waitFor(() => expect(result.current.hamtning.status).toBe("klar"));
  });
});
