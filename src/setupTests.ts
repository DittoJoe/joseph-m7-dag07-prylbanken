// Ger oss extra matchers som toBeInTheDocument() och toHaveTextContent()
import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

// Städa efter varje test: ta bort renderade komponenter och töm localStorage,
// annars "läcker" sparad data mellan testerna.
afterEach(() => {
  cleanup();
  localStorage.clear();
});
