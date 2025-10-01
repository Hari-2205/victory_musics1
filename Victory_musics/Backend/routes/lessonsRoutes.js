import express from "express";
import { getLessons, addLesson, getBookedLessons } from "../controllers/lessonsController.js";

const router = express.Router();

router.get("/", getLessons); // Fetch all lessons
router.post("/", addLesson); // Add a new lesson
router.get("/booked/:userId", getBookedLessons); // Fetch booked lessons by user

export default router;
