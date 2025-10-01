import Order from "../models/Order.js";

// ✅ Function to fetch orders
export const getOrders = async (req, res) => {
  try {
    const { userId } = req.params; // Optional userId query parameter for filtering

  

    const orders = await Order.find({userId})
      .populate("userId", "name email") // Populate user details for reference (optional)
      .select("userId address paymentMethod items"); // Only retrieve relevant fields

    if (orders.length === 0) {
      return res.status(404).json({ message: "No orders found for this user." });
    }

    res.status(200).json({ message: "Orders fetched successfully!", orders });
  } catch (error) {
    console.error("Error fetching orders:", error.message);
    res.status(500).json({ message: "Failed to fetch orders.", error });
  }
};

// ✅ Function for placing orders
export const placeOrder = async (req, res) => {
  try {
    const { userId, address, paymentMethod, items } = req.body;

    // Validate required fields
    if (!userId || !address || !paymentMethod || !items || items.length === 0) {
      return res.status(400).json({ message: "Incomplete order details provided. Ensure all fields are filled." });
    }

    // Create a new order
    const newOrder = new Order({
      userId,
      address,
      paymentMethod,
      items,
    });

    await newOrder.save();

    res.status(201).json({ message: "Order placed successfully!", order: newOrder });
  } catch (error) {
    console.error("Error placing order:", error.message);
    res.status(500).json({ message: "Failed to place order.", error });
  }
};

// ✅ Function to fetch a specific order by ID (optional)
export const getOrderById = async (req, res) => {
  try {
    const { orderId } = req.params; // Extract orderId from URL params

    const order = await Order.findById(orderId)
      .populate("userId", "name email") // Populate user details
      .select("userId address paymentMethod items"); // Select specific fields

    if (!order) {
      return res.status(404).json({ message: "Order not found." });
    }

    res.status(200).json({ message: "Order fetched successfully!", order });
  } catch (error) {
    console.error("Error fetching order:", error.message);
    res.status(500).json({ message: "Failed to fetch order.", error });
  }
};
