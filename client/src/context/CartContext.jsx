import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  // Le panier est gardé dans le localStorage pour ne pas le perdre en rechargeant la page
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(items));
  }, [items]);

  function addToCart(product, quantity = 1) {
    setItems((current) => {
      const existing = current.find((item) => item._id === product._id);
      if (existing) {
        // Produit déjà dans le panier : on augmente la quantité (sans dépasser le stock)
        return current.map((item) =>
          item._id === product._id
            ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) }
            : item
        );
      }
      return [
        ...current,
        {
          _id: product._id,
          name: product.name,
          price: product.price,
          image: product.image,
          stock: product.stock,
          quantity,
        },
      ];
    });
  }

  function updateQuantity(id, quantity) {
    setItems((current) =>
      current.map((item) => (item._id === id ? { ...item, quantity } : item))
    );
  }

  function removeFromCart(id) {
    setItems((current) => current.filter((item) => item._id !== id));
  }

  function clearCart() {
    setItems([]);
  }

  let count = 0;
  let subtotal = 0;
  for (const item of items) {
    count += item.quantity;
    subtotal += item.price * item.quantity;
  }

  return (
    <CartContext.Provider
      value={{ items, count, subtotal, addToCart, updateQuantity, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
