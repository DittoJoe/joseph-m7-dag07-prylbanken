import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Button from "./Button.tsx";

describe("Button", () => {
  it("visar children som knapptext", () => {
    render(<Button>Låna</Button>);
    expect(screen.getByRole("button", { name: "Låna" })).toBeInTheDocument();
  });
  it("är en type=button så att den inte skickar formulär", () => {
    render(<Button>Hej</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("type", "button");
  });
  it("är aktiv som standard", () => {
    render(<Button>Hej</Button>);
    expect(screen.getByRole("button")).toBeEnabled();
  });
  it("kan stängas av med disabled", () => {
    render(<Button disabled>Hej</Button>);
    expect(screen.getByRole("button")).toBeDisabled();
  });
});
