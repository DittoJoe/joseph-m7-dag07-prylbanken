import { describe, it, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Prylar from "./Prylar.tsx";
import { prylar } from "../data/prylar.ts";
import { renderMedLan } from "../test/renderMedLan.tsx";

const ingen = () => {};

describe("Prylar", () => {
  it("har rubriken Prylar att låna och ett kort per pryl", () => {
    renderMedLan(<Prylar prylar={prylar} favoriter={[]} onToggleFavorit={ingen} />);
    expect(screen.getByRole("heading", { level: 2, name: "Prylar att låna" })).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(prylar.length);
  });
  it("visar Inga prylar än. när listan är tom", () => {
    renderMedLan(<Prylar prylar={[]} favoriter={[]} onToggleFavorit={ingen} />);
    expect(screen.getByText("Inga prylar än.")).toBeInTheDocument();
  });
  it("markerar favoriter och skickar vidare klick", async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();
    renderMedLan(<Prylar prylar={prylar} favoriter={[2]} onToggleFavorit={onToggle} />);
    expect(screen.getByRole("button", { name: "Favorit: Stege" })).toHaveAttribute("aria-pressed", "true");
    await user.click(screen.getByRole("button", { name: "Favorit: Borrmaskin" }));
    expect(onToggle).toHaveBeenCalledWith(1);
  });
});
