import express from "express";
import {
  addParticipant,
  updateParticipant,
  deleteParticipant,
} from "../controllers/participant.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/:groupId", authMiddleware, addParticipant);
router.put("/:id", authMiddleware, updateParticipant);
router.delete("/:id", authMiddleware, deleteParticipant);

export default router;
