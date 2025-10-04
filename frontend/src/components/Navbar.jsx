import React from "react";
import { Link } from "react-router-dom";

const Navbar = ({ cartCount }) => (
  <nav
    className="bg-green-600 text-white px-6 py-4 flex justify-between items-center shadow-lg"
    style={{ fontFamily: "Poppins, sans-serif" }}
  >
    <Link to="/" className="text-2xl font-bold">
      🌿 Plant Haven
    </Link>
    <Link to="/checkout" className="text-lg">
      🛒 Cart ({cartCount})
    </Link>
  </nav>
);

export default Navbar;
