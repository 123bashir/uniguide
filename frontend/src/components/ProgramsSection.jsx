import React from "react";
import { FaBookOpen, FaChalkboardTeacher, FaLaptopCode, FaCertificate } from "react-icons/fa";
import "./ProgramsSection.css";

const programs = [
  {
    icon: <FaBookOpen />, 
    title: "Learning Material Online", 
    desc: "Access a wide range of online resources and study materials tailored for university students."
  },
  {
    icon: <FaChalkboardTeacher />, 
    title: "Technical Skills Training", 
    desc: "Hands-on teaching to equip students with in-demand technical skills for the modern workforce."
  },
  {
    icon: <FaLaptopCode />, 
    title: "Webinars & Internships", 
    desc: "Participate in webinars and gain real-world experience through internship opportunities."
  },
  {
    icon: <FaCertificate />, 
    title: "Technical School Certificates", 
    desc: "Earn industry-recognized certificates upon successful completion of our programs."
  }
];

const ProgramsSection = () => (
  <section className="programs-section" id="programs">
    <h2 className="section-title">Our Programs & Services</h2>
    <div className="programs-cards">
      {programs.map((item, idx) => (
        <div className="program-card" key={idx}>
          <div className="program-icon" aria-label={item.title}>{item.icon}</div>
          <div className="program-title">{item.title}</div>
          <div className="program-desc">{item.desc}</div>
        </div>
      ))}
    </div>
  </section>
);

export default ProgramsSection; 