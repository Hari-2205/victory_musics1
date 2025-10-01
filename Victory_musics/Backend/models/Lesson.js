import mongoose from "mongoose";

const LessonSchema = new mongoose.Schema({
  instrument: { type: String, required: true },
  price: { type: String, required: true },
  duration: { type: String, required: true },
  curriculum: { type: [String], required: true },
  notesLink: { type: String, required: true },
  image: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
   // Reference to the user
});

export default mongoose.model("Lesson", LessonSchema);
