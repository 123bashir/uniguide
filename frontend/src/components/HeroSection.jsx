import React, { useState, useEffect } from "react";
import "./HeroSection.css";

const images = [
  "/nwu.jpeg",
  "/nwu2.jpeg",
  "/nwu3.jpeg",
  "/nwu4.jpeg"
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000); // Change image every 4 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="hero-section"
      style={{
        backgroundImage: `url(${images[current]})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        transition: "background-image 1s ease-in-out"
      }}
    >
      <div className="hero-overlay">
        <h1 className="hero-title">Shape your tomorrow with <br />skills that inspire"</h1>
        <h2 className="hero-subheading"> FEDERAL MINISTRY OF COMMUNICATION, INNOVATION, AND DIGITAL ECONOMY</h2>
        <div className="hero-actions">
          <button className="hero-btn filled">Apply Now</button>
          <button className="hero-btn outline">Explore training tracks</button>
          <button className="hero-btn outline">How it works</button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection; 