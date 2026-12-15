import express from "express";
import path from "path";
import dotenv from "dotenv";
import connectDB from "./config/database.js";
import logger from "./middlewares/logger.js";
import { errorMiddleware } from "./middlewares/errorMiddleware.js";

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globaux
app.use(express.json());
app.use(logger);

// Route de test
app.get("/api", (req, res) => {
  res.status(200).json({ message: "API BIYOU fonctionne" });
});

// Routes de l'API
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/messages", messageRoutes);

// En production (Render), Express sert aussi le site React construit dans client/dist
if (process.env.NODE_ENV === "production") {
  const clientDist = path.resolve("../client/dist");
  app.use(express.static(clientDist));

  // Toutes les pages du site (/boutique, /panier...) renvoient index.html : React Router s'occupe du reste
  app.use((req, res, next) => {
    if (req.method === "GET" && !req.path.startsWith("/api")) {
      return res.sendFile(path.join(clientDist, "index.html"));
    }
    next();
  });
}

// Route introuvable (404)
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Gestion centralisée des erreurs (toujours en dernier)
app.use(errorMiddleware);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
