import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import StatusBadge from "./StatusBadge.tsx";

describe("StatusBadge", () => {
  it("visar Ledig när ledig är true", () => {
    render(<StatusBadge ledig={true} />);
    expect(screen.getByText("Ledig")).toBeInTheDocument();
  });
  it("visar Utlånad när ledig är false", () => {
    render(<StatusBadge ledig={false} />);
    expect(screen.getByText("Utlånad")).toBeInTheDocument();
  });
});
