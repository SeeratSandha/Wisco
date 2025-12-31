import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">WhiteBox</div>
      <ul className="navbar-links">
        <li>About</li>
        <li>Contact</li>
        <li>Services</li>
        <li>Appointment</li>
        <li><button className="register-btn">Register Now</button></li>
      </ul>
    </nav>
  );
};

export default Navbar;