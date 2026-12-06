import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaBookOpen,
  FaBullseye,
  FaGraduationCap,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaBars,
  FaTimes,
  FaCheckCircle,
  FaWhatsapp,
} from 'react-icons/fa';
import './Landing.css';

const services = [
  {
    icon: <FaBookOpen />,
    title: 'Study Resources',
    text: 'Find organised learning materials, past questions and guides designed for your courses.',
  },
  {
    icon: <FaGraduationCap />,
    title: 'UTME & Admissions',
    text: 'Prepare confidently with useful resources, updates and clear admission guidance.',
  },
  {
    icon: <FaBullseye />,
    title: 'Academic Support',
    text: 'Stay informed, connected and ready to achieve better results throughout the session.',
  },
];

const Landing = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="landing-page">
      <header className={`landing-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="landing-container landing-nav">
          <a className="brand" href="#home" aria-label="EduGuide home">
            <span className="brand-mark"><FaGraduationCap /></span>
            <span>EduGuide</span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

          <nav className={`landing-nav-links ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#location" onClick={closeMenu}>Location</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </nav>

          <div className="landing-nav-actions">
            <Link to="/login" className="nav-login">Log in</Link>
            <Link to="/register" className="nav-register">Get started <FaArrowRight /></Link>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-grid landing-container">
            <div className="hero-copy">
              <div className="eyebrow"><span /> Your academic companion</div>
              <h1>Learn smarter.<br /><em>Achieve more.</em></h1>
              <p>
                Everything you need for a successful university journey—study resources,
                academic updates and trusted guidance, all in one place.
              </p>
              <div className="hero-actions">
                <Link to="/register" className="primary-button">Start learning <FaArrowRight /></Link>
                <a href="#services" className="secondary-button">Explore resources</a>
              </div>
              <div className="hero-proof">
                <div className="proof-avatars" aria-label="Students using EduGuide">
                  <span>OA</span><span>ZM</span><span>AM</span>
                </div>
                <div><strong>Trusted by students</strong><small>Learn, prepare and succeed</small></div>
              </div>
            </div>

            <div className="hero-visual" aria-label="Students studying together">
              <div className="hero-image-wrap">
                <img src="/nwu.jpeg" alt="University students studying on campus" />
              </div>
              <div className="floating-card floating-card-top">
                <span className="floating-icon"><FaCheckCircle /></span>
                <div><strong>Exam ready</strong><small>Stay on track</small></div>
              </div>
              <div className="floating-card floating-card-bottom">
                <strong>500+</strong>
                <small>Study resources</small>
              </div>
            </div>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="landing-container">
            <div className="section-heading">
              <div>
                <span className="section-kicker">What we offer</span>
                <h2>Everything for your <em>academic journey</em></h2>
              </div>
              <p>Designed to help you study efficiently, get the right information and make confident decisions.</p>
            </div>

            <div className="services-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <div className="service-icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <a href="#contact" aria-label={`Learn more about ${service.title}`}>
                    Learn more <FaArrowRight />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="location-section" id="location">
          <div className="landing-container location-grid">
            <div className="location-copy">
              <span className="section-kicker">Visit us</span>
              <h2>Find us on campus</h2>
              <p>Northwest University Kano is the heart of our student community. Plan your visit or get in touch.</p>
              <div className="location-details">
                <div><FaMapMarkerAlt /><span><strong>Address</strong><small>Northwest University, Kano, Nigeria</small></span></div>
                <div><FaPhoneAlt /><span><strong>Phone</strong><small>+234 800 000 0000</small></span></div>
              </div>
            </div>
            <div className="map-card">
              <iframe
                title="Northwest University Kano location"
                src="https://www.google.com/maps?q=Northwest+University+Kano+Nigeria&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="landing-container contact-grid">
            <div className="contact-copy">
              <span className="section-kicker">Get in touch</span>
              <h2>Have a question?<br /><em>We’re here to help.</em></h2>
              <p>Send us a message and our team will get back to you.</p>
              <a href="mailto:hello@eduguide.ng"><FaEnvelope /> hello@eduguide.ng</a>
            </div>
            <form className="contact-form" onSubmit={(event) => event.preventEvent?.() || event.preventDefault()}>
              <div className="form-row">
                <label>Full name<input type="text" name="name" placeholder="Your name" required /></label>
                <label>Email address<input type="email" name="email" placeholder="you@example.com" required /></label>
              </div>
              <label>Message<textarea name="message" placeholder="How can we help?" rows="5" required /></label>
              <button type="submit" className="primary-button">Send message <FaArrowRight /></button>
            </form>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="landing-container footer-main">
          <div className="footer-brand">
            <a className="brand brand-light" href="#home"><span className="brand-mark"><FaGraduationCap /></span><span>EduGuide</span></a>
            <p>Helping students learn smarter and build successful academic journeys.</p>
          </div>
          <div className="footer-links">
            <h3>Explore</h3>
            <a href="#services">Services</a>
            <a href="#location">Location</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-links">
            <h3>Account</h3>
            <Link to="/login">Log in</Link>
            <Link to="/register">Create account</Link>
          </div>
        </div>
        <div className="landing-container footer-bottom">
          <span>© {new Date().getFullYear()} EduGuide. All rights reserved.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>

      <a href="https://wa.me/2347060913899?text=Hello%20UniGuide%20Admin%2C%20I%20would%20like%20to%20ask%20about%20UniGuide." className="whatsapp-float" target="_blank" rel="noopener noreferrer" aria-label="Contact UniGuide admin on WhatsApp">
        <FaWhatsapp /><span>Chat with admin</span>
      </a>
    </div>
  );
};

export default Landing;
