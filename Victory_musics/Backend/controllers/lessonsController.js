import Lesson from "../models/Lesson.js";

// Get all lessons
export const getLessons = async (req, res) => {
  try {
    const lessons = await Lesson.find();
    res.status(200).json(lessons);
  } catch (error) {
    res.status(500).json({ message: "Error fetching lessons", error });
  }
};

// Add a lesson
export const addLesson = async (req, res) => {
  try {
    const { instrument, price, duration, curriculum, notesLink, image, userId } = req.body;

    // Ensure userId and lesson details are provided
    if (!userId || !instrument || !price || !duration || !curriculum || !notesLink || !image) {
      return res.status(400).json({ message: "Incomplete booking details." });
    }

    const newLesson = new Lesson({ instrument, price, duration, curriculum, notesLink, image, userId });
    await newLesson.save();

    res.status(201).json({ message: "Lesson booked successfully!", lesson: newLesson });
  } catch (error) {
    console.error("Error booking lesson:", error.message);
    res.status(500).json({ message: "Error booking lesson", error });
  }
};
export const getBookedLessons = async (req, res) => {
  try {
    const { userId } = req.params;

    // Ensure userId is provided
    if (!userId) {
      return res.status(400).json({ message: "User ID is required." });
    }

    const bookedLessons = await Lesson.find({ userId }).populate("userId", "name email"); // Populate user details
    res.status(200).json(bookedLessons);
  } catch (error) {
    console.error("Error fetching booked lessons:", error.message);
    res.status(500).json({ message: "Error fetching booked lessons", error });
  }
};

