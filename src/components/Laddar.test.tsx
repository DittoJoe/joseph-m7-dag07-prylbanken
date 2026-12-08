import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Laddar from "./Laddar.tsx";

describe("Laddar", () => {
  it("visar en statustext om att prylar laddas", () => {
    render(<Laddar />);
    expect(screen.getByRole("status")).toHaveTextContent("Laddar prylar…");
  });
});
