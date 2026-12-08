import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Footer from "./Footer.tsx";

describe("Footer", () => {
  it("är sidans fot (footer)", () => {
    render(<Footer />);
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("visar copyright med årets årtal och namnet", () => {
    render(<Footer />);
    const ar = new Date().getFullYear();
    expect(screen.getByRole("contentinfo")).toHaveTextContent(`© ${ar} Prylbanken`);
  });
});
