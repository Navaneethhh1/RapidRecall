const express = require("express");
const router = express.Router();
const {
  getAllFlashcards,
  getFlashcardById,
  getFlashcardsByCategory,
  createFlashcard,
  deleteFlashcard,
  getCategories,
} = require("../controllers/flashcardController");

// GET /api/flashcards/categories — must be before /:id
router.get("/categories", getCategories);

// GET /api/flashcards/category/:category
router.get("/category/:category", getFlashcardsByCategory);

// GET /api/flashcards
router.get("/", getAllFlashcards);

// GET /api/flashcards/:id
router.get("/:id", getFlashcardById);

// POST /api/flashcards
router.post("/", createFlashcard);

// DELETE /api/flashcards/:id
router.delete("/:id", deleteFlashcard);

module.exports = router;
