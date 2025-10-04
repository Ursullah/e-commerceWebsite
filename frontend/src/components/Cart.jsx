import React from "react";
import { Link } from "react-router-dom";

const Cart = ({ cart }) => {
  if (cart.length === 0) return null; // Don’t show if cart is empty

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div
      className="fixed bottom-6 right-6 bg-green-100 border-2 border-green-400 rounded-2xl shadow-xl p-4 w-72"
      style={{
        fontFamily: "Poppins, sans-serif",
        backdropFilter: "blur(8px)",
      }}
    >
      <h3 className="text-green-700 font-bold text-lg mb-2">🛒 Your Cart</h3>
      <div className="max-h-40 overflow-y-auto">
        {cart.map((item, index) => (
          <div
            key={index}
            className="flex justify-between items-center border-b border-green-200 py-1"
          >
            <span className="text-sm text-green-800">{item.common_name}</span>
            <span className="text-sm font-semibold text-green-900">
              Ksh {item.price}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-3 text-green-900 font-semibold">
        Total: Ksh {total}
      </div>
      <Link to="/checkout">
        <button className="mt-3 bg-green-500 hover:bg-green-600 text-white w-full py-2 rounded-full transition-all">
          Go to Checkout
        </button>
      </Link>
    </div>
  );
};

export default Cart;
