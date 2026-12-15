// Middleware de gestion des erreurs : reçoit les erreurs envoyées avec next(error)
export const errorMiddleware = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  // Erreur de validation Mongoose
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = "Data validation failed";
  }

  // Identifiant MongoDB invalide
  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid ID format";
  }

  // Valeur déjà existante (champ unique)
  if (err.code === 11000) {
    statusCode = 409;
    message = "This value already exists";
  }

  // JSON mal formé dans le body
  if (err.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Invalid JSON";
  }

  if (statusCode === 500) {
    console.error(err);
  }

  res.status(statusCode).json({ message });
};
