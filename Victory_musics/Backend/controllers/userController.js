import User from "../models/User.js"; // Ensure the User model is imported

// Controller for user signup (registration)
export const signUp = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    // Input validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email, and password are required!" });
    }

    // Check if the user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User with this email already exists!" });
    }

    // Create and save a new user
    const newUser = new User({ name, email, phone, password });
    await newUser.save();

    res.status(201).json({ message: "Signup successful!", user: newUser });
  } catch (error) {
    console.error("Error during signup:", error.message);
    res.status(500).json({ message: "Failed to register user", error: error.message });
  }
};

// Controller for user login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Input validation
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required!" });
    }

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found!" });
    }

    // Validate password
    if (user.password !== password) {
      return res.status(401).json({ message: "Invalid password!" });
    }

    res.status(200).json({ message: "Login successful!", user });
  } catch (error) {
    console.error("Error during login:", error.message);
    res.status(500).json({ message: "Failed to login", error: error.message });
  }
};
export const resetPassword = async (req, res) => {
  try {
    const { email, newPassword } = req.body;

    if (!email || !newPassword) {
      return res.status(400).json({ message: "Email and new password are required!" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found!" });
    }

    user.password = newPassword; // Update password
    await user.save();

    res.status(200).json({ message: "Password reset successfully!" });
  } catch (error) {
    console.error("Error resetting password:", error.message);
    res.status(500).json({ message: "Failed to reset password", error: error.message });
  }
};
