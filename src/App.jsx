import "./App.css";
import Navbar from "./Components/Navbar.jsx";
import AddProducts from "./Components/Add Products.jsx";
import ProductDetails from "./Components/Product Details.jsx";
import Home from "./Components/Home.jsx";
import ProductListing from "./Components/Product Listing.jsx";
import EditProduct from "./Components/Edit Product.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <div>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductListing />} />
          <Route path="/add-product" element={<AddProducts />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/edit-product/:productId" element={<EditProduct />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
