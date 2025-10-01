import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar"; // Import Navbar
import Home from "./components/Home";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Instrument from "./components/Instrument";
import Lessons from "./components/Lessons";
import Cart from "./components/Cart";
import Registration from "./components/Registration";
import Profile from "./components/Profile";
import About from "./components/About";
import Footer from "./components/Footer";
import ForgotPassword from "./components/ForgotPassword";

const App = () => {
  return (
    <Router>
      <Navbar /> {/* Navbar is outside Routes, visible across all pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/instrument" element={<Instrument />} />
        <Route path="/lessons" element={<Lessons />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/about" element={<About />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Routes>
      <Footer /> {/* Add Footer here */}
    </Router>
  );
};

export default App;
