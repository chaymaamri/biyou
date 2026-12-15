import express from "express";
import { getProfile, updateProfile, getUsers } from "../controllers/userController.js";
import { authenticate, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/profile", authenticate, getProfile);
router.put("/profile", authenticate, updateProfile);
router.get("/", authenticate, authorizeRoles("admin"), getUsers);

export default router;
