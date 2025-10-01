import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js";
import lessonsRoutes from "./routes/lessonsRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import registrationRoutes from "./routes/registrationRoutes.js";
import profileRoutes from "./routes/profileRoutes.js"; // Import profile routes

// MongoDB Connection String
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/basic_authentication";
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
mongoose
  .connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("Connected to MongoDB successfully!"))
  .catch((error) => {
    console.error("MongoDB connection error:", error.message);
    process.exit(1); // Exit process if connection fails
  });

// Initialize Express App
const app = express();

// Middleware
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// Request Logger Middleware
app.use((req, res, next) => {
  console.log(`Incoming request: ${req.method} ${req.url}`);
  next();
});

// Routes
app.use("/api/users", userRoutes);
app.use("/api/lessons", lessonsRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/registrations", registrationRoutes);
app.use("/api/profiles", profileRoutes); // Corrected the profile route

// 404 Error Handling Middleware for Undefined Routes
app.use((req, res, next) => {
  res.status(404).json({ message: "Route not found." });
});

// Global Error Handling Middleware
app.use((error, req, res, next) => {
  console.error("Unhandled error:", error.message);
  res.status(500).json({ message: "Internal server error.", error: error.message });
});

// Start the Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
