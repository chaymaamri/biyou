import { body } from "express-validator";

// Règles pour créer un produit (POST) ou le remplacer (PUT)
export const validateProduct = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Le nom du produit est obligatoire")
    .isLength({ min: 2 })
    .withMessage("Le nom doit contenir au moins 2 caractères"),
  body("price")
    .isFloat({ gt: 0 })
    .withMessage("Le prix doit être supérieur à zéro"),
  body("category")
    .trim()
    .notEmpty()
    .withMessage("La catégorie est obligatoire"),
  body("stock")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Le stock doit être un entier positif"),
  body("oldPrice")
    .optional({ values: "falsy" })
    .isFloat({ gt: 0 })
    .withMessage("L'ancien prix doit être supérieur à zéro"),
];

// Règles pour une modification partielle (PATCH) : tous les champs sont optionnels
export const validateProductPatch = [
  body("name").optional().trim().isLength({ min: 2 }).withMessage("Le nom doit contenir au moins 2 caractères"),
  body("price").optional().isFloat({ gt: 0 }).withMessage("Le prix doit être supérieur à zéro"),
  body("stock").optional().isInt({ min: 0 }).withMessage("Le stock doit être un entier positif"),
];
