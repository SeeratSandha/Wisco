import Navbar from "./Navbar";
import "./LearnMoreService.css";
import { useState } from "react";

import React, { useEffect } from "react";
export default function LearnMoreServices() {
    const [openIndex, setOpenIndex] = useState(null);
    useEffect(() => {
        window.scrollTo(0, 0); // scroll to top when component mounts
      }, []);
    
  const faqs = [
    {
      question: "How can I create an account?",
      answer: "You can create an account by clicking on the 'Join Now' button and signing up with your email and password.",
    },
    {
      question: "What services do you offer?",
      answer: "We offer mentorship and career guidance at basic, intermediate, and advanced levels tailored to your needs.",
    },
    {
      question: "Can I edit my profile later?",
      answer: "Yes, you can update your personal information and documents anytime from your dashboard.",
    },
    {
      question: "Is my information secure?",
      answer: "Absolutely. All data is stored securely using Firebase with proper authentication.",
    },
  ];

  const toggleAnswer = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  return (
    <>
      {/* HERO SECTION */}
      <section className="services-hero">
        <Navbar />
      </section>

      {/* MAIN CONTENT */}
      <section className="services-main">
        <h1>Professional Mentorship & Career Guidance</h1>
        <p>Empowering students and professionals to achieve their career goals through expert mentorship, personalized guidance, and skill development.</p>
        <button className="join-btn">Join Now</button>

        <div className="service-row">
          <div className="service-text">
            <h2>Basic Level- Getting Started</h2>
            <p>
            Kickstart your professional journey with personalized guidance designed for beginners. At this level, you’ll discover your strengths, set achievable goals, create a professional resume, and build essential career skills. Connect with experienced mentors who can help you gain clarity and confidence to take your first steps toward success.
            </p>
          </div>
          <div className="service-image">
            <img src="/cool.jpg" alt="Basic" />
          </div>
        </div>

        <div className="service-row reverse">
          <div className="service-text">
            <h2>Intermediate Level – Skill Building & Networking</h2>
            <p>
            Take your skills to the next level with targeted mentorship and hands-on guidance. Develop practical experience through projects, expand your professional network, and strengthen your portfolio. Prepare for interviews with expert tips and build the competencies needed to stand out in your field.
            </p>
          </div>
          <div className="service-image">
            <img src="/beige.jpeg" alt="Intermediate" />
          </div>
        </div>

        <div className="service-row">
          <div className="service-text">
            <h2>Advanced Level – Career Acceleration</h2>
            <p>
            Accelerate your career with one-on-one mentorship from industry experts. Receive strategic guidance for internships, certifications, and advanced career planning. Enhance leadership, communication, and problem-solving skills, gain industry insights, and get direct support for job or internship applications. Step confidently into advanced roles and achieve your career goals.
            </p>
          </div>
          <div className="service-image">
            <img src="/business.jpg" alt="Advanced" />
          </div>
        </div>
      </section>
      {/* MEET YOUR ADVISOR SECTION */}
<section className="advisor-section">
  <div className="advisor-content">
    {/* LEFT SIDE: Text */}
    <div className="advisor-text">
      <h2>Meet Our Expert Advisor</h2>
      <p>
        Our team of experienced advisors is here to guide you at every step of your career journey. From personalized mentorship to skill development and professional insights, our advisors provide tailored support to help you achieve your goals efficiently and confidently.
      </p>
    </div>

    {/* RIGHT SIDE: Image */}
    <div className="advisor-image">
      <img src="/advisor.webp" alt="Advisor" />
    </div>
  </div>
</section>
 {/* FAQ SECTION */}
<section className="faq-section">
  <h2>Frequently Asked Questions</h2>
  <div className="faq-list">
    {faqs.map((faq, index) => (
      <div key={index} className="faq-row">
        <div className="faq-question" onClick={() => toggleAnswer(index)}>
          {faq.question}
          <span className="faq-toggle">{openIndex === index ? "−" : "+"}</span>
        </div>
        {openIndex === index && (
          <div className="faq-answer">
            {faq.answer}
          </div>
        )}
        <hr />
      </div>
    ))}
  </div>
</section>
    </>
  );
}