import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice.js";

const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

// Sauvegarde le panier dans le localStorage à chaque modification
store.subscribe(() => {
  try {
    localStorage.setItem("cart", JSON.stringify(store.getState().cart.items));
  } catch {
    // localStorage indisponible : le panier reste en mémoire
  }
});

export default store;
