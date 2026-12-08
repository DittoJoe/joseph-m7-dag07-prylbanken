import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Lanelista from "./Lanelista.tsx";
import { renderMedLan } from "../test/renderMedLan.tsx";
import { prylar } from "../data/prylar.ts";

// Förladda localStorage så att providern startar med lån i listan.
function medLan() {
  localStorage.setItem("lan", JSON.stringify([{ pryl: prylar[0], dagar: 3 }, { pryl: prylar[1], dagar: 1 }]));
}

describe("Lanelista (via context)", () => {
  it("visar rubriken Mina lån och ett tomt-meddelande", () => {
    renderMedLan(<Lanelista />);
    expect(screen.getByRole("heading", { level: 2, name: "Mina lån" })).toBeInTheDocument();
    expect(screen.getByText("Du har inte lånat något än.")).toBeInTheDocument();
  });
  it("visar en rad per lån med namn, dagar och totalsumma", () => {
    medLan();
    renderMedLan(<Lanelista />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("3 dagar")).toBeInTheDocument();
    expect(screen.getByText("Totalt: 145 kr")).toBeInTheDocument();
  });
  it("ändrar antal dagar med + och −", async () => {
    medLan();
    const user = userEvent.setup();
    renderMedLan(<Lanelista />);
    await user.click(screen.getByRole("button", { name: "Fler dagar: Borrmaskin" }));
    expect(screen.getByText("4 dagar")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Färre dagar: Borrmaskin" }));
    await user.click(screen.getByRole("button", { name: "Färre dagar: Borrmaskin" }));
    expect(screen.getByText("2 dagar")).toBeInTheDocument();
  });
  it("tar bort ett lån och tömmer listan", async () => {
    medLan();
    const user = userEvent.setup();
    renderMedLan(<Lanelista />);
    await user.click(screen.getByRole("button", { name: "Ta bort: Stege" }));
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
    await user.click(screen.getByRole("button", { name: "Töm listan" }));
    expect(screen.getByText("Du har inte lånat något än.")).toBeInTheDocument();
  });
});
