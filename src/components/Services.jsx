import ServiceCard from "./ServicesCard";
import { Link } from "react-router-dom";
import "./Services.css";

export default function Services() {
  return (
    <section className="services-section">
      <div className="services-content">
        
        {/* LEFT SIDE */}
        <div className="services-left">
          <h2>Services We Offer</h2>
          <p>Unlock your potential with expert mentorship, career insights, and personalized guidance.</p>

          <ServiceCard
            title="Basic"
            description="Perfect for getting started."
          />
          <ServiceCard
            title="Intermediate"
            description="More guidance and features."
          />
          <ServiceCard
            title="Advanced"
            description="Complete professional support."
           />
          <Link to="/services" className="learn-more-btn">
            Learn More
          </Link>
        </div>

        {/* RIGHT SIDE */}
        <div className="services-right">
          <img src="/cool.jpg" alt="Services" />
        </div>

      </div>
    </section>
  );
}