import User from "../models/User.js";
import Order from "../models/Order.js";
import Registration from "../models/Registration.js";

export const getProfile = async (req, res) => {
  try {
    const { userId } = req.params;

    // Fetch user details from the User collection
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    // Fetch orders from the Order collection using userId
    const orders = await Order.find({ userId });

    // Fetch lessons (registrations) from the Registration collection using the user's email
    const lessons = await Registration.find({ email: user.email });

    // Respond with user profile, orders, and lessons
    res.status(200).json({
      profile: {
        name: user.name,
        email: user.email,
        phone: user.phone || "Not provided",
      },
      orders,
      lessons,
    });
  } catch (error) {
    console.error("Error fetching profile:", error.message);
    res.status(500).json({ message: "Internal server error." });
  }
};


// Controller to update user profile details
export const updateProfile = async (req, res) => {
  try {
    const { userId } = req.params;
    const { name, phone } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { name, phone },
      { new: true } // Return the updated user
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found." });
    }

    res.status(200).json({ message: "Profile updated successfully.", user: updatedUser });
  } catch (error) {
    console.error("Error updating profile:", error.message);
    res.status(500).json({ message: "Internal server error." });
  }
};
