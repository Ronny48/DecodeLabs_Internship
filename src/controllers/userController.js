import { prisma } from "../config/prisma.js";

export const getUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    const safeUsers = users.map((user) => ({
      ...user,
      id: user.id?.toString(),
    }));

    return res.status(200).json({
      message: "Success",
      data: safeUsers,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Error", data: [] });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { email, name } = req.body;
    const updatedUser = await prisma.user.update({
      where: { id: parseInt(id) },
      data: { email, name },
    });
    return res.status(200).json({
      message: "User updated",
      data: {
        ...updatedUser,
        id: updatedUser.id.toString(),
      },
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Internal server error", data: null });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.user.delete({
      where: { id: parseInt(id) },
    });
    return res.status(200).json({ message: "User deleted", data: null });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Internal server error", data: null });
  }
};
