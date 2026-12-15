import express from "express";
import {
  createOrder,
  getMyOrders,
  getOrderById,
  getOrders,
  updateOrderStatus,
  getStats,
} from "../controllers/orderController.js";
import { validateOrder, validateOrderStatus } from "../validators/orderValidator.js";
import { validateRequest } from "../middlewares/validateMiddleware.js";
import { authenticate, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Toutes les routes des commandes demandent d'être connecté
router.use(authenticate);

// Client
router.post("/", validateOrder, validateRequest, createOrder);
router.get("/mine", getMyOrders);

// Admin (les routes fixes comme /stats sont déclarées AVANT /:id)
router.get("/stats", authorizeRoles("admin"), getStats);
router.get("/", authorizeRoles("admin"), getOrders);
router.patch("/:id/status", authorizeRoles("admin"), validateOrderStatus, validateRequest, updateOrderStatus);

// Client propriétaire ou admin
router.get("/:id", getOrderById);

export default router;
