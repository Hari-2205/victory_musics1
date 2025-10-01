import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

const Navbar = () => {
  // Check the login status from localStorage
  // const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const [isLoggedIn, setIsLoggedIn] = useState();

  useEffect(() => {
      setIsLoggedIn(localStorage.getItem("isLoggedIn"))
      console.log("its working")   
  }) 

  console.log("Login Status (Navbar):", isLoggedIn); // Debugging login state

  return (
    <nav className="navbar">
      <div className="container-fluid">
        <h1 className="navbar-brand">Victory Musics</h1>
        <ul className="navbar-nav">
          {/* Static links visible to all users */}
          <li className="nav-item">
            <Link to="/" className="nav-link">Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/instrument" className="nav-link">Instrument</Link>
          </li>
          <li className="nav-item">
            <Link to="/lessons" className="nav-link">Lessons</Link>
          </li>
          <li className="nav-item">
            <Link to="/cart" className="nav-link">Cart</Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className="nav-link">About</Link>
          </li>

          {/* Conditional links based on login status */}
          {isLoggedIn ? ( // If the user is logged in
            <>
              <li className="nav-item">
                <Link to="/profile" className="nav-link">Profile</Link> {/* Show Profile */}
              </li>
              <li className="nav-item">
                <button
                  className="nav-link logout-button"
                  onClick={() => {
                    // Clear all localStorage data and refresh
                    localStorage.clear();
                    window.location.reload();
                  }}
                >
                  Logout
                </button> {/* Show Logout */}
              </li>
            </>
          ) : ( // If the user is not logged in
            <li className="nav-item">
              <Link to="/login" className="nav-link">Login</Link> {/* Show Login */}
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
