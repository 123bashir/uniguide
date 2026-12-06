import React from "react";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import "./ContactSection.css";

const ContactSection = () => (
  <section className="contact-section" id="contact">
    <h2 className="section-title">Contact & Support</h2>
    <div className="contact-cards">
      {/* <div className="contact-info-card">
        <div className="contact-info-item"><MdEmail className="contact-icon" /> info@tvet.gov.ng</div>
        <div className="contact-info-item"><MdPhone className="contact-icon" /> +234 800 123 4567</div>
        <div className="contact-info-item"><MdLocationOn className="contact-icon" /> Federal Ministry of Education, Abuja, Nigeria</div>
      </div> */}
      <form className="contact-form-card" onSubmit={e => e.preventDefault()}>
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" required />
        <button type="submit">Send Message</button>
      </form>
    </div>
  </section>
);

export default ContactSection; 