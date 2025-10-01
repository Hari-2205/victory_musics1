import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
 
  address: { type: String, required: true },
  paymentMethod: { type: String, required: true },
  items: [
    {
      model: { type: String, required: true },
      price: { type: String, required: true },
      color: { type: String, required: true },
      description: { type: String },
      details: { type: String },
      image: { type: String },
    },
  ],
});

const Order = mongoose.model("Order", OrderSchema);

export default Order; // Default export for ES Modules
