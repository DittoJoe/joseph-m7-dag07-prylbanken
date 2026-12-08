import { describe, it, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import PrylKort from "./PrylKort.tsx";
import { renderMedLan } from "../test/renderMedLan.tsx";
import type { Pryl } from "../types.ts";

const borrmaskin: Pryl = { id: 1, namn: "Borrmaskin", kategori: "Verktyg", prisPerDag: 40, emoji: "🔧", ledig: true, agare: "Sara" };
const utlanad: Pryl = { ...borrmaskin, id: 3, namn: "Cykelpump", ledig: false };
const ingen = () => {};

describe("PrylKort", () => {
  it("visar namn, kategori, ägare och pris", () => {
    renderMedLan(<PrylKort pryl={borrmaskin} favorit={false} onToggleFavorit={ingen} />);
    expect(screen.getByRole("heading", { level: 3, name: "Borrmaskin" })).toBeInTheDocument();
    expect(screen.getByText("Verktyg")).toBeInTheDocument();
    expect(screen.getByText("Ägare: Sara")).toBeInTheDocument();
    expect(screen.getByText("40 kr per dag")).toBeInTheDocument();
  });
  it("stänger av Låna för en utlånad pryl", () => {
    renderMedLan(<PrylKort pryl={utlanad} favorit={false} onToggleFavorit={ingen} />);
    expect(screen.getByRole("button", { name: "Låna" })).toBeDisabled();
  });
  it("lägger prylen i lånelistan (context) när man trycker Låna", async () => {
    const user = userEvent.setup();
    renderMedLan(<PrylKort pryl={borrmaskin} favorit={false} onToggleFavorit={ingen} />);
    await user.click(screen.getByRole("button", { name: "Låna" }));
    expect(screen.getByRole("button", { name: "I din lista" })).toBeDisabled();
  });
  it("visar I din lista direkt om prylen redan är sparad som lån", () => {
    localStorage.setItem("lan", JSON.stringify([{ pryl: borrmaskin, dagar: 2 }]));
    renderMedLan(<PrylKort pryl={borrmaskin} favorit={false} onToggleFavorit={ingen} />);
    expect(screen.getByRole("button", { name: "I din lista" })).toBeDisabled();
  });
  it("har en favoritknapp som anropar onToggleFavorit", async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();
    renderMedLan(<PrylKort pryl={borrmaskin} favorit={true} onToggleFavorit={onToggle} />);
    const knapp = screen.getByRole("button", { name: "Favorit: Borrmaskin" });
    expect(knapp).toHaveAttribute("aria-pressed", "true");
    await user.click(knapp);
    expect(onToggle).toHaveBeenCalledWith(1);
  });
});
