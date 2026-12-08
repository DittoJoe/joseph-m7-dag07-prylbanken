import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useLocalStorage } from "./useLocalStorage.ts";

describe("useLocalStorage", () => {
  it("ger startvärdet när inget är sparat", () => {
    const { result } = renderHook(() => useLocalStorage("nyckel", [1, 2]));
    expect(result.current[0]).toEqual([1, 2]);
  });
  it("läser ett redan sparat värde", () => {
    localStorage.setItem("nyckel", JSON.stringify([9]));
    const { result } = renderHook(() => useLocalStorage<number[]>("nyckel", []));
    expect(result.current[0]).toEqual([9]);
  });
  it("sparar nya värden i localStorage", () => {
    const { result } = renderHook(() => useLocalStorage<number[]>("nyckel", []));
    act(() => result.current[1]([5, 6]));
    expect(result.current[0]).toEqual([5, 6]);
    expect(JSON.parse(localStorage.getItem("nyckel") as string)).toEqual([5, 6]);
  });
  it("stöder en uppdateringsfunktion som i useState", () => {
    const { result } = renderHook(() => useLocalStorage("antal", 1));
    act(() => result.current[1]((prev) => prev + 1));
    act(() => result.current[1]((prev) => prev + 1));
    expect(result.current[0]).toBe(3);
  });
  it("faller tillbaka på startvärdet vid trasig JSON", () => {
    localStorage.setItem("nyckel", "{inte json");
    const { result } = renderHook(() => useLocalStorage("nyckel", "start"));
    expect(result.current[0]).toBe("start");
  });
});
