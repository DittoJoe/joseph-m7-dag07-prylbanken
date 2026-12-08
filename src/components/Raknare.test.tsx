import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Raknare from "./Raknare.tsx";

describe("Raknare", () => {
  it("börjar på 0", () => {
    render(<Raknare />);
    expect(screen.getByText("Antal dagar: 0")).toBeInTheDocument();
  });
  it("ökar med Plus", async () => {
    const user = userEvent.setup();
    render(<Raknare />);
    await user.click(screen.getByRole("button", { name: "Plus" }));
    await user.click(screen.getByRole("button", { name: "Plus" }));
    expect(screen.getByText("Antal dagar: 2")).toBeInTheDocument();
  });
  it("minskar med Minus men inte under 0", async () => {
    const user = userEvent.setup();
    render(<Raknare />);
    expect(screen.getByRole("button", { name: "Minus" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Plus" }));
    await user.click(screen.getByRole("button", { name: "Minus" }));
    expect(screen.getByText("Antal dagar: 0")).toBeInTheDocument();
  });
  it("nollställer", async () => {
    const user = userEvent.setup();
    render(<Raknare />);
    await user.click(screen.getByRole("button", { name: "Plus" }));
    await user.click(screen.getByRole("button", { name: "Nollställ" }));
    expect(screen.getByText("Antal dagar: 0")).toBeInTheDocument();
  });
});
