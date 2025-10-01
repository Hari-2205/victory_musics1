import React, { useEffect } from "react";
import "../styles/About.css"; // Import CSS for styling
import img21 from "../Images/studio1.jpg";
import img22 from "../Images/studio2.jpeg";
import img23 from "../Images/studio7.jpg";
import img26 from "../Images/studio5.jpg";
import img24 from "../Images/what3.jpg";
import img25 from "../Images/instaicon.jpg";


const About = () => {
  useEffect(() => {
    const slides = document.querySelectorAll(".slide");
    let index = 0;

    const showNextSlide = () => {
      // Hide the current slide
      slides[index].style.display = "none";
      // Move to the next slide
      index = (index + 1) % slides.length;
      // Show the next slide
      slides[index].style.display = "block";
    };

    // Initialize slideshow (show only the first slide initially)
    slides.forEach((slide, idx) => {
      slide.style.display = idx === 0 ? "block" : "none";
    });

    // Start the slideshow
    const interval = setInterval(showNextSlide, 3000);

    // Cleanup on component unmount
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="about-container">
      {/* Slideshow Section */}
      <div className="slideshow">
        <div className="slideshow-images">
          <img src={img21} alt="Studio 1" className="slide" />
          <img src={img26} alt="Studio 2" className="slide" />
          <img src={img23} alt="Pamphlet" className="slide" />
        </div>
      </div>

      {/* About Section */}
      <div className="about-section">
        <h2>About Us</h2>
        <p>
          Welcome to Victory Musics, your premier destination for all things music! 
          From outstanding recording facilities to personalized lessons, we provide 
          a space where creativity thrives and melodies are born.
        </p>
      </div>

      {/* Services Section */}
      <div className="services-section">
        <h2>Our Services</h2>
        <ul>
          <li>State-of-the-art recording studio</li>
          <li>Music lessons for beginners and professionals</li>
          <li>Instrument rentals and sales</li>
          <li>Live jam sessions and events</li>
        </ul>
      </div>

      {/* Address Section */}
      <div className="address-section">
        <h2>Our Address</h2>
        <p>Vidhyanagar colony, beside SBI ATM, opposite Pavan agencies, Huzurabad, Telangana.</p>
      </div>

      {/* Contact Section */}
      <div className="contact-section">
        <h2>Contact Information</h2>
        <p>Email: victorymusics@gmail.com</p>
        <p>Phone: +91 7075820760, 9951016052</p>
        <div className="social-icons">
          <a href="https://wa.me/+917075820760" target="_blank" rel="noreferrer">
            <img src= {img24} alt="WhatsApp" className="social-icon" />
          </a>
          <a href="https://www.instagram.com/nicolas_madasu_?igsh=MXcxOWV5ZXZiMms1Yw==" target="_blank" rel="noreferrer">
            <img src={img25} alt="Instagram" className="social-icon" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
