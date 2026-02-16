# RapidRecall ⚡

A MERN stack flashcard application for creating, organizing, and reviewing flashcards by category.

## Features

- **Create flashcards** with a title and category assignment
- **Persistent storage** in MongoDB — data survives browser/server restarts
- **Duplicate prevention** — no two cards can share the same title within a category
- **Category filtering & search** — quickly find cards across all categories
- **Toast notifications** — instant visual feedback on card creation/deletion
- **Responsive design** — works on desktop and mobile

## Tech Stack

| Layer     | Technology           |
|-----------|---------------------|
| Frontend  | React 18, React Router, Axios |
| Backend   | Node.js, Express.js |
| Database  | MongoDB, Mongoose   |
| Styling   | Custom CSS          |

## Project Structure

```
RapidRecall/
├── backend/
│   ├── config/db.js            # MongoDB connection
│   ├── controllers/            # Request handlers
│   ├── models/Flashcard.js     # Mongoose schema
│   ├── routes/                 # Express routes
│   ├── server.js               # Express app entry
│   └── .env                    # Environment variables
├── frontend/
│   ├── public/index.html
│   └── src/
│       ├── App.js              # Router & layout
│       ├── components/         # React components
│       └── services/api.js     # Axios API client
└── package.json                # Root scripts
```

## Prerequisites

- **Node.js** v16+
- **MongoDB** running locally on `mongodb://localhost:27017` (or update `.env`)

## Getting Started

```bash
# 1. Install all dependencies (root + backend + frontend)
npm install
npm run install:all

# 2. Make sure MongoDB is running, then start both servers
npm run dev
```

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## API Endpoints

| Method | Endpoint                    | Description             |
|--------|-----------------------------|-------------------------|
| GET    | `/api/flashcards`           | Get all flashcards      |
| POST   | `/api/flashcards`           | Create a flashcard      |
| DELETE  | `/api/flashcards/:id`       | Delete a flashcard      |
| GET    | `/api/flashcards/categories`| Get unique categories   |

## Database Schema

```js
Flashcard {
  title:     String  (required, max 200 chars),
  category:  String  (required, max 50 chars),
  createdAt: Date    (auto),
  updatedAt: Date    (auto)
}
// Compound unique index on (title, category)
```

## Environment Variables

Create `backend/.env`:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/rapidrecall
```
