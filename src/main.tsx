import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Här "monteras" React i div#root i index.html. Allt annat i appen är komponenter.
const rot = document.getElementById("root");
if (!rot) throw new Error("Hittar inte #root i index.html");

createRoot(rot).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
