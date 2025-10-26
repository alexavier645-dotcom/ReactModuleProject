import React from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import PopupMessage from "./PopUpMessage.jsx";

function EditProduct() {
  const { productId: id } = useParams();
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    image: "",
  });

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        const product = response.data;
        setFormData({
          title: product.title,
          price: product.price,
          description: product.description,
          category: product.category,
          image: product.image,
        });
        setLoading(false);
      })
      .catch((err) => {
        setError("Error loading product details");
        setLoading(false);
        console.error("Error fetching product:", err);
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const response = await axios.put(
        `https://fakestoreapi.com/products/${id}`,
        formData
      );
      console.log("Product updated:", response.data);
      setShowPopup(true);

      setTimeout(() => {
        navigate(`/product/${id}`);
      }, 1500);
    } catch (err) {
      setError("Error updating product. Please try again.");
      console.error("Error updating product:", err);
    } finally {
      setSubmitting(false);
    }

    PopUpMessage;
  };

  return (
    <>
      <div className="container mt-4">
        <h2>Edit Product</h2>
        {loading ? (
          <div className="spinner-border text-secondary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        ) : (
          <form className="p-4" onSubmit={handleSubmit}>
            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}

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
                <option value="">Select a category</option>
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

            <div className="mb-3">
              <label htmlFor="itemImage" className="form-label">
                Item Image URL
              </label>
              <input
                type="url"
                className="form-control"
                id="itemImage"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="Enter image URL"
                required
              />
              {formData.image && (
                <img
                  src={formData.image}
                  alt="Product preview"
                  className="mt-2"
                  style={{ maxWidth: "200px" }}
                />
              )}
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting ? "Updating..." : "Update Product"}
            </button>
          </form>
        )}
        <PopupMessage
          isOpen={showPopup}
          onClose={() => setShowPopup(false)}
          message="Product updated successfully!"
        />
      </div>
    </>
  );
}

export default EditProduct;
