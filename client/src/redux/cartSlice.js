import { createSlice } from "@reduxjs/toolkit";

// Le panier est relu depuis le localStorage pour ne pas le perdre en rechargeant la page
const initialState = {
  items: (() => {
    try {
      const saved = localStorage.getItem("cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  })(),
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Ajoute un produit (ou augmente sa quantité s'il est déjà dans le panier)
    addToCart: (state, action) => {
      const { product, quantity = 1 } = action.payload;
      const existingItem = state.items.find((item) => item._id === product._id);

      if (existingItem) {
        // On ne dépasse jamais le stock disponible
        existingItem.quantity = Math.min(existingItem.quantity + quantity, product.stock);
      } else {
        state.items.push({
          _id: product._id,
          name: product.name,
          price: product.price,
          image: product.image,
          stock: product.stock,
          quantity: Math.min(quantity, product.stock),
        });
      }
    },

    // Supprime un produit du panier
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item._id !== action.payload);
    },

    // Modifie la quantité d'un produit (toujours entre 1 et le stock)
    updateQuantity: (state, action) => {
      const { productId, quantity } = action.payload;
      const item = state.items.find((item) => item._id === productId);
      if (item && quantity > 0) {
        item.quantity = Math.min(quantity, item.stock || quantity);
      }
    },

    // Vide le panier (après une commande)
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;

// Sélecteurs : nombre d'articles et sous-total du panier
export const selectCartItems = (state) => state.cart.items;

export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectCartSubtotal = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

export default cartSlice.reducer;
