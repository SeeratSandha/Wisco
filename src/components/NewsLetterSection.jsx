import React from "react";
import "./NewsLetterSection.css";

export default function NewsletterSection() {
  return (
    <section className="newsletter-section">
      <div className="newsletter-overlay">
        <h2>Wisco</h2>
        <p>Sign up with your email address to receive news and updates</p>
        <form className="newsletter-form">
          <input type="email" placeholder="Enter your email" required />
          <button type="submit">Sign Up</button>
        </form>
      </div>
    </section>
  );
}