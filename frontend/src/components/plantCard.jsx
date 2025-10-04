import React from "react";

const PlantCard = ({ plant, addToCart }) => (
  <div
    className="bg-green-100 p-4 rounded-2xl shadow-md hover:shadow-lg transition-all"
    style={{ border: "2px solid #74b72e" }}
  >
    <img
      src={plant.image_url || "https://via.placeholder.com/150"}
      alt={plant.common_name}
      className="rounded-xl w-full h-48 object-cover"
    />
    <h3 className="text-green-800 mt-2 text-lg font-bold">
      {plant.common_name}
    </h3>
    <p className="text-gray-700 italic">{plant.scientific_name}</p>
    <p className="text-green-900 font-semibold mt-1">Ksh {plant.price}</p>
    <button
      onClick={() => addToCart(plant)}
      className="mt-2 bg-green-500 text-white px-4 py-2 rounded-full hover:bg-green-600"
    >
      Add to Cart
    </button>
  </div>
);

export default PlantCard;
