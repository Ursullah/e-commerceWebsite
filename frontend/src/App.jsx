import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Checkout from "./pages/Checkout";
import Navbar from "./components/Navbar";
import Cart from "./components/Cart";
import "./App.css";

function App() {
  const [cart, setCart] = React.useState([]);

  const addToCart = (plant) => {
    setCart([...cart, plant]);
  };

  return (
    <Router>
      <Navbar cartCount={cart.length} />
      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} />} />
        <Route path="/checkout" element={<Checkout cart={cart} />} />
      </Routes>
      <Cart cart={cart} />
    </Router>
  );
}

export default App;
