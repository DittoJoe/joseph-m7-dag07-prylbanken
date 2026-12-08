import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Filter from "./Filter.tsx";
import { tomtFilter } from "../utils/filter.ts";

describe("Filter", () => {
  it("har fält för sök, kategori, maxpris och bara lediga", () => {
    render(<Filter filter={tomtFilter} onChange={() => {}} />);
    expect(screen.getByLabelText("Sök")).toBeInTheDocument();
    expect(screen.getByLabelText("Kategori")).toBeInTheDocument();
    expect(screen.getByLabelText("Max pris per dag")).toBeInTheDocument();
    expect(screen.getByLabelText("Bara lediga")).toBeInTheDocument();
  });
  it("visar värdena från filter (kontrollerade fält)", () => {
    render(<Filter filter={{ sok: "bor", kategori: "Sport", baraLediga: true, maxPris: 50 }} onChange={() => {}} />);
    expect(screen.getByLabelText("Sök")).toHaveValue("bor");
    expect(screen.getByLabelText("Kategori")).toHaveValue("Sport");
    expect(screen.getByLabelText("Max pris per dag")).toHaveValue(50);
    expect(screen.getByLabelText("Bara lediga")).toBeChecked();
  });
  it("har alla kategorier plus Alla i rullistan", () => {
    render(<Filter filter={tomtFilter} onChange={() => {}} />);
    const val = screen.getAllByRole("option").map((o) => o.textContent);
    expect(val).toEqual(["Alla", "Verktyg", "Sport", "Fest", "Trädgård", "Teknik"]);
  });
  it("anropar onChange med nytt filter när man skriver i sök", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Filter filter={tomtFilter} onChange={onChange} />);
    await user.type(screen.getByLabelText("Sök"), "b");
    expect(onChange).toHaveBeenLastCalledWith({ ...tomtFilter, sok: "b" });
  });
  it("anropar onChange när man väljer kategori", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Filter filter={tomtFilter} onChange={onChange} />);
    await user.selectOptions(screen.getByLabelText("Kategori"), "Fest");
    expect(onChange).toHaveBeenLastCalledWith({ ...tomtFilter, kategori: "Fest" });
  });
  it("anropar onChange när man kryssar i Bara lediga", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Filter filter={tomtFilter} onChange={onChange} />);
    await user.click(screen.getByLabelText("Bara lediga"));
    expect(onChange).toHaveBeenLastCalledWith({ ...tomtFilter, baraLediga: true });
  });
  it("gör om maxpris till tal, och tomt fält till null", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Filter filter={tomtFilter} onChange={onChange} />);
    await user.type(screen.getByLabelText("Max pris per dag"), "7");
    expect(onChange).toHaveBeenLastCalledWith({ ...tomtFilter, maxPris: 7 });
  });
  it("rensar filtret med Rensa filter", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Filter filter={{ ...tomtFilter, sok: "abc" }} onChange={onChange} />);
    await user.click(screen.getByRole("button", { name: "Rensa filter" }));
    expect(onChange).toHaveBeenCalledWith(tomtFilter);
  });
});
