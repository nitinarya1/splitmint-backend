import prisma from "../prisma.js";

export const getSettlements = async (req, res) => {
  try {
    const { groupId } = req.params;

    const expenses = await prisma.expense.findMany({
      where: { groupId },
      include: {
        splits: true,
      },
    });

    const balance = {};

    expenses.forEach((expense) => {
      balance[expense.paidById] =
        (balance[expense.paidById] || 0) + expense.amount;

      expense.splits.forEach((split) => {
        balance[split.participantId] =
          (balance[split.participantId] || 0) - split.amount;
      });
    });

    const creditors = [];
    const debtors = [];

    for (const id in balance) {
      if (balance[id] > 0)
        creditors.push({ id, amount: balance[id] });
      if (balance[id] < 0)
        debtors.push({ id, amount: -balance[id] });
    }

    const settlements = [];

    let i = 0,
      j = 0;

    while (i < creditors.length && j < debtors.length) {
      const give = Math.min(creditors[i].amount, debtors[j].amount);

      settlements.push({
        from: debtors[j].id,
        to: creditors[i].id,
        amount: Number(give.toFixed(2)),
      });

      creditors[i].amount -= give;
      debtors[j].amount -= give;

      if (creditors[i].amount === 0) i++;
      if (debtors[j].amount === 0) j++;
    }

    res.json(settlements);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
