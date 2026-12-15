import express from "express";
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  patchProduct,
  deleteProduct,
} from "../controllers/productController.js";
import { validateProduct, validateProductPatch } from "../validators/productValidator.js";
import { validateRequest } from "../middlewares/validateMiddleware.js";
import { authenticate, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Routes publiques
router.get("/", getProducts);
router.get("/:id", getProductById);

// Routes réservées à l'administrateur
router.post("/", authenticate, authorizeRoles("admin"), validateProduct, validateRequest, createProduct);
router.put("/:id", authenticate, authorizeRoles("admin"), validateProduct, validateRequest, updateProduct);
router.patch("/:id", authenticate, authorizeRoles("admin"), validateProductPatch, validateRequest, patchProduct);
router.delete("/:id", authenticate, authorizeRoles("admin"), deleteProduct);

export default router;
