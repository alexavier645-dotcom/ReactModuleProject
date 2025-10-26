import React, { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [itemDetail, setItemDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const deleteItem = () => {
    axios
      .delete(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        console.log("Delete Response:", response.data);

        navigate("/");
      })
      .catch((err) => {
        console.error("Error deleting product:", err);
      });
  };

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        console.log("API Response:", response.data);
        setItemDetail(response.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err);
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="spinner-border text-secondary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    );
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  if (!itemDetail) {
    return <div>No product found</div>;
  }

  return (
    <div className="container mt-3">
      <h2>Product Details:</h2>
      <div className="card p-4">
        <img
          src={itemDetail.image}
          alt={itemDetail.title || "product image"}
          className="card-img-top"
          style={{ maxWidth: "300px", margin: "auto" }}
        />
        <div className="card-body">
          <p>
            <strong>Product ID:</strong> {itemDetail.id}
          </p>
          <p>
            <strong>Title:</strong> {itemDetail.title}
          </p>
          <p>
            <strong>Description:</strong> {itemDetail.description}
          </p>
          <p>
            <strong>Category:</strong> {itemDetail.category}
          </p>
          <p>
            <strong>Price:</strong> ${itemDetail.price}
          </p>
        </div>
        <Link to="/products" className="btn btn-secondary mt-3">
          Back to Products
        </Link>

        <Link
          to={`/edit-product/${id}`}
          className="btn btn-outline-warning mt-3"
        >
          Edit Item
        </Link>

        <button
          onClick={deleteItem}
          type="button"
          className="btn btn-outline-danger mt-3"
        >
          Delete Item
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;
