import express from "express"
import prisma  from "../lib/prisma"

const router = express.Router();

router.get("/users", async (req, res) => {
    try {
        const users = await prisma.user.findMany();
        res.json(users);
    } catch (error) {
        res.status(500).json({message: "Error fetching users"});
    }
});

router.put("/promote/:id", async (req, res) => {
  const userId = parseInt(req.params.id);

  try {
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { role: "ADMIN" },
    });

    res.json({
      message: "User promoted to admin",
      user: updatedUser,
    });
  } catch (error) {
    res.status(500).json({ message: "Error updating user" });
  }
});

export default router;