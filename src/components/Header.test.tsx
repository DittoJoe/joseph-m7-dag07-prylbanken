import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Header from "./Header.tsx";

describe("Header", () => {
  it("är sidans topp (header) med Prylbanken som rubrik nivå 1", () => {
    render(<Header antalFavoriter={0} />);
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Prylbanken" })).toBeInTheDocument();
  });
  it("visar sloganen och menyn med tre länkar", () => {
    render(<Header antalFavoriter={0} />);
    expect(screen.getByText("Låna prylar av dina grannar")).toBeInTheDocument();
    const meny = screen.getByRole("navigation", { name: "Huvudmeny" });
    expect(Array.from(meny.querySelectorAll("a")).map((a) => a.textContent)).toEqual(["Start", "Prylar", "Om oss"]);
  });
  it("visar antalet favoriter", () => {
    render(<Header antalFavoriter={3} />);
    expect(screen.getByText("Favoriter: 3")).toBeInTheDocument();
  });
  it("visar 0 favoriter från början", () => {
    render(<Header antalFavoriter={0} />);
    expect(screen.getByText("Favoriter: 0")).toBeInTheDocument();
  });
});
