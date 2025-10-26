import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products`)
      .then((response) => {
        console.log("API Response:", response.data);
        setProducts(response.data);
        setLoading(false);
      })

      .catch((err) => {
        setError(err);
        console.error("Error fetching products:", err);
      });
  }, []);

  if (loading)
    return (
      <div className="spinner-border text-secondary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    );
  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div>
      <h1>Product List</h1>
      <div className="product-grid">
        {products.map((product) => (
          <div className="ItemCard" key={product.id}>
            <div className="Item">
              <img src={product.image} />
              <p>{product.title}</p>
              <p>${product.price}</p>
              <Link to={`/product/${product.id}`}>
                <button type="button" className="btn btn-outline-secondary">
                  Product Details
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
