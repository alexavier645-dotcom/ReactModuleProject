import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <div>
        <h2>Welcome to Your Store!</h2>
        <p>
          We beleive in providing our customers with the latest products however
          they want to shop – without choosing between convenience, value or
          selection.
        </p>
        <p>
          Our selection of products include the most innovating products for our
          customers. Our teams spend hours predicting the next exciting trend
          and bringing them to life in our shelves – both in store and online.
        </p>

        <Link to="/products">
          <button type="button" className="btn btn-outline-secondary btn-lg">
            View Our Products
          </button>
        </Link>
      </div>
    </>
  );
}

export default Home;
