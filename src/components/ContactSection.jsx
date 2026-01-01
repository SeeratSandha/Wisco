import React from "react";
import "./ContactSection.css";

export default function ContactSection() {
  return (
    <section className="contact-section">
         <div className="section-divider"></div>
      <div className="contact-container">
        
        {/* LEFT SIDE */}
        <div className="contact-left">
          <h2>Contact Us</h2>
          <p>
            Interested to be a member of our team? Fill out some info and we’ll
            be in touch shortly. We can’t wait to hear from you!
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="contact-right">
        <form className="contact-form">

<div className="form-group">
  <label>
    Name <span>(Required)</span>
  </label>
  <div className="name-row">
    <input type="text" placeholder="First Name" required />
    <input type="text" placeholder="Last Name" required />
  </div>
</div>

<div className="form-group">
  <label>
    Email <span>(Required)</span>
  </label>
  <input type="email" placeholder="Email" required />
</div>

<div className="form-group">
  <label>
    Message <span>(Required)</span>
  </label>
  <textarea placeholder="Your Message" rows="5" required></textarea>
</div>

<button type="submit">Send</button>
</form>
</div>
        </div>
        </section>
    );
    }