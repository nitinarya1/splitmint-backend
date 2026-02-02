import express from "express";
import { getGroupBalances } from "../controllers/balance.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/:groupId", authMiddleware, getGroupBalances);

export default router;
