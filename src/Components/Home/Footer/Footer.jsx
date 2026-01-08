import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
       <div className="footer-section">
          <h4 className="footer-title">AVAILABLE IN</h4>
           <p className="footer-list">
          Lucknow | Agra | Ayodhya | Varanasi | Sivakasi | Madurai | Delhi |
          Chennai | Coimbatore | Trichy | Erode | Salem
          </p>
       </div>

      <hr />


      <div className="footer-section">
        <h4 className="footer-title">BOOK AMBULANCE</h4>
        <p className="footer-list">
          Patient Transfer | Basic Life Support (BLS) | Advanced Life Support
          (ALS) | Dead Body Transfer | Train Ambulance | Veterinary Ambulance |
          Medical Supporter | Woman Supporter | Pet Transfer
        </p>
      </div>

      <hr />

 
      <div className="footer-about">
        <h4 className="footer-title">About Our Service</h4>
        <p>
          Book non-emergency ambulances for patients, pets, or deceased
          transfers. Enter your source and destination, choose a date, compare
          rates, and select your preferred ambulance. Add a supporter if needed,
          including an option for a woman supporter for female patients. After
          booking, track your ambulance in real time from pickup to destination.
        </p>
      </div>

      <hr />
      <div className="footer-links">
        <a href="#">Contact Us</a>
        <a href="#">About Us</a>
        <a href="#">Terms of Use</a>
        <a href="#">Privacy Policy</a>
      </div>
      
      <div className="footer-bottom">
        <p>© 2025 MyAmbulanceApp Pvt. Ltd. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
