import dotenv from "dotenv";
import express from "express";
import connectDB from "./config/dbConfig.js";
import cors from "cors";
import authServices from "./routes/authServices.js";

dotenv.config();

connectDB();

const app = express();
const PORT = process.env.PORT || 8081;

// Middleware
app.use(express.json());
app.use(cors());

// Default route for all backend
app.get("/", (req, res) => {
  res.send("Hai, Welcome to Upgrade Knowledge Backend!");
});

// Auth routes
app.use("/api/auth", authServices);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
