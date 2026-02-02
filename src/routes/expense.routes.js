import express from "express";
import {
  addExpense,
  getGroupExpenses,
} from "../controllers/expense.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", authMiddleware, addExpense);
router.get("/:groupId", authMiddleware, getGroupExpenses);

export default router;
