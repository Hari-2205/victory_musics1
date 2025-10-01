import mongoose from "mongoose";

const CartSchema = new mongoose.Schema({
  model: { type: String, required: true },
  price: { type: String, required: true },
  color: { type: String },
  description: { type: String },
  details: { type: String },
  image: { type: String },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
});

const Cart = mongoose.model("Cart", CartSchema);

export default Cart;
