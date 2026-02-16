import React, { useState, useEffect, useCallback } from "react";
import { toast } from "react-toastify";
import {
  FiChevronLeft,
  FiChevronRight,
  FiRotateCw,
  FiShuffle,
  FiFilter,
  FiBookOpen,
} from "react-icons/fi";
import { flashcardAPI } from "../services/api";
import { getCategoryColor } from "./FlashCard";
import "./StudyMode.css";

const shuffleArray = (arr) => {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const StudyMode = () => {
  const [allCards, setAllCards] = useState([]);
  const [studyCards, setStudyCards] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [cardsRes, catsRes] = await Promise.all([
        flashcardAPI.getAll(),
        flashcardAPI.getCategories(),
      ]);
      setAllCards(cardsRes.data);
      setStudyCards(cardsRes.data);
      setCategories(catsRes.data);
    } catch (error) {
      toast.error("Failed to load flashcards");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Filter by category
  useEffect(() => {
    let filtered =
      selectedCategory === "All"
        ? [...allCards]
        : allCards.filter((c) => c.category === selectedCategory);

    if (isShuffled) {
      filtered = shuffleArray(filtered);
    }

    setStudyCards(filtered);
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [selectedCategory, allCards, isShuffled]);

  const handleFlip = () => setIsFlipped((prev) => !prev);

  const handleNext = () => {
    if (currentIndex < studyCards.length - 1) {
      setCurrentIndex((i) => i + 1);
      setIsFlipped(false);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
      setIsFlipped(false);
    }
  };

  const handleShuffle = () => {
    setIsShuffled((prev) => !prev);
    if (!isShuffled) {
      setStudyCards((prev) => shuffleArray(prev));
      setCurrentIndex(0);
      setIsFlipped(false);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight") handleNext();
      else if (e.key === "ArrowLeft") handlePrev();
      else if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        handleFlip();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner" />
        <p>Loading study mode...</p>
      </div>
    );
  }

  if (allCards.length === 0) {
    return (
      <div className="study-empty">
        <div className="empty-icon">📖</div>
        <h2>No cards to study</h2>
        <p>Create some flashcards first, then come back to study!</p>
      </div>
    );
  }

  const currentCard = studyCards[currentIndex];

  return (
    <div className="study-page">
      <div className="study-header">
        <h1>
          <FiBookOpen className="study-header-icon" />
          Study Mode
        </h1>
        <p className="study-subtitle">
          Use arrow keys to navigate, space to flip
        </p>
      </div>

      {/* Controls */}
      <div className="study-controls">
        <div className="study-filter">
          <FiFilter className="control-icon" />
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
        <button
          className={`shuffle-btn ${isShuffled ? "active" : ""}`}
          onClick={handleShuffle}
          title="Toggle shuffle"
        >
          <FiShuffle />
          {isShuffled ? "Shuffled" : "Shuffle"}
        </button>
      </div>

      {/* Progress */}
      <div className="study-progress">
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${((currentIndex + 1) / studyCards.length) * 100}%`,
            }}
          />
        </div>
        <span className="progress-text">
          {currentIndex + 1} / {studyCards.length}
        </span>
      </div>

      {/* Study Card */}
      {currentCard ? (
        <>
          <div className="study-flip-container" onClick={handleFlip}>
            <div className={`flip-card ${isFlipped ? "flipped" : ""}`}>
              <div
                className="flip-face flip-front"
                style={{
                  "--cat-color": getCategoryColor(currentCard.category),
                }}
              >
                <span
                  className="study-category-badge"
                  style={{
                    backgroundColor: getCategoryColor(currentCard.category),
                  }}
                >
                  {currentCard.category}
                </span>
                <div className="face-label">QUESTION</div>
                <div className="study-card-title">{currentCard.title}</div>
                <div className="face-content">{currentCard.frontContent}</div>
                <div className="face-hint">Click or press Space to flip</div>
              </div>
              <div className="flip-face flip-back">
                <span
                  className="study-category-badge"
                  style={{
                    backgroundColor: getCategoryColor(currentCard.category),
                  }}
                >
                  {currentCard.category}
                </span>
                <div className="face-label">ANSWER</div>
                <div className="study-card-title">{currentCard.title}</div>
                <div className="face-content">{currentCard.backContent}</div>
                <div className="face-hint">Click or press Space to flip</div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="study-nav">
            <button
              className="nav-btn"
              onClick={handlePrev}
              disabled={currentIndex === 0}
            >
              <FiChevronLeft />
              Previous
            </button>
            <button className="flip-action-btn" onClick={handleFlip}>
              <FiRotateCw />
              {isFlipped ? "Show Question" : "Flip Card"}
            </button>
            <button
              className="nav-btn"
              onClick={handleNext}
              disabled={currentIndex === studyCards.length - 1}
            >
              Next
              <FiChevronRight />
            </button>
          </div>
        </>
      ) : (
        <div className="study-empty">
          <p>No cards in this category.</p>
        </div>
      )}
    </div>
  );
};

export default StudyMode;
