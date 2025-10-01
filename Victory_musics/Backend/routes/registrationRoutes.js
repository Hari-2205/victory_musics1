import express from "express";
import { createRegistration, getRegistrationsByEmail } from "../controllers/registrationController.js";

const router = express.Router();

// Route to create a registration
router.post("/", createRegistration);
router.get("/:email", getRegistrationsByEmail)

export default router;

