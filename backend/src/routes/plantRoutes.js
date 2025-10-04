import express from "express";
import axios from "axios";
import Plant from "../models/Plant.js";

const router = express.Router();

// Fetch all plants from MongoDB
router.get("/", async (req, res) => {
  try {
    const plants = await Plant.find();
    res.json(plants);
  } catch (err) {
    console.error("Error fetching plants:", err.message);
    res.status(500).json({ message: "Error fetching plants from database" });
  }
});

// Sync plants from Trefle.io API
router.get("/sync", async (req, res) => {
  try {
    // Validate environment variables
    if (!process.env.TREFLE_API_URL || !process.env.TREFLE_TOKEN) {
      return res.status(400).json({
        message: "Missing TREFLE_API_URL or TREFLE_TOKEN in environment variables",
      });
    }

    // Fetch from Trefle API
    const { data } = await axios.get(
      `${process.env.TREFLE_API_URL}?token=${process.env.TREFLE_TOKEN}`
    );

    if (!data || !data.data) {
      return res.status(500).json({ message: "Unexpected response from Trefle API" });
    }

    // Extract and format plant data
    const plantList = data.data.map((p) => ({
      common_name: p.common_name || "Unknown Plant",
      scientific_name: p.scientific_name || "Unknown",
      image_url: p.image_url || "https://via.placeholder.com/150",
      price: Math.floor(Math.random() * 2000) + 500,
    }));

    // Replace all records in MongoDB
    await Plant.deleteMany({});
    await Plant.insertMany(plantList);

    res.json({
      message: "✅ Plants synced successfully from Trefle.io",
      count: plantList.length,
    });
  } catch (error) {
    console.error("Error syncing plants:", error.message);
    res.status(500).json({ message: "Error syncing plants from Trefle.io" });
  }
});

export default router;
