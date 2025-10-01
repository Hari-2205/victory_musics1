import React, { useState, useEffect } from "react";
import axios from "axios";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [totalCost, setTotalCost] = useState(0);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [userId, setUserId] = useState(localStorage.getItem("userId"));

  useEffect(() => {
    setUserId(localStorage.getItem("userId"));
  }, []);

  // Fetch cart items on component load
  useEffect(() => {
    const fetchCartItems = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/cart/${userId}`);
        setCartItems(response.data);

        // Calculate total cost
        const total = response.data.reduce((sum, item) => {
          const price = parseInt(item.price.replace("₹", "").replace(",", ""));
          return sum + price;
        }, 0);
        setTotalCost(total);
      } catch (error) {
        console.error("Error fetching cart items:", error);
        alert("Failed to load cart items.");
      }
    };

    fetchCartItems();
  }, [userId]);

  const handleRemoveFromCart = async (itemId) => {
    try {
      await axios.delete(`http://localhost:5000/api/cart/${itemId}`);
      setCartItems((prevItems) => prevItems.filter((item) => item._id !== itemId));
      alert("Item removed from cart!");
    } catch (error) {
      console.error("Error removing item from cart:", error);
      alert("Failed to remove the item from your cart.");
    }
  };

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
  };

  const handleSubmitOrder = async () => {
    if (!address || !paymentMethod) {
      alert("Please enter your address and select a payment method.");
      return;
    }

    try {
      const orderData = {
        userId,
        address,
        paymentMethod,
        items: cartItems,
      };
      await axios.post("http://localhost:5000/api/orders", orderData);
      alert("Order placed successfully!");
      setCartItems([]);
      setOrderPlaced(false);
      setTotalCost(0); // Reset total cost
      await axios.delete(`http://localhost:5000/api/cart/${userId}`);
    } catch (error) {
      console.error("Error placing order:", error.response?.data || error.message);
      alert("Failed to place the order.");
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 bg-blue-50 rounded-xl shadow-2xl space-y-12 font-mono">
      <h2 className="text-4xl font-extrabold text-blue-600 tracking-wide text-center">
        My Cart
      </h2>

      {cartItems.length > 0 ? (
        <div>
          <ul className="divide-y divide-blue-300">
            {cartItems.map((item) => (
              <li key={item._id} className="flex items-center justify-between py-4">
                <div className="flex items-center">
                  <img
                    src={item.image}
                    alt={item.model}
                    className="w-24 h-24 object-cover rounded-md shadow-lg"
                  />
                  <div className="ml-4">
                    <h3 className="text-xl font-bold text-blue-500">{item.model}</h3>
                    <p className="text-gray-700">Price: {item.price}</p>
                    <p className="text-gray-600">Color: {item.color}</p>
                  </div>
                </div>
                <button
                  className="py-2 px-4 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all duration-200"
                  onClick={() => handleRemoveFromCart(item._id)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-6 text-right">
            <h3 className="text-2xl font-bold text-blue-700">Total: ₹{totalCost.toLocaleString()}</h3>
          </div>
          <button
            className="w-full mt-6 py-3 bg-blue-500 text-white text-lg rounded-lg hover:bg-blue-600 transition-all duration-200"
            onClick={handlePlaceOrder}
          >
            Place Order
          </button>
          {orderPlaced && (
            <div className="mt-8 p-6 rounded-lg shadow-md bg-blue-100">
              <h4 className="text-xl font-bold text-blue-700">Add Address</h4>
              <textarea
                className="mt-4 w-full p-3 rounded-lg bg-blue-50 text-gray-700 placeholder-gray-400 shadow-inner focus:ring-2 focus:ring-blue-500"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your address"
                required
              />
              <h4 className="text-xl font-bold text-blue-700 mt-6">Select Payment Method</h4>
              <div className="mt-4 flex gap-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Online Payment"
                    className="form-radio text-blue-500"
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span className="ml-2 text-gray-700">Online Payment</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Cash on Delivery"
                    className="form-radio text-blue-500"
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span className="ml-2 text-gray-700">Cash on Delivery</span>
                </label>
              </div>
              <button
                className="w-full mt-6 py-3 bg-blue-500 text-white text-lg rounded-lg hover:bg-blue-600 transition-all duration-200"
                onClick={handleSubmitOrder}
              >
                Submit Order
              </button>
            </div>
          )}
        </div>
      ) : (
        <p className="text-center text-blue-600 font-mono">Your cart is empty.</p>
      )}
    </div>
  );
};

export default Cart;
