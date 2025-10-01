import express from "express";
import { getUserData } from "../controllers/userDataController.js"; // Import user data controller

const router = express.Router();

// Route to fetch user data, orders, and registrations
router.get("/user-data/:userId", getUserData);

export default router;
