import React, { useState } from "react";
import "./FlipFileTest.css";

export default function AppointmentSection() {
  const [flipped, setFlipped] = useState(false);

  const appointmentTimes = [
    { title: "Quick 30-min Meeting", detail: "Focused guidance for specific questions." },
    { title: "1-Hour Session", detail: "Comprehensive discussion on career goals." },
    { title: "2-Hour Deep Dive", detail: "In-depth mentorship and planning." },
  ];

  return (
    <section className="appointment-section">
      
      <div className="appointment-card-wrapper">
        <div className={`appointment-card ${flipped ? "flipped" : ""}`}>
          {/* FRONT SIDE */}
          <div className="appointment-front">
            <div className="appointment-image">
              <img src="/cup.avif" alt="Book Appointment" />
            </div>
            <div className="appointment-text">
            <h2>Connect with Your Expert Advisor</h2>
              <p>
                Take the next step in your professional journey by scheduling a one-on-one session
                with our experienced advisors. Get personalized guidance, actionable insights, and
                mentorship tailored to your career goals.
              </p>
              <button className="appointment-btn" onClick={() => setFlipped(true)}>
               Book Appointment
              </button>
            </div>
          </div>

          {/* BACK SIDE */}
          <div className="appointment-back">
            <h3>Available Appointment Times</h3>
            <div className="time-slots">
              {appointmentTimes.map((slot, i) => (
                <div key={i} className="time-slot-box">
                  <h4>{slot.title}</h4>
                  <p>{slot.detail}</p>
                </div>
              ))}
            </div>
            <button className="time-slot-btn" onClick={() => setFlipped(false)}>Go Back</button>
          </div>
        </div>
      </div>
    </section>
  );
}