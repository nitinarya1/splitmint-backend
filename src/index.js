import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";
import groupRoutes from "./routes/group.routes.js";
import participantRoutes from "./routes/participant.routes.js";
import expenseRoutes from "./routes/expense.routes.js";
import balanceRoutes from "./routes/balance.routes.js";
import settlementRoutes from "./routes/settlement.routes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);

app.use("/groups", groupRoutes);
app.use("/participants", participantRoutes);
app.use("/expenses", expenseRoutes);
app.use("/balances", balanceRoutes);
app.use("/settlements", settlementRoutes);

app.get("/", (req, res) => {
  res.send("SplitMint backend is running 🚀");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
