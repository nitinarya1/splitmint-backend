import express from "express";
import {
  createGroup,
  getMyGroups,
  deleteGroup,
} from "../controllers/group.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", authMiddleware, createGroup);
router.get("/", authMiddleware, getMyGroups);
router.delete("/:id", authMiddleware, deleteGroup);

export default router;
