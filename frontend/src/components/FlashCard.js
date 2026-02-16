import React from "react";
import { useNavigate } from "react-router-dom";
import { FiTrash2, FiClock, FiEye } from "react-icons/fi";
import "./FlashCard.css";

// Category color map for visual distinction
const CATEGORY_COLORS = [
  "#667eea", "#764ba2", "#f093fb", "#4facfe",
  "#00f2fe", "#43e97b", "#fa709a", "#fee140",
  "#a18cd1", "#fbc2eb", "#ff9a9e", "#fecfef",
  "#f6d365", "#fda085", "#84fab0", "#8fd3f4",
];

export const getCategoryColor = (category) => {
  let hash = 0;
  for (let i = 0; i < category.length; i++) {
    hash = category.charCodeAt(i) + ((hash << 5) - hash);
  }
  return CATEGORY_COLORS[Math.abs(hash) % CATEGORY_COLORS.length];
};

const FlashCard = ({ flashcard, onDelete }) => {
  const navigate = useNavigate();
  const categoryColor = getCategoryColor(flashcard.category);
  const createdDate = new Date(flashcard.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const handleCardClick = () => {
    navigate(`/card/${flashcard._id}`);
  };

  return (
    <div
      className="flashcard"
      style={{ "--category-color": categoryColor }}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && handleCardClick()}
    >
      <div className="flashcard-accent" />
      <div className="flashcard-content">
        <div className="flashcard-header">
          <span
            className="category-badge"
            style={{ backgroundColor: categoryColor }}
          >
            {flashcard.category}
          </span>
          <button
            className="delete-btn"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(flashcard._id);
            }}
            title="Delete flashcard"
            aria-label={`Delete flashcard: ${flashcard.title}`}
          >
            <FiTrash2 />
          </button>
        </div>

        <h3 className="flashcard-title">{flashcard.title}</h3>

        <p className="flashcard-preview">
          {flashcard.frontContent && flashcard.frontContent.length > 80
            ? flashcard.frontContent.substring(0, 80) + "..."
            : flashcard.frontContent}
        </p>

        <div className="flashcard-footer">
          <span className="flashcard-date">
            <FiClock className="date-icon" />
            {createdDate}
          </span>
          <span className="flashcard-view-hint">
            <FiEye className="view-icon" />
            Click to study
          </span>
        </div>
      </div>
    </div>
  );
};

export default FlashCard;
