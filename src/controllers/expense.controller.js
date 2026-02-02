import prisma from "../prisma.js";

export const addExpense = async (req, res) => {
  try {
    const {
      description,
      amount,
      groupId,
      paidById,
      participants, // array of participantIds
      splitMode, // "equal" | "custom"
      customSplits, // { participantId: amount }
    } = req.body;

    // basic validation
    if (!description || !amount || !groupId || !paidById || !participants) {
      return res.status(400).json({ message: "Missing fields" });
    }

    let splits = [];

    if (splitMode === "equal") {
      const share = Number(amount) / participants.length;

      splits = participants.map((id) => ({
        participantId: id,
        amount: Number(share.toFixed(2)),
      }));
    }

    if (splitMode === "custom") {
      splits = Object.entries(customSplits).map(([pid, amt]) => ({
        participantId: pid,
        amount: Number(amt),
      }));
    }

    const expense = await prisma.expense.create({
      data: {
        description,
        amount: Number(amount),
        groupId,
        paidById,
        splits: {
          create: splits,
        },
      },
      include: { splits: true },
    });

    res.status(201).json(expense);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getGroupExpenses = async (req, res) => {
  try {
    const { groupId } = req.params;

    const expenses = await prisma.expense.findMany({
      where: { groupId },
      include: {
        paidBy: true,
        splits: { include: { participant: true } },
      },
    });

    res.json(expenses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
