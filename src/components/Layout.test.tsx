import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Layout from "./Layout.tsx";

describe("Layout", () => {
  it("har header, main och footer", () => {
    render(<Layout antalFavoriter={0}><p>Mitten</p></Layout>);
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });
  it("lägger children inuti main", () => {
    render(<Layout antalFavoriter={0}><p>Mitten</p></Layout>);
    expect(screen.getByRole("main")).toContainElement(screen.getByText("Mitten"));
  });
  it("skickar antalet favoriter vidare till Header", () => {
    render(<Layout antalFavoriter={2}><p>x</p></Layout>);
    expect(screen.getByText("Favoriter: 2")).toBeInTheDocument();
  });
});
