import express from "express";
import { getOrders, placeOrder } from "../controllers/orderController.js";

const router = express.Router();

// Route to place a new order
router.post("/", placeOrder); // Create a new order for a user

// Route to fetch orders specific to a user
router.get("/user/:userId", getOrders); // Get orders for a specific user

export default router;

