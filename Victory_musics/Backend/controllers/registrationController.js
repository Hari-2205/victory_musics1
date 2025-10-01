import Registration from "../models/Registration.js";

export const createRegistration = async (req, res) => {
  try {
    const { name, email, instrument, startDate, time } = req.body;

    if (!name || !email || !instrument || !startDate || !time) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const selectedDate = new Date(startDate);
    const currentDate = new Date();
    if (selectedDate < currentDate) {
      return res.status(400).json({ message: "Invalid booking date." });
    }

    const newRegistration = new Registration({
      name,
      email,
      instrument,
      bookingDate: startDate,
      bookingTime: time,
    });
    await newRegistration.save();

    res.status(201).json({ message: "Registration successful!", registration: newRegistration });
  } catch (error) {
    console.error("Error saving registration:", error.message);
    res.status(500).json({ message: "Internal server error.", error: error.message });
  }
};

export const getRegistrationsByEmail = async (req, res) => {
  try {
    const {email} = req.params;
    const registrations = await Registration.find({email})
    res.json(registrations);
  } catch(error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error.", error: error.message });
  }
}
