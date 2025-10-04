import React, { useEffect, useState } from "react";
import axios from "axios";
import PlantCard from "../components/plantCard";

const Home = ({ addToCart }) => {
  const [plants, setPlants] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/plants") //Correct backend port
      .then((res) => setPlants(res.data))
      .catch((err) => console.error("Error fetching plants:", err));
  }, []);

  return (
    <div className="grid grid-cols-3 gap-6 p-6">
      {plants.length > 0 ? (
        plants.map((plant, i) => (
          <PlantCard key={i} plant={plant} addToCart={addToCart} />
        ))
      ) : (
        <p className="col-span-3 text-center text-gray-500">
          No plants available. Try syncing from the backend.
        </p>
      )}
    </div>
  );
};

export default Home;
