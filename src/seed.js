import argon2 from "argon2";
import { prisma } from "../src/config/prisma.js";

async function main() {
  await prisma.user.create({
    data: {
      name: "Super Admin",
      email: "admin@example.com",
      hashedPassword: await argon2.hash("admin123", 10),
      role: "ADMIN",
    },
  });
}

main();

const books = [
  {
    id: 1,
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt & David Thomas",
    description:
      "A classic guide to software craftsmanship and practical programming principles.",
  },
  {
    id: 2,
    title: "Clean Code",
    author: "Robert C. Martin",
    description:
      "Teaches how to write readable, maintainable, and professional code.",
  },
  {
    id: 3,
    title: "You Don’t Know JS",
    author: "Kyle Simpson",
    description:
      "Deep dive into JavaScript core mechanics and tricky concepts.",
  },
  {
    id: 4,
    title: "Atomic Habits",
    author: "James Clear",
    description:
      "Explains how small habits compound into massive personal growth.",
  },
  {
    id: 5,
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    description:
      "Modern systems design, databases, and distributed architecture explained clearly.",
  },
  {
    id: 6,
    title: "Eloquent JavaScript",
    author: "Marijn Haverbeke",
    description:
      "A beginner-friendly yet deep introduction to JavaScript and programming.",
  },
  {
    id: 7,
    title: "The Alchemist",
    author: "Paulo Coelho",
    description:
      "A philosophical story about following your dreams and destiny.",
  },
  {
    id: 8,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    description:
      "Lessons on money, investing, and financial independence mindset.",
  },
  {
    id: 9,
    title: "Refactoring",
    author: "Martin Fowler",
    description:
      "Techniques for improving existing code without changing its behavior.",
  },
  {
    id: 10,
    title: "Grokking Algorithms",
    author: "Aditya Bhargava",
    description:
      "A visual and simple introduction to algorithms and data structures.",
  },
];
