import { createContext, useState, useEffect, useContext } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export default function CartContextProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [cartGlobalCount, setCartGlobalCount] = useState(cart.length);

  function addToCart(product) {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);

      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, count: item.count + 1 } : item
        );
      } else {
        return [...prevCart, { ...product, count: 1 }];
      }
    });
  }

  function addProductCount(product) {
    setCart((cartItems) =>
      cartItems.map((item) =>
        item.id === product.id ? { ...item, count: item.count + 1 } : item
      )
    );
  }

  function decProductCount(product) {
    setCart((cartItems) =>
      cartItems.map((item) =>
        item.id === product.id
          ? { ...item, count: item.count > 1 ? item.count - 1 : 1 }
          : item
      )
    );
  }

  function removeCart(product) {
    const newCart = cart.filter((item) => item.id !== product.id);
    setCart(newCart);
  }

  useEffect(() => {
    setCartGlobalCount(cart.length);
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        addProductCount,
        decProductCount,
        removeCart,
        cartGlobalCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
