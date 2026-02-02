import express from "express";
import { getSettlements } from "../controllers/settlement.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/:groupId", authMiddleware, getSettlements);

export default router;
