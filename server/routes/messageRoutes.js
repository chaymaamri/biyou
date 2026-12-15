import express from "express";
import { createMessage, getMessages, deleteMessage } from "../controllers/messageController.js";
import { validateMessage } from "../validators/messageValidator.js";
import { validateRequest } from "../middlewares/validateMiddleware.js";
import { authenticate, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", validateMessage, validateRequest, createMessage);
router.get("/", authenticate, authorizeRoles("admin"), getMessages);
router.delete("/:id", authenticate, authorizeRoles("admin"), deleteMessage);

export default router;
