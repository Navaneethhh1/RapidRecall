import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FiArrowLeft, FiRotateCw, FiClock, FiTag } from "react-icons/fi";
import { flashcardAPI } from "../services/api";
import { getCategoryColor } from "./FlashCard";
import "./FlashcardDetail.css";

const FlashcardDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [flashcard, setFlashcard] = useState(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCard = async () => {
      try {
        const res = await flashcardAPI.getById(id);
        setFlashcard(res.data);
      } catch (error) {
        toast.error("Flashcard not found");
        navigate("/");
      } finally {
        setLoading(false);
      }
    };
    fetchCard();
  }, [id, navigate]);

  const handleFlip = () => {
    setIsFlipped((prev) => !prev);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner" />
        <p>Loading flashcard...</p>
      </div>
    );
  }

  if (!flashcard) return null;

  const categoryColor = getCategoryColor(flashcard.category);
  const createdDate = new Date(flashcard.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="detail-page">
      {/* Back button */}
      <button className="back-button" onClick={() => navigate("/")}>
        <FiArrowLeft />
        Back to All Cards
      </button>

      {/* Card Meta */}
      <div className="detail-meta">
        <h1 className="detail-title">{flashcard.title}</h1>
        <div className="detail-info">
          <span
            className="detail-category-badge"
            style={{ backgroundColor: categoryColor }}
          >
            <FiTag className="meta-icon" />
            {flashcard.category}
          </span>
          <span className="detail-date">
            <FiClock className="meta-icon" />
            {createdDate}
          </span>
        </div>
      </div>

      {/* Flip Card */}
      <div className="flip-container" onClick={handleFlip}>
        <div className={`flip-card ${isFlipped ? "flipped" : ""}`}>
          {/* Front Face */}
          <div className="flip-face flip-front" style={{ "--cat-color": categoryColor }}>
            <div className="face-label">QUESTION</div>
            <div className="face-content">{flashcard.frontContent}</div>
            <div className="face-hint">Click to reveal answer</div>
          </div>

          {/* Back Face */}
          <div className="flip-face flip-back" style={{ "--cat-color": categoryColor }}>
            <div className="face-label">ANSWER</div>
            <div className="face-content">{flashcard.backContent}</div>
            <div className="face-hint">Click to see question</div>
          </div>
        </div>
      </div>

      {/* Flip Button */}
      <button className="flip-btn" onClick={handleFlip}>
        <FiRotateCw className="flip-btn-icon" />
        {isFlipped ? "Show Question" : "Flip Card"}
      </button>
    </div>
  );
};

export default FlashcardDetail;
