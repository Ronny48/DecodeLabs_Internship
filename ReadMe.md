# DecodeLabs Backend Project 3

Secure Authentication System built with Express, Prisma, PostgreSQL, Argon2 password hashing, and JWT-protected routes.

This project manages books and users, but the current milestone focuses on authentication security: users register with hashed passwords, log in to receive a JWT, and use that token to access protected API routes.

## Features

- User registration with Argon2 password hashing
- User login with JWT generation
- Protected routes using `Authorization: Bearer <token>`
- Role-based authorization for admin-only user listing
- CRUD operations for books
- User update and delete routes
- PostgreSQL database access through Prisma Client
- Environment-based configuration with `dotenv`

## Tech Stack

- Node.js
- Express
- Prisma
- PostgreSQL
- Argon2
- JSON Web Token

## Project Structure

```text
src/
  server.js                  Express app setup and route mounting
  config/prisma.js           Prisma client configuration
  controllers/
    authController.js        Register and login logic
    booksController.js       Book CRUD logic
    userController.js        User controller logic
  Middleware/
    authMiddleware.js        JWT protection and role authorization
  routes/
    authRoute.js             Auth routes
    bookRoute.js             Protected book routes
    userRoute.js             Protected user routes
  API_Test/api.http          Manual API request examples
prisma/
  schema.prisma              Prisma database schema
  migrations/                Database migrations
```

## Prerequisites

- Node.js 18 or later
- npm
- PostgreSQL database

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create your environment file:

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

3. Update `.env`:

```env
PORT=5000
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
JWT_SECRET="replace_with_a_long_random_secret"
EXPIRATION_TIME="1h"
```

4. Generate the Prisma client:

```bash
npx prisma generate
```

5. Run database migrations:

```bash
npx prisma migrate deploy
```

For local development, you can use:

```bash
npx prisma migrate dev
```

## Running the App

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The API runs on `http://localhost:5000` by default.

## Authentication Flow

1. Register a user with `POST /api/auth/register`.
2. Log in with `POST /api/auth/login`.
3. Copy the returned `token`.
4. Send protected requests with this header:

```http
Authorization: Bearer YOUR_TOKEN_HERE
```

Protected routes return `401 Unauthorized` when the token is missing, invalid, or expired.

## API Endpoints

### Root

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| GET | `/` | No | API welcome route |

### Auth

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | No | Create a user with a hashed password |
| POST | `/api/auth/login` | No | Log in and receive a JWT |

### Books

All book routes require a valid JWT.

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| GET | `/api/books` | JWT | List all books |
| GET | `/api/books/:id` | JWT | Get one book |
| POST | `/api/books` | JWT | Create a book |
| PUT | `/api/books/:id` | JWT | Update a book |
| DELETE | `/api/books/:id` | JWT | Delete a book |

### Users

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| GET | `/api/users` | JWT + ADMIN | List all users |
| PUT | `/api/users/:id` | JWT | Update a user |
| DELETE | `/api/users/:id` | JWT | Delete a user |

## Example Requests

### Register

```http
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "email": "john@example.com",
  "name": "John User",
  "password": "qwertyqwerty"
}
```

### Login

```http
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "qwertyqwerty"
}
```

### Create a Book

```http
POST http://localhost:5000/api/books
Content-Type: application/json
Authorization: Bearer YOUR_TOKEN_HERE

{
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "description": "A Handbook of Agile Software Craftsmanship"
}
```

### Get All Books

```http
GET http://localhost:5000/api/books
Authorization: Bearer YOUR_TOKEN_HERE
```

### Get All Users as Admin

```http
GET http://localhost:5000/api/users
Authorization: Bearer ADMIN_TOKEN_HERE
```

## Database Models

### User

- `id`
- `createdAt`
- `email`
- `hashedPassword`
- `name`
- `role`

### Book

- `id`
- `title`
- `author`
- `description`
- `userId`
- `createdAt`

## Security Notes

- Passwords are hashed with Argon2 before being saved.
- Login compares the submitted password against the stored hash.
- JWTs are signed with `JWT_SECRET`.
- Protected routes require the `Bearer` token format.
- Auth responses do not return `hashedPassword`.
- Admin-only routes use the user's `role` field.

## Available Scripts

| Script | Description |
| --- | --- |
| `npm start` | Start the server |
| `npm run dev` | Start the server with Nodemon |
| `npm test` | Placeholder test script |

