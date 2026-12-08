import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Felmeddelande from "./Felmeddelande.tsx";

describe("Felmeddelande", () => {
  it("visar meddelandet som en alert", () => {
    render(<Felmeddelande meddelande="Något gick fel" onForsokIgen={() => {}} />);
    expect(screen.getByRole("alert")).toHaveTextContent("Något gick fel");
  });
  it("anropar onForsokIgen när man klickar på Försök igen", async () => {
    const user = userEvent.setup();
    const onForsokIgen = vi.fn();
    render(<Felmeddelande meddelande="x" onForsokIgen={onForsokIgen} />);
    await user.click(screen.getByRole("button", { name: "Försök igen" }));
    expect(onForsokIgen).toHaveBeenCalledTimes(1);
  });
});
