import prisma from "../prisma.js";

export const addParticipant = async (req, res) => {
  try {
    const { name, color } = req.body;
    const { groupId } = req.params;

    // max 3 participants rule
    const count = await prisma.participant.count({
      where: { groupId },
    });

    if (count >= 3) {
      return res
        .status(400)
        .json({ message: "Max 3 participants allowed in a group" });
    }

    const participant = await prisma.participant.create({
      data: {
        name,
        color,
        groupId,
      },
    });

    res.status(201).json(participant);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateParticipant = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, color } = req.body;

    const participant = await prisma.participant.update({
      where: { id },
      data: { name, color },
    });

    res.json(participant);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteParticipant = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.participant.delete({
      where: { id },
    });

    res.json({ message: "Participant removed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
