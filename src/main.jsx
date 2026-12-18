import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

// Importing a CSS file makes Vite include it in the app
import "./styles/global.css";
import "./styles/layout.css";
import "./styles/components.css";

// Find the <div id="root"> in index.html and render <App /> inside it
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
