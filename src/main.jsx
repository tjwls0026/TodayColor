// src/main.jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import RealHome from "./pages/RealHome.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RealHome/>
  </StrictMode>
);