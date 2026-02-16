import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Flashcard API calls
export const flashcardAPI = {
  // Get all flashcards
  getAll: () => api.get("/flashcards"),

  // Get a single flashcard by ID
  getById: (id) => api.get(`/flashcards/${id}`),

  // Get flashcards by category
  getByCategory: (category) => api.get(`/flashcards/category/${encodeURIComponent(category)}`),

  // Create a new flashcard
  create: (data) => api.post("/flashcards", data),

  // Delete a flashcard
  delete: (id) => api.delete(`/flashcards/${id}`),

  // Get all categories
  getCategories: () => api.get("/flashcards/categories"),
};

export default api;
