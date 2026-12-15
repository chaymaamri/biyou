import { validationResult } from "express-validator";

// Renvoie une erreur 400 si les règles de validation ne sont pas respectées
export const validateRequest = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: "Validation failed",
      errors: errors.array(),
    });
  }

  next();
};
