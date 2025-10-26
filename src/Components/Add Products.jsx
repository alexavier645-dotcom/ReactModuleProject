import React, { useState } from "react";
import axios from "axios";
import PopupMessage from "./PopUpMessage.jsx";

function AddProducts() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    price: "",
    image: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    setFormData((prev) => ({ ...prev, image: file.name }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const response = await axios.post(
        "https://fakestoreapi.com/products",
        formData
      );
      console.log("Product created:", response.data);

      setFormData({
        title: "",
        description: "",
        category: "",
        price: "",
        image: "",
      });
      setShowPopup(true);
    } catch (err) {
      console.error("Error creating product:", err);
      setError(err.message || "Failed to create product");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Add Products Page</h2>
      <form className="p-4" onSubmit={handleSubmit}>
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <div className="mb-3">
          <label htmlFor="itemImage" className="form-label">
            Item Image
          </label>
          <input
            type="file"
            className="form-control"
            id="itemImage"
            name="image"
            onChange={handleFileChange}
          />
          {formData.image && (
            <small className="form-text text-muted">
              Selected: {formData.image}
            </small>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="itemTitle" className="form-label">
            Item Title
          </label>
          <input
            type="text"
            className="form-control"
            id="itemTitle"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter item title"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="itemDescription" className="form-label">
            Item Description
          </label>
          <textarea
            className="form-control"
            id="itemDescription"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter item description"
            rows="3"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="category" className="form-label">
            Item Category:
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="form-control"
            required
          >
            <option value="">--Choose a Category--</option>
            <option value="electronics">Electronics</option>
            <option value="men's clothing">Men's Clothing</option>
            <option value="women's clothing">Women's Clothing</option>
            <option value="jewelery">Jewelry</option>
          </select>
        </div>

        <div className="mb-3">
          <label htmlFor="itemPrice" className="form-label">
            Item Price
          </label>
          <input
            type="number"
            className="form-control"
            id="itemPrice"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="Enter item price"
            required
            min="0"
            step="0.01"
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? "Adding..." : "Add Product"}
        </button>
      </form>
      <PopupMessage
        isOpen={showPopup}
        onClose={() => setShowPopup(false)}
        message="Product added successfully!"
      />
    </div>
  );
}

export default AddProducts;
