import prisma from "../prisma.js";

export const getGroupBalances = async (req, res) => {
  try {
    const { groupId } = req.params;

    const expenses = await prisma.expense.findMany({
      where: { groupId },
      include: {
        paidBy: true,
        splits: { include: { participant: true } },
      },
    });

    const balanceMap = {};

    expenses.forEach((expense) => {
      const payer = expense.paidById;

      if (!balanceMap[payer]) balanceMap[payer] = 0;
      balanceMap[payer] += expense.amount;

      expense.splits.forEach((split) => {
        if (!balanceMap[split.participantId])
          balanceMap[split.participantId] = 0;

        balanceMap[split.participantId] -= split.amount;
      });
    });

    const result = Object.entries(balanceMap).map(([id, amount]) => ({
      participantId: id,
      balance: Number(amount.toFixed(2)),
    }));

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
