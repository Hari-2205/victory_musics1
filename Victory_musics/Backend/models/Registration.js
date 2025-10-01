import mongoose from "mongoose";

const RegistrationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: false }, // Ensure `unique: true` is removed
  instrument: { type: String, required: true },
  bookingDate: { type: Date, required: true },
  bookingTime: { type: String, required: true },
});

export default mongoose.model("Registration", RegistrationSchema);
