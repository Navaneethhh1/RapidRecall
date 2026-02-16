import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FiSave, FiTag, FiType, FiHelpCircle, FiCheckCircle } from "react-icons/fi";
import { flashcardAPI } from "../services/api";
import "./CreateFlashcard.css";

const CreateFlashcard = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    frontContent: "",
    backContent: "",
  });
  const [existingCategories, setExistingCategories] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await flashcardAPI.getCategories();
      setExistingCategories(response.data);
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    }
    if (!formData.category.trim()) {
      newErrors.category = "Category is required";
    }
    if (!formData.frontContent.trim()) {
      newErrors.frontContent = "Front content (question) is required";
    }
    if (!formData.backContent.trim()) {
      newErrors.backContent = "Back content (answer) is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await flashcardAPI.create({
        title: formData.title.trim(),
        category: formData.category.trim(),
        frontContent: formData.frontContent.trim(),
        backContent: formData.backContent.trim(),
      });

      toast.success(
        `Flashcard "${formData.title.trim()}" created in "${formData.category.trim()}"!`
      );

      setFormData({ title: "", category: "", frontContent: "", backContent: "" });
      setErrors({});
      fetchCategories();

      setTimeout(() => navigate("/"), 1000);
    } catch (error) {
      const message =
        error.response?.data?.message || "Failed to create flashcard";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="create-flashcard-page">
      <div className="create-card">
        <div className="create-header">
          <h1>Create New Flashcard</h1>
          <p>Add a new card to your collection</p>
        </div>

        <form onSubmit={handleSubmit} className="create-form" noValidate>
          {/* Title Field */}
          <div className={`form-group ${errors.title ? "has-error" : ""}`}>
            <label htmlFor="title">
              <FiType className="label-icon" />
              Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter flashcard title..."
              maxLength={200}
              autoFocus
            />
            {errors.title && (
              <span className="error-message">{errors.title}</span>
            )}
          </div>

          {/* Category Field */}
          <div className={`form-group ${errors.category ? "has-error" : ""}`}>
            <label htmlFor="category">
              <FiTag className="label-icon" />
              Category
            </label>
            <input
              type="text"
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="Enter or select a category..."
              list="category-suggestions"
              maxLength={50}
            />
            <datalist id="category-suggestions">
              {existingCategories.map((cat) => (
                <option key={cat} value={cat} />
              ))}
            </datalist>
            {errors.category && (
              <span className="error-message">{errors.category}</span>
            )}
            {existingCategories.length > 0 && (
              <div className="category-chips">
                {existingCategories.map((cat) => (
                  <button
                    type="button"
                    key={cat}
                    className={`category-chip ${
                      formData.category === cat ? "selected" : ""
                    }`}
                    onClick={() => {
                      setFormData((prev) => ({ ...prev, category: cat }));
                      if (errors.category) {
                        setErrors((prev) => ({ ...prev, category: "" }));
                      }
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Front Content (Question) Field */}
          <div className={`form-group ${errors.frontContent ? "has-error" : ""}`}>
            <label htmlFor="frontContent">
              <FiHelpCircle className="label-icon" />
              Front (Question)
            </label>
            <textarea
              id="frontContent"
              name="frontContent"
              value={formData.frontContent}
              onChange={handleChange}
              placeholder="Enter the question or prompt..."
              maxLength={2000}
              rows={4}
            />
            {errors.frontContent && (
              <span className="error-message">{errors.frontContent}</span>
            )}
          </div>

          {/* Back Content (Answer) Field */}
          <div className={`form-group ${errors.backContent ? "has-error" : ""}`}>
            <label htmlFor="backContent">
              <FiCheckCircle className="label-icon" />
              Back (Answer)
            </label>
            <textarea
              id="backContent"
              name="backContent"
              value={formData.backContent}
              onChange={handleChange}
              placeholder="Enter the answer or explanation..."
              maxLength={2000}
              rows={4}
            />
            {errors.backContent && (
              <span className="error-message">{errors.backContent}</span>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="submit-btn"
            disabled={isSubmitting}
          >
            <FiSave className="btn-icon" />
            {isSubmitting ? "Creating..." : "Create Flashcard"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateFlashcard;
