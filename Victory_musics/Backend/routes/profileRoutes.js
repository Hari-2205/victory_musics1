import express from "express";
import { getProfile, updateProfile } from "../controllers/profileController.js"; // Import profile controllers

const router = express.Router();

// Route to fetch user profile
router.get("/:userId", getProfile);

// Route to update user profile
router.put("/:userId", updateProfile);

export default router;
