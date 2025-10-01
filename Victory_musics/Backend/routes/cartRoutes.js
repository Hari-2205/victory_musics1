import express from "express";
import { addToCart, getCartItems, removeFromCart } from "../controllers/cartController.js";

const router = express.Router();

router.post("/:userId", addToCart); // Add item to cart
router.get("/:userId", getCartItems); // Get cart items
router.delete("/:id", removeFromCart);

// router.post("/:id", async (req, res) => {

// })

export default router;
