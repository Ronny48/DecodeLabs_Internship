import { prisma } from "../config/prisma.js";
import argon2 from "argon2";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const createAuthToken = (user) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured");
  }

  return jwt.sign(
    { userId: user.id.toString(), email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.EXPIRATION_TIME || "1h" },
  );
};

const toSafeAuthUser = (user, token) => ({
  id: user.id.toString(),
  email: user.email,
  name: user.name,
  role: user.role,
  createdAt: user.createdAt,
  token,
});

export const addUser = async (req, res) => {
  try {
    const { email, name, password } = req.body;
    if (!email?.trim() || !name?.trim() || !password) {
      return res
        .status(400)
        .json({ message: "All fields are required", data: null });
    }
    const existingUser = await prisma.user.findFirst({
      where: { email: email.trim() },
    });
    if (existingUser) {
      return res
        .status(409)
        .json({ message: "User already exists", data: null });
    }

    const hashedPassword = await argon2.hash(password, {
      memoryCost: 2 ** 16, // 64 MB
      timeCost: 3,
      parallelism: 1,
    });

    const newUser = await prisma.user.create({
      data: {
        email: email.trim(),
        name: name.trim(),
        hashedPassword,
      },
    });

    const token = createAuthToken(newUser);

    return res.status(201).json({
      message: "User added",
      data: toSafeAuthUser(newUser, token),
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Internal server error", data: null });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email?.trim() || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required", data: null });
    }

    if (password.length < 8) {
      return res
        .status(400)
        .json({
          message: "Password must be at least 8 characters long",
          data: null,
        });
    }

    const user = await prisma.user.findFirst({
      where: { email: email.trim() },
    });
    if (!user) {
      return res
        .status(401)
        .json({ message: "Invalid email or password", data: null });
    }

    const isMatch = await argon2.verify(user.hashedPassword, password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ message: "Invalid email or password", data: null });
    }

    const token = createAuthToken(user);

    return res.status(200).json({
      message: "Login successful",
      data: toSafeAuthUser(user, token),
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Internal server error", data: null });
  }
};
