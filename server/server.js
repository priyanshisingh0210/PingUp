import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./configs/db.js";

const app = express();

// Connect to the database
await connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get("/", (req, res) => res.send("Server is running...🚀"));

const PORT = process.env.PORT || 4000;

// Start the server
app.listen(PORT, () => {
  console.log(
    `Server is running on port ${PORT}...🚀 => http://localhost:${PORT} 🍽️`
  );
});
