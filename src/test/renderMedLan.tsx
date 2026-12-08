import type { ReactElement } from "react";
import { render } from "@testing-library/react";
import { LanProvider } from "../context/LanContext.tsx";

// Rendera en komponent inuti LanProvider, så att useLan() fungerar i testet.
export function renderMedLan(ui: ReactElement) {
  return render(<LanProvider>{ui}</LanProvider>);
}
