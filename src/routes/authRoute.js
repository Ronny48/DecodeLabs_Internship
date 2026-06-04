import { Router } from "express";
import { addUser, loginUser } from "../controllers/authController.js";

const auth = Router();

auth.post("/register", addUser);
auth.post("/login", loginUser);

export default auth;
