import express from "express";
import { signUp, login, resetPassword } from "../controllers/userController.js";
import User from "../models/User.js"; // Import User model

const router = express.Router();

router.post("/signup", signUp); // User registration route
router.post("/login", login);   // User login route
router.post("/reset-password", resetPassword);

// ✅ Add this GET route to fetch user profile by ID (excluding password)
router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select("-password") // exclude password
      .populate("bookedLessons")
      .populate("orders");

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (error) {
    console.error("Error fetching user profile:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;

