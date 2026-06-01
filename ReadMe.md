# DecodeLabs Internship API

A small Express.js + Prisma API for managing books and users with a PostgreSQL database.

## Key Features

- CRUD operations for books
- CRUD operations for users
- PostgreSQL data storage using Prisma Client
- JSON request parsing with Express
- Environment-based configuration via `.env`

## Project Structure

- `src/server.js` — configures Express, loads routes, and starts the server
- `src/routes/bookRoute.js` — book API routes
- `src/routes/userRoute.js` — user API routes
- `src/controllers/booksController.js` — book controller logic and Prisma queries
- `src/controllers/userController.js` — user controller logic and Prisma queries
- `src/config/prisma.js` — Prisma client configuration
- `prisma/schema.prisma` — database schema and Prisma model definitions
- `src/API_Test/api.http` — example HTTP requests for manual API testing

## Prerequisites

- Node.js 18 or later
- npm
- PostgreSQL database

## Setup

1. Install dependencies

```bash
npm install
```

2. Copy the example environment file

```bash
cp .env.example .env
```

3. Update `.env` with your PostgreSQL connection string

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
```

4. Generate Prisma client files

```bash
npx prisma generate
```

5. Run database migrations (first time setup)

```bash
npx prisma migrate deploy
```

> For development, you can also use `npx prisma migrate dev` if you want Prisma to create and apply migrations locally.

## Running the App

Start the server in production mode:

```bash
npm start
```

Start the server in development mode with automatic reload:

```bash
npm run dev
```

By default, the server listens on port `5000`. To use a different port:

```bash
PORT=8080 npm start
```

## API Endpoints

### Root

- `GET /`
  - Response: welcome message

### Books

- `GET /api/books`
  - Returns all books
- `GET /api/books/:id`
  - Returns a single book by ID
- `POST /api/books`
  - Creates a new book
- `PUT /api/books/:id`
  - Updates an existing book
- `DELETE /api/books/:id`
  - Deletes a book

#### Book request body

```json
{
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "description": "A Handbook of Agile Software Craftsmanship",
  "userId": 1
}
```

### Users

- `GET /api/users`
  - Returns all users
- `POST /api/users`
  - Creates a new user
- `PUT /api/users/:id`
  - Updates an existing user
- `DELETE /api/users/:id`
  - Deletes a user

#### User request body

```json
{
  "email": "alice@example.com",
  "name": "Alice"
}
```

## Example Requests

List all books:

```http
GET http://localhost:5000/api/books
```

Get a book by ID:

```http
GET http://localhost:5000/api/books/1
```

Create a new book:

```http
POST http://localhost:5000/api/books
Content-Type: application/json

{
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "description": "A Handbook of Agile Software Craftsmanship"
}
```

Create a new user:

```http
POST http://localhost:5000/api/users
Content-Type: application/json

{
  "email": "alice@example.com",
  "name": "Alice"
}
```

## Notes

- The API uses Prisma Client to interact with a PostgreSQL database.
- Book entries may include an optional `userId` to associate a book with a user.
- The generated Prisma client is stored under `src/generated/prisma`.
- If you add new Prisma models or update the schema, run `npx prisma generate` again.

## Available Scripts

- `npm start` — start the server
- `npm run dev` — start the server with `nodemon`
- `npm test` — placeholder test script
