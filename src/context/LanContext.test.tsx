import { describe, it, expect, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import type { ReactNode } from "react";
import { LanProvider, useLan } from "./LanContext.tsx";
import { prylar } from "../data/prylar.ts";

const wrapper = ({ children }: { children: ReactNode }) => <LanProvider>{children}</LanProvider>;

describe("LanContext", () => {
  it("kastar ett tydligt fel utanför en provider", () => {
    const tyst = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => renderHook(() => useLan())).toThrow("useLan måste användas inuti en LanProvider");
    tyst.mockRestore();
  });
  it("börjar med en tom lista", () => {
    const { result } = renderHook(() => useLan(), { wrapper });
    expect(result.current.lan).toEqual([]);
  });
  it("lägger till ett lån med dispatch", () => {
    const { result } = renderHook(() => useLan(), { wrapper });
    act(() => result.current.dispatch({ typ: "laggTill", pryl: prylar[0] }));
    expect(result.current.lan).toEqual([{ pryl: prylar[0], dagar: 1 }]);
  });
  it("sparar listan i localStorage under nyckeln lan", () => {
    const { result } = renderHook(() => useLan(), { wrapper });
    act(() => result.current.dispatch({ typ: "laggTill", pryl: prylar[1] }));
    expect(JSON.parse(localStorage.getItem("lan") as string)).toEqual([{ pryl: prylar[1], dagar: 1 }]);
  });
  it("läser sparade lån när providern startar", () => {
    localStorage.setItem("lan", JSON.stringify([{ pryl: prylar[0], dagar: 4 }]));
    const { result } = renderHook(() => useLan(), { wrapper });
    expect(result.current.lan).toEqual([{ pryl: prylar[0], dagar: 4 }]);
  });
  it("hanterar flera handlingar efter varandra", () => {
    const { result } = renderHook(() => useLan(), { wrapper });
    act(() => {
      result.current.dispatch({ typ: "laggTill", pryl: prylar[0] });
      result.current.dispatch({ typ: "andraDagar", id: prylar[0].id, dagar: 3 });
    });
    expect(result.current.lan[0].dagar).toBe(3);
  });
});
