import express from "express";
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/categoryController.js";
import { validateCategory } from "../validators/categoryValidator.js";
import { validateRequest } from "../middlewares/validateMiddleware.js";
import { authenticate, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", getCategories);
router.post("/", authenticate, authorizeRoles("admin"), validateCategory, validateRequest, createCategory);
router.put("/:id", authenticate, authorizeRoles("admin"), validateCategory, validateRequest, updateCategory);
router.delete("/:id", authenticate, authorizeRoles("admin"), deleteCategory);

export default router;
