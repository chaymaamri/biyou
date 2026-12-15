import { body } from "express-validator";

export const validateMessage = [
  body("name").trim().notEmpty().withMessage("Le nom est obligatoire"),
  body("email").trim().isEmail().withMessage("Email invalide"),
  body("message")
    .trim()
    .isLength({ min: 10 })
    .withMessage("Le message doit contenir au moins 10 caractères"),
];
