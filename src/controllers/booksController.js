import { prisma } from "../config/prisma.js";

export const getBooks = async (req, res) => {
  try {
    const books = await prisma.book.findMany();
    const safeBooks = books.map((book) => ({
      ...book,
      id: book.id?.toString(),
      userId: book.userId?.toString(),
    }));

    return res.status(200).json({
      message: "Success",
      data: safeBooks,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Error", data: [] });
  }
};

export const getBook = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await prisma.book.findUnique({
      where: { id: parseInt(id) },
    });
    if (!book) {
      return res.status(404).json({ message: "Book not found", data: null });
    }

    const safeBook = {
      ...book,
      id: book.id?.toString(),
      userId: book.userId?.toString(),
    };
    return res.status(200).json({ message: "Success", data: safeBook });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Error", data: null });
  }
};

export const addBook = async (req, res) => {
  try {
    const { title, author, description, userId } = req.body;
    if (!title?.trim() || !author?.trim() || !description?.trim()) {
      return res
        .status(400)
        .json({ message: "All fields are required", data: null });
    }
    const existingBook = await prisma.book.findFirst({
      where: { title: title.trim(), author: author.trim() },
    });
    if (existingBook) {
      return res
        .status(409)
        .json({ message: "Book already exists", data: null });
    }
    const newBook = await prisma.book.create({
      data: {
        title,
        author,
        description,
        userId: userId ? parseInt(userId) : undefined,
      },
    });
    return res.status(201).json({
      message: "Book added",
      data: {
        ...newBook,
        id: newBook.id.toString(),
        userId: newBook.userId?.toString(),
      },
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Internal server error", data: null });
  }
};

export const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, description } = req.body;
    const updatedBook = await prisma.book.update({
      where: { id: parseInt(id) },
      data: { title, author, description },
    });
    return res
      .status(200)
      .json({
        message: "Book updated",
        data: {
          ...updatedBook,
          id: updatedBook.id.toString(),
          userId: updatedBook.userId?.toString(),
        },
      });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Internal server error", data: null });
  }
};

export const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.book.delete({
      where: { id: parseInt(id) },
    });
    return res.status(200).json({ message: "Book deleted", data: null });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Internal server error", data: null });
  }
};
