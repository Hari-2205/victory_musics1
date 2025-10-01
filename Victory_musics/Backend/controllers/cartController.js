import Cart from "../models/Cart.js";

// Add item to cart
export const addToCart = async (req, res) => {
  try {
    const { model, price, color, description, details, image } = req.body;
    const {userId} = req.params

    const newCartItem = new Cart({
      model,
      price,
      color,
      description,
      details,
      image,
      userId
    });
    await newCartItem.save();

    res.status(201).json({ message: "Item added to cart successfully!" });
  } catch (error) {
    console.error("Error adding item to cart:", error.message);
    res.status(500).json({ message: "Failed to add item to cart", error });
  }
};

// Get all cart items
export const getCartItems = async (req, res) => {
  try {
    const {userId} = req.params
    const cartItems = await Cart.find({userId : userId}); // Fetch all cart items from DB
    res.status(200).json(cartItems);
  } catch (error) {
    console.error("Error fetching cart items:", error.message);
    res.status(500).json({ message: "Failed to fetch cart items", error });
  }
};
// Remove item from cart
export const removeFromCart = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedItem = await Cart.deleteMany({userId: id});
    if (!deletedItem) {
      return res.status(404).json({ message: "Item not found in cart." });
    }

    res.status(200).json({ message: "Item removed from cart successfully!", deletedItem });
  } catch (error) {
    console.error("Error removing item from cart:", error.message);
    res.status(500).json({ message: "Failed to remove item from cart", error });
  }
};
