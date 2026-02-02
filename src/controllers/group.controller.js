import prisma from "../prisma.js";

export const createGroup = async (req, res) => {
  try {
    const { name } = req.body;

    const userId = req.user.userId;

    const group = await prisma.group.create({
      data: {
        name,
        ownerId: userId,
      },
    });

    res.status(201).json(group);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getMyGroups = async (req, res) => {
  try {
    const userId = req.user.userId;

    const groups = await prisma.group.findMany({
      where: { ownerId: userId },
    });

    res.json(groups);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteGroup = async (req, res) => {
  try {
    const { id } = req.params;

    const userId = req.user.userId;

    const group = await prisma.group.findFirst({
      where: {
        id,
        ownerId: userId,
      },
    });

    if (!group)
      return res.status(404).json({ message: "Group not found" });

    await prisma.group.delete({
      where: { id },
    });

    res.json({ message: "Group deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
