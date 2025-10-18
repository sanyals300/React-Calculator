import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Calculation from "./components/Calculation.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
    <Calculation />
  </StrictMode>
);
