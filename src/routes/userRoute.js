import { Router } from "express";
import { protectedRoute, authorize } from "../Middleware/authMiddleware.js";
import {
  getUsers,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

const users = Router();

users.get("/", protectedRoute, authorize("ADMIN"), getUsers);

users.put("/:id", protectedRoute, updateUser);

users.delete("/:id", protectedRoute, deleteUser);

export default users;
