const Flashcard = require("../models/Flashcard");

// @desc    Get all flashcards
// @route   GET /api/flashcards
const getAllFlashcards = async (req, res) => {
  try {
    const flashcards = await Flashcard.find().sort({ category: 1, createdAt: -1 });
    res.json(flashcards);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch flashcards", error: error.message });
  }
};

// @desc    Get a single flashcard by ID
// @route   GET /api/flashcards/:id
const getFlashcardById = async (req, res) => {
  try {
    const flashcard = await Flashcard.findById(req.params.id);
    if (!flashcard) {
      return res.status(404).json({ message: "Flashcard not found" });
    }
    res.json(flashcard);
  } catch (error) {
    if (error.kind === "ObjectId") {
      return res.status(404).json({ message: "Flashcard not found" });
    }
    res.status(500).json({ message: "Failed to fetch flashcard", error: error.message });
  }
};

// @desc    Get flashcards by category
// @route   GET /api/flashcards/category/:category
const getFlashcardsByCategory = async (req, res) => {
  try {
    const flashcards = await Flashcard.find({
      category: req.params.category,
    }).sort({ createdAt: -1 });
    res.json(flashcards);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch flashcards", error: error.message });
  }
};

// @desc    Create a new flashcard
// @route   POST /api/flashcards
const createFlashcard = async (req, res) => {
  try {
    const { title, category, frontContent, backContent } = req.body;

    // Validation
    if (!title || !title.trim()) {
      return res.status(400).json({ message: "Title is required" });
    }
    if (!category || !category.trim()) {
      return res.status(400).json({ message: "Category is required" });
    }
    if (!frontContent || !frontContent.trim()) {
      return res.status(400).json({ message: "Front content (question) is required" });
    }
    if (!backContent || !backContent.trim()) {
      return res.status(400).json({ message: "Back content (answer) is required" });
    }

    // Check for duplicate title within the same category
    const existing = await Flashcard.findOne({
      title: title.trim(),
      category: category.trim(),
    });

    if (existing) {
      return res.status(409).json({
        message: `A flashcard with the title "${title.trim()}" already exists in the "${category.trim()}" category`,
      });
    }

    const flashcard = await Flashcard.create({
      title: title.trim(),
      category: category.trim(),
      frontContent: frontContent.trim(),
      backContent: backContent.trim(),
    });

    res.status(201).json(flashcard);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "A flashcard with this title already exists in this category",
      });
    }
    res.status(500).json({ message: "Failed to create flashcard", error: error.message });
  }
};

// @desc    Delete a flashcard
// @route   DELETE /api/flashcards/:id
const deleteFlashcard = async (req, res) => {
  try {
    const flashcard = await Flashcard.findById(req.params.id);

    if (!flashcard) {
      return res.status(404).json({ message: "Flashcard not found" });
    }

    await flashcard.deleteOne();
    res.json({ message: "Flashcard deleted successfully", id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete flashcard", error: error.message });
  }
};

// @desc    Get all unique categories
// @route   GET /api/flashcards/categories
const getCategories = async (req, res) => {
  try {
    const categories = await Flashcard.distinct("category");
    res.json(categories.sort());
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch categories", error: error.message });
  }
};

module.exports = {
  getAllFlashcards,
  getFlashcardById,
  getFlashcardsByCategory,
  createFlashcard,
  deleteFlashcard,
  getCategories,
};
