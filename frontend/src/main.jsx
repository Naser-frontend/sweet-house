import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "@fontsource-variable/vazirmatn/index.css";
import "@fontsource/lalezar/arabic.css";
import "@fontsource/lalezar/latin-400.css";
import App from "./App.jsx";
import "./index.css";
import "./i18n/index.js";

import { CartProvider } from "./context/CartContext.jsx";
import { FavoritesProvider } from "./context/FavoritesContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CartProvider>
      <FavoritesProvider>
        <App />
      </FavoritesProvider>
    </CartProvider>
  </StrictMode>
);
