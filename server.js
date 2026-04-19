import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import userRoutes from "./routes/userRoutes.js";
import itemRoutes from "./routes/itemRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

dotenv.config();

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsDir = path.resolve(__dirname, "uploads");

// middleware
app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});// test route
app.get("/", (req, res) => {
  res.send("API running");
});

// routes
app.use("/api/user", userRoutes);
app.use("/api/item", itemRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/order", orderRoutes);
app.use("/images", express.static("images"));

// MongoDB connection
const mongoUri = process.env.MONGO_URI;
  .connect(mongoUri)
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => console.log("MongoDB Connection Failed:", err.message));

// port
const PORT = process.env.PORT || 10000;

// server start
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
