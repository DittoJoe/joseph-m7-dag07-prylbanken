import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// Vite bygger appen, Vitest kör testerna. Samma fil styr båda.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom", // låtsas-webbläsare så att komponenter kan renderas i test
    setupFiles: "./src/setupTests.ts",
  },
});
