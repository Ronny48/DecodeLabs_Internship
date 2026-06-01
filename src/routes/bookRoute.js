import { Router } from "express";
import {
  getBooks,
  getBook,
  addBook,
  updateBook,
  deleteBook,
} from "../controllers/booksController.js";

const books = Router();

books.get("/", getBooks);

books.get("/:id", getBook);

books.post("/", addBook);

books.put("/:id", updateBook);

books.delete("/:id", deleteBook);

export default books;
