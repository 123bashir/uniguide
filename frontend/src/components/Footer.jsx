import React from 'react';
import './Footer.css';
import { FaTwitter, FaFacebookF, FaLinkedinIn } from 'react-icons/fa';
import { MdLocationOn, MdEmail } from 'react-icons/md';
import { BsFillTelephoneFill } from 'react-icons/bs';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col about-col">
          <img src="/nacoslogo.png" alt="NACOS National" className="footer-logo" />
          <p className="about-text">
            Nigeria Association of Computing Students (NACOS Northwest University Kano) is the Umbrella body for students studying Computer Science, Software Engineering, Information Communication Technology, And  Cyber Security .
          </p>
        </div>

        <div className="footer-col links-col">
          <h3 className="footer-title">Get In Touch</h3>
          <ul className="footer-links">
            <li><MdLocationOn className="footer-icon" /> National Secretariat: Nigeria Computer Society Plot 10 Otumba Jobi Fele-way, Alausa Ikeja, Lagos State, Nigeria.</li>
            <li><MdEmail className="footer-icon" /> <a href="mailto:nacosnatl@gmail.com">nacosnatl@gmail.com</a></li>
            <li><BsFillTelephoneFill className="footer-icon" /> +234 707 527 0924</li>
            <li><BsFillTelephoneFill className="footer-icon" /> +234 906 688 5705</li>
          </ul>
          <div className="social-icons">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedinIn /></a>
          </div>
        </div>

        <div className="footer-col links-col">
          <h3 className="footer-title">Quick Links</h3>
          <ul className="footer-links">
            <li><a href="/home">→ Home</a></li>
            <li><a href="/about">→ About Us</a></li>
            <li><a href="/executives">→ National Executives</a></li>
            <li><a href="/events">→ Events</a></li>
            <li><a href="/gallery">→ Gallery</a></li>
            <li><a href="/blog">→ Blog</a></li>
            <li><a href="/contact">→ Contact Us</a></li>
          </ul>
        </div>

        <div className="footer-col links-col">
          <h3 className="footer-title">Useful Links</h3>
          <ul className="footer-links">
            <li><a href="/register-chapter">→ New Chapter Registration</a></li>
            <li><a href="/dues">→ Annual Chapter Dues</a></li>
            <li><a href="/membership">→ NACOS Membership Registration</a></li>
            <li><a href="/ncs-student">→ NCS Student Membership Registration</a></li>
          </ul>
        </div>
      </div>
      <button onClick={scrollToTop} className="scroll-to-top">↑</button>
    </footer>
  );
};

export default Footer; 