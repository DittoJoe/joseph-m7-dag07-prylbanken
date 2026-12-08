import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Card from "./Card.tsx";

describe("Card", () => {
  it("visar sina children", () => {
    render(<Card><p>Innehåll</p></Card>);
    expect(screen.getByText("Innehåll")).toBeInTheDocument();
  });
  it("visar rubriken (nivå 2) när den skickas in", () => {
    render(<Card rubrik="Rubrik"><p>x</p></Card>);
    expect(screen.getByRole("heading", { level: 2, name: "Rubrik" })).toBeInTheDocument();
  });
  it("visar ingen rubrik när den saknas", () => {
    render(<Card><p>x</p></Card>);
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
  });
});
