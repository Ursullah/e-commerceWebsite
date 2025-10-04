import mongoose from "mongoose";

const plantSchema = new mongoose.Schema({
  common_name: { type: String, default: "Unknown Plant" },
  scientific_name: { type: String, default: "Unknown" },
  image_url: { type: String, default: "https://via.placeholder.com/150" },
  price: { type: Number, default: 1000 },
});

export default mongoose.model("Plant", plantSchema);
