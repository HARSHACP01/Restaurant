import React from "react";
import "./AllCategories.css";
import Header from "./Header";
import Footer from "./Footer";
import { Link } from "react-router-dom";

function AllCategories() {
  return (
    <div>
      <Header />

      <div className="categories-container">
        <h2>All Categories</h2>

        <div className="categories-grid">
          <Link to="/mens" className="category-card">
            <img src="/men1.jpeg" alt="Men" />
            <h3>Men's Collection</h3>
          </Link>

          <Link to="/womens" className="category-card">
            <img src="/women2.jpeg" alt="Women" />
            <h3>Women's Collection</h3>
          </Link>

          <Link to="/kids" className="category-card">
            <img src="/kids.jpeg" alt="Kids" />
            <h3>Kids Collection</h3>
          </Link>

          <Link to="/accecat-accessoriesssories" className="category-card">
            <img src="/fashion.jpeg" alt="Accessories" />
            <h3>Accessories</h3>
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default AllCategories;