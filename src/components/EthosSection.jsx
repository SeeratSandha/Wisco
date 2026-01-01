import React from "react";
import "./EthosSection.css";

export default function EthosSection() {
  return (
    <section className="ethos-section">
      <div className="ethos-overlay">
        <h2>Our Ethos</h2>
        <p>
        we believe careers are built with clarity, confidence, and the right guidance at the right time. Our ethos is rooted in empowerment—helping individuals unlock their potential through honest mentorship, real-world insight, and intentional growth. We don’t believe in shortcuts or generic advice; we believe in purpose-driven guidance, meaningful connections, and steady progress that compounds over time. Every interaction is designed to elevate mindset, sharpen skills, and align ambition with opportunity—so you don’t just chase success, you build it.
        </p>
      
      <button className="ethos-btn" onClick={() => setFlipped(true)}>
         Learn More About Our Ethos
    </button>
    </div>
    </section>
  );
}