const mongoose = require("mongoose");

const flashcardSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [200, "Title cannot exceed 200 characters"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
      maxlength: [50, "Category cannot exceed 50 characters"],
    },
    frontContent: {
      type: String,
      required: [true, "Front content (question) is required"],
      trim: true,
      maxlength: [2000, "Front content cannot exceed 2000 characters"],
    },
    backContent: {
      type: String,
      required: [true, "Back content (answer) is required"],
      trim: true,
      maxlength: [2000, "Back content cannot exceed 2000 characters"],
    },
  },
  {
    timestamps: true,
  }
);

// Compound unique index to prevent duplicate titles within the same category
flashcardSchema.index({ title: 1, category: 1 }, { unique: true });

module.exports = mongoose.model("Flashcard", flashcardSchema);
