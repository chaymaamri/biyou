// Informations de la boutique (à modifier ici)
export const SHOP = {
  name: "BIYOU",
  phone: "+216 00 000 000",
  email: "contact@biyou.tn",
  address: "Tunis, Tunisie",
  instagram: "https://www.instagram.com/",
};

// Mêmes valeurs que dans server/controllers/orderController.js
export const SHIPPING_FEE = 8;
export const FREE_SHIPPING_FROM = 150;

export const MATERIALS = ["Or", "Plaqué or", "Argent", "Acier inoxydable", "Pierres naturelles"];

export const ORDER_STATUSES = ["en attente", "confirmée", "expédiée", "livrée", "annulée"];

// Affiche un prix : 189 -> "189,000 DT"
export function formatPrice(price) {
  return Number(price).toFixed(3).replace(".", ",") + " DT";
}

// Affiche une date : "15/12/2026"
export function formatDate(date) {
  return new Date(date).toLocaleDateString("fr-TN");
}
