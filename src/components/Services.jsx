import ServiceCard from "./ServicesCard";
import "./Services.css";

export default function Services() {
  return (
    <section className="services-section">
      <div className="services-content">
        
        {/* LEFT SIDE */}
        <div className="services-left">
          <h2>Services We Offer</h2>
          <p>We are a greta comapny offer the milestonefor ones who are strugling with their careers and looking for the wayout to be something valauble</p>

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
        </div>

        {/* RIGHT SIDE */}
        <div className="services-right">
          <img src="/cool.jpg" alt="Services" />
        </div>

      </div>
    </section>
  );
}