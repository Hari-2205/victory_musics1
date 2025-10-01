import React from "react";
import "../styles/Footer.css"; // Import the CSS for styling
import img24 from "../Images/what3.jpg";
import img25 from "../Images/instaicon.jpg";

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-logo">
          <h3>Victory Musics</h3>
          <p>Unleashing the rhythm within</p>
        </div>
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/instrument">Instruments</a></li>
            <li><a href="/lessons">Lessons</a></li>
            <li><a href="/cart">Cart</a></li>
            <li><a href="/contact">Contact Us</a></li>
          </ul>
        </div>
        <div className="footer-social">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <a href="https://wa.me/+917075820760" target="_blank" rel="noreferrer">
              <img src={img24} alt="WhatsApp" className="social-icon" />
            </a>
            <a href="https://www.instagram.com/nicolas_madasu_?igsh=MXcxOWV5ZXZiMms1Yw==" target="_blank" rel="noreferrer">
              <img src={img25} alt="Instagram" className="social-icon" />
            </a>
          </div>
        </div>
        <div className="footer-contact">
          <h4>Contact Us</h4>
          <p>Email: nicolasmadasu6@gmail.com</p>
          <p>Phone: +91 7075820760</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 Victory Musics. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
