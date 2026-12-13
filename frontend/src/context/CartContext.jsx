/* eslint-disable react-refresh/only-export-components */
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { CartContext } from "./cartStore";

export { useCart } from "./useCart";

export function CartProvider({ children }) {
  const { t } = useTranslation();
  const [cartItems, setCartItems] = useState([]);
  const [cartNotice, setCartNotice] = useState("");
  const noticeTimer = useRef(null);

  const addToCart = (product) => {
    setCartNotice(product.name);
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setCartNotice(""), 3000);

    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id);

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + product.quantity }
            : item
        );
      }

      return [...currentItems, product];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId)
    );
  };

  const updateQuantity = (productId, quantity) => {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-5 end-5 z-50 rounded-xl bg-pink-500 px-5 py-3 text-sm font-semibold text-white shadow-lg transition duration-300 ${cartNotice ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
      >
        {cartNotice && t("cart.addedMessage", { name: cartNotice })}
      </div>
    </CartContext.Provider>
  );
}
