import React from "react";
import Navbar from "./Navbar"; // Ensure Navbar is imported correctly
import "../styles/Home.css"; // Import the updated CSS for Home page

const Home = () => {
  return (
    <div className="home-background">
      <div className="home-container">
        <div className="title-box">
          <h1 className="home-title">Victory Musics</h1>
          <p className="home-tagline">"Unleashing the rhythm within"</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
