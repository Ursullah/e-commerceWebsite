import React from "react";

const Checkout = ({ cart }) => {
  const total = (cart || []).reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = () => {
    alert("Purchase confirmed! 🌿");
  };

  return (
    <div className="p-6 text-center">
      <h2 className="text-2xl font-bold text-green-800 mb-4">Checkout</h2>
      {(!cart || cart.length === 0) ? (
        <p>Your cart is empty 🌱</p>
      ) : (
        <div>
          {cart.map((item, i) => (
            <div key={i} className="mb-2">
              {item.common_name} - Ksh {item.price.toLocaleString()}
            </div>
          ))}
          <h3 className="mt-4 text-xl font-semibold">
            Total: Ksh {total.toLocaleString()}
          </h3>
          <button
            onClick={handleCheckout}
            className="mt-4 bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700">
            Confirm Purchase
          </button>
        </div>
      )}
    </div>
  );
};

export default Checkout;
