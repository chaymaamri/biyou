import express from "express";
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
app.get("/", (req, res) => {
  res.status(200).json({ message: "API BIYOU fonctionne" });
});

// Routes de l'API
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/messages", messageRoutes);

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
