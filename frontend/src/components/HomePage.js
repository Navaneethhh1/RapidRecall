import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FiPlusCircle, FiFilter, FiLayers, FiSearch } from "react-icons/fi";
import { flashcardAPI } from "../services/api";
import FlashCard from "./FlashCard";
import "./HomePage.css";

const HomePage = () => {
  const [flashcards, setFlashcards] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [cardsRes, catsRes] = await Promise.all([
        flashcardAPI.getAll(),
        flashcardAPI.getCategories(),
      ]);
      setFlashcards(cardsRes.data);
      setCategories(catsRes.data);
    } catch (error) {
      toast.error("Failed to load flashcards. Is the server running?");
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleDelete = async (id) => {
    try {
      await flashcardAPI.delete(id);
      setFlashcards((prev) => prev.filter((card) => card._id !== id));
      toast.success("Flashcard deleted!");

      // Refresh categories
      const catsRes = await flashcardAPI.getCategories();
      setCategories(catsRes.data);
    } catch (error) {
      toast.error("Failed to delete flashcard");
    }
  };

  // Filter flashcards by selected category and search query
  const filteredCards = flashcards.filter((card) => {
    const matchesCategory =
      selectedCategory === "All" || card.category === selectedCategory;
    const matchesSearch =
      !searchQuery ||
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Group cards by category for display
  const groupedCards = filteredCards.reduce((groups, card) => {
    const cat = card.category;
    if (!groups[cat]) groups[cat] = [];
    groups[cat].push(card);
    return groups;
  }, {});

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner" />
        <p>Loading flashcards...</p>
      </div>
    );
  }

  return (
    <div className="home-page">
      {/* Hero Section */}
      <div className="hero-section">
        <h1>
          <FiLayers className="hero-icon" />
          Your Flashcards
        </h1>
        <p className="hero-subtitle">
          {flashcards.length} card{flashcards.length !== 1 ? "s" : ""} across{" "}
          {categories.length} categor{categories.length !== 1 ? "ies" : "y"}
        </p>
      </div>

      {/* Controls Bar */}
      <div className="controls-bar">
        <div className="search-box">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search cards..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="category-filter">
          <FiFilter className="filter-icon" />
          <button
            className={`filter-btn ${selectedCategory === "All" ? "active" : ""}`}
            onClick={() => setSelectedCategory("All")}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${selectedCategory === cat ? "active" : ""}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Cards Display */}
      {filteredCards.length === 0 ? (
        <div className="empty-state">
          {flashcards.length === 0 ? (
            <>
              <div className="empty-icon">📚</div>
              <h2>No flashcards yet</h2>
              <p>Create your first flashcard to get started!</p>
              <Link to="/create" className="empty-cta">
                <FiPlusCircle />
                Create Flashcard
              </Link>
            </>
          ) : (
            <>
              <div className="empty-icon">🔍</div>
              <h2>No matching cards</h2>
              <p>Try adjusting your search or filter.</p>
            </>
          )}
        </div>
      ) : (
        <div className="cards-by-category">
          {Object.keys(groupedCards)
            .sort()
            .map((category) => (
              <div key={category} className="category-section">
                <h2 className="category-heading">
                  <span className="category-name">{category}</span>
                  <span className="category-count">
                    {groupedCards[category].length} card
                    {groupedCards[category].length !== 1 ? "s" : ""}
                  </span>
                </h2>
                <div className="cards-grid">
                  {groupedCards[category].map((card) => (
                    <FlashCard
                      key={card._id}
                      flashcard={card}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;
