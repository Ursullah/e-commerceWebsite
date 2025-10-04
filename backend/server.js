import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import { connectDB } from "./db/config.js"
// const plantRoutes = require("./src/routes/plantRoutes.js");
import plantRoutes from "./src/routes/plantRoutes.js"   
dotenv.config();
connectDB();

const app = express();
app.use(cors({ origin: "http://localhost:5173" })); // Update with your frontend URL
app.use(express.json());

// app.get("/api/plants", plantRoutes)
app.use("/api/plants", plantRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
