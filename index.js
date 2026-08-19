import dotenv from "dotenv";
import express from "express";
import connectDB from "./Database/dbConfig.js";

dotenv.config();

connectDB();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
