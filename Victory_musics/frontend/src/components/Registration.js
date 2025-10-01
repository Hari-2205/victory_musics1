import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const Registration = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { lesson } = location.state;

  const [formData, setFormData] = useState({
    name: "",
    email: localStorage.getItem("userEmail"),
    date: "",
    time: "",
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // Check if user is logged in
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      alert("Please log in to register for a lesson.");
      navigate("/login");
    } else {
      const userEmail = localStorage.getItem("userEmail");
      if (userEmail) {
        setFormData((prevData) => ({ ...prevData, email: userEmail })); // Populate the email field
      } else {
        console.error("Email not found in localStorage.");
      }
    }
  }, [navigate]);

  // Handle input changes
  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [id]: value }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    const registrationData = {
      name: formData.name,
      email: formData.email,
      instrument: lesson.instrument,
      startDate: formData.date,
      time: formData.time,
    };

    try {
      setLoading(true); // Show loading spinner
      const response = await axios.post("http://localhost:5000/api/registrations", registrationData);
      alert("Registration successful!");
      navigate("/lessons"); // Redirect to lessons page
    } catch (error) {
      console.error("Error registering:", error.response?.data || error.message);
      setError(error.response?.data?.message || "Failed to register. Please try again later.");
    } finally {
      setLoading(false); // Hide loading spinner
    }
  };

  return (
    <div className="max-w-lg mx-auto px-6 py-8 bg-blue-50 rounded-lg shadow-lg font-mono">
      <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
        Register for {lesson.instrument}
      </h2>
      {error && <p className="text-red-500 font-medium text-center mb-4">{error}</p>}
      {loading && (
        <p className="text-blue-500 font-medium text-center animate-pulse mb-4">
          Submitting your registration...
        </p>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="form-group">
          <label htmlFor="name" className="block text-gray-700 font-medium">
            Name
          </label>
          <input
            type="text"
            id="name"
            className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.name}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email" className="block text-gray-700 font-medium">
            Email
          </label>
          <input
            type="email"
            id="email"
            className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-lg bg-gray-200 cursor-not-allowed"
            value={formData.email}
            readOnly
          />
        </div>
        <div className="form-group">
          <label htmlFor="date" className="block text-gray-700 font-medium">
            Start Date
          </label>
          <input
            type="date"
            id="date"
            className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.date}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="time" className="block text-gray-700 font-medium">
            Preferred Time
          </label>
          <input
            type="time"
            id="time"
            className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.time}
            onChange={handleInputChange}
            required
          />
        </div>
        <button
          type="submit"
          className="w-full py-3 bg-blue-500 text-white text-lg font-bold rounded-lg hover:bg-blue-600 transition-all duration-300"
          disabled={loading}
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default Registration;
