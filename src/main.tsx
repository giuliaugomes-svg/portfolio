import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./design-system/tokens.css";
import "./design-system/typography.css";
import "./index.css";
import "./design-system/theme-pastel.css";
import "./design-system/theme-terre.css";
import "./design-system/theme-plum.css";

// Colour theme: set at build time (VITE_THEME=pastel, terre or plum) for the alternative palettes.
if (import.meta.env.VITE_THEME) {
  document.documentElement.dataset.theme = import.meta.env.VITE_THEME;
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
