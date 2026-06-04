import { Router } from "express";
import { protectedRoute } from "../Middleware/authMiddleware.js";
import {
  getBooks,
  getBook,
  addBook,
  updateBook,
  deleteBook,
} from "../controllers/booksController.js";

const books = Router();

books.get("/", protectedRoute, getBooks);

books.get("/:id", protectedRoute, getBook);

books.post("/", protectedRoute, addBook);

books.put("/:id", protectedRoute, updateBook);

books.delete("/:id", protectedRoute, deleteBook);

export default books;
