import { body } from "express-validator";

export const validateCategory = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Le nom de la catégorie est obligatoire"),
];
