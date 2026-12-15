import { body } from "express-validator";

export const validateOrder = [
  body("items")
    .isArray({ min: 1 })
    .withMessage("Le panier est vide"),
  body("items.*.product")
    .isMongoId()
    .withMessage("Produit invalide"),
  body("items.*.quantity")
    .isInt({ min: 1 })
    .withMessage("La quantité doit être au moins 1"),
  body("fullName").trim().notEmpty().withMessage("Le nom complet est obligatoire"),
  body("phone")
    .trim()
    .matches(/^(\+216)?\s?\d{8}$/)
    .withMessage("Numéro de téléphone tunisien invalide (8 chiffres)"),
  body("address").trim().notEmpty().withMessage("L'adresse est obligatoire"),
  body("city").trim().notEmpty().withMessage("La ville est obligatoire"),
];

export const validateOrderStatus = [
  body("status")
    .isIn(["en attente", "confirmée", "expédiée", "livrée", "annulée"])
    .withMessage("Statut invalide"),
];
