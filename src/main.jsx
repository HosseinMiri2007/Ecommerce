import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ProductsContextProvider from "./context/Api.jsx";
import CartContextProvider from "./context/Cart.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ProductsContextProvider>
      <CartContextProvider>
        <App />
      </CartContextProvider>
    </ProductsContextProvider>
  </StrictMode>
);
