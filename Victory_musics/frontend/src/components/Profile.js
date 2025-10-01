import React, { useState, useEffect } from "react";
import axios from "axios";

const Profile = () => {
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [orders, setOrders] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userId, setUserId] = useState(localStorage.getItem("userId"));
  const [userEmail, setUserEmail] = useState(localStorage.getItem("userEmail"));

  useEffect(() => {
    setUserId(localStorage.getItem("userId"));
    setUserEmail(localStorage.getItem("userEmail"));
  }, []);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!userId) {
        setError("User ID not found. Please log in again.");
        setLoading(false);
        return;
      }

      try {
        console.log("Fetching profile for userID:", userId);

        const response = await axios.get(`http://localhost:5000/api/profiles/${userId}`);
        setProfileData(response.data.profile);

        const ordersResponse = await axios.get(`http://localhost:5000/api/orders/user/${userId}`);
        if (ordersResponse.status === 200) {
          setOrders(ordersResponse.data.orders);
        } else {
          setOrders([]);
        }
      } catch (err) {
        console.error("Error fetching profile:", err.message);
        setError(`Failed to load profile: ${err.response ? err.response.data.message : err.message}`);
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchProfile();
    }
  }, [userId]);

  useEffect(() => {
    const fetchLessons = async () => {
      if (!userEmail) return;

      try {
        console.log("Fetching lessons for:", userEmail);

        const lessonResponse = await axios.get(`http://localhost:5000/api/registrations/${userEmail}`);
        if (lessonResponse.status === 200) {
          setLessons(lessonResponse.data);
        }
      } catch (err) {
        console.error("Error fetching lessons:", err.message);
      }
    };

    fetchLessons();
  }, [userId, userEmail]);

  if (loading) return <p className="text-center text-lg text-blue-500 animate-pulse">Loading...</p>;
  if (error) return <p className="text-center text-red-500 font-bold">{error}</p>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 bg-blue-50 rounded-xl shadow-2xl space-y-12 font-sans">
      {/* Profile Section */}
      <div className="border-b border-blue-300 pb-6 space-y-4">
        <h2 className="text-4xl font-bold text-blue-600 tracking-wider">Profile Details</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-700">
          <p className="text-lg hover:text-blue-500 transition-all duration-300">
            <strong>Name:</strong> {profileData.name}
          </p>
          <p className="text-lg hover:text-blue-500 transition-all duration-300">
            <strong>Email:</strong> {profileData.email}
          </p>
          <p className="text-lg hover:text-blue-500 transition-all duration-300">
            <strong>Phone:</strong> {profileData.phone}
          </p>
        </div>
      </div>

      {/* Orders Section */}
      <div className="border-b border-blue-300 pb-6 space-y-6">
        <h3 className="text-3xl font-semibold text-blue-600 tracking-wide mb-4">Your Orders</h3>
        {orders.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {orders.map((order) => (
              <div
                key={order._id}
                className="p-5 bg-blue-100 rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition duration-300"
              >
                <p className="text-lg text-gray-700"><strong>Order ID:</strong> {order._id}</p>
                <p className="text-gray-600"><strong>Items:</strong> {order.items.map((item) => item.model).join(", ")}</p>
                <p className="text-gray-600"><strong>Payment Method:</strong> {order.paymentMethod}</p>
                <p className="text-gray-600"><strong>Address:</strong> {order.address}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-lg">No orders placed yet.</p>
        )}
      </div>

      {/* Lessons Section */}
      <div>
        <h3 className="text-3xl font-semibold text-blue-600 tracking-wide mb-4">Booked Lessons</h3>
        {lessons.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {lessons.map((lesson) => (
              <div
                key={lesson._id}
                className="p-5 bg-blue-100 rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition duration-300"
              >
                <p className="text-lg text-gray-700"><strong>Instrument:</strong> {lesson.instrument}</p>
                <p className="text-gray-600"><strong>Date:</strong> {new Date(lesson.bookingDate).toLocaleDateString()}</p>
                <p className="text-gray-600"><strong>Time:</strong> {lesson.bookingTime}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-lg">No lessons booked yet.</p>
        )}
      </div>
    </div>
  );
};

export default Profile;