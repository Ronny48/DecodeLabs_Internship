import { Router } from "express";
import {
  getUsers,
  addUser,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

const users = Router();

users.get("/", getUsers);

users.post("/", addUser);

users.put("/:id", updateUser);

users.delete("/:id", deleteUser);

export default users;
