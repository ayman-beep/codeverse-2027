import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./styles/site.css";
import "./styles/motion.css";
import "./styles/ci.css";
import "./styles/onepage.css";

// show the right version from the first paint
try {
  const saved = localStorage.getItem("cv-aud");
  if (saved === "school" || saved === "uni") document.documentElement.dataset.aud = saved;
} catch { /* private mode */ }

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
