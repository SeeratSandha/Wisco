import React from "react";
import "./AppointmentSection.css";

export default function AppointmentSection() {
  return (
    <section className="appointment-section">
      <div className="appointment-content">
        {/* Left-side image */}
        <div className="appointment-image">
          <img src="/cup.avif" alt="Book Appointment" />
        </div>

        {/* Right-side text and button */}
        <div className="appointment-text">
          <h2>Connect with Your Expert Advisor</h2>
          <p>
          Take the next step in your professional journey by scheduling a one-on-one session with our experienced advisors. Get personalized guidance, actionable insights, and mentorship tailored to your career goals—all designed to help you succeed with confidence.
          </p>
          <button className="appointment-btn">Book Appointment</button>
        </div>
      </div>
    </section>
  );
}