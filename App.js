import { BrowserRouter, Routes, Route } from "react-router-dom";
import React, { useState } from "react";

import Home from "./Home";
import Menscollection from "./Menscollection";
import Womenscollection from "./Womenscollection";
import AllCategories from "./AllCategories";
import Cart from "./Cart";
import Checkout from "./Checkout";      
import ThankYou from "./ThankYou";      


function App() {

  const [cartItems, setCartItems] = useState([]);

  // Add item to cart
  const addToCart = (item) => {
    setCartItems([...cartItems, item]);
  };

  // Remove item from cart
  const removeFromCart = (index) => {
    setCartItems(cartItems.filter((_, i) => i !== index));
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Mens Page (send addToCart) */}
        <Route
          path="/mens"
          element={<Menscollection addToCart={addToCart} />}
        />

        {/* Womens Page */}
        <Route
          path="/womens"
          element={<Womenscollection addToCart={addToCart} />}
        />

        {/* All Categories */}
        <Route path="/allcategory" element={<AllCategories />} />

        {/* Cart Page (send cartItems + removeFromCart) */}
        <Route
          path="/cart"
          element={
            <Cart cartItems={cartItems} removeFromCart={removeFromCart} />
          }
        />
          {/* Checkout Page */}
        <Route path="/checkout" element={<Checkout />} />

        {/* Thank You Page */}
        <Route path="/thank-you" element={<ThankYou />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;