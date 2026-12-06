import React, { useState } from "react";
import "./DevelopersPage.css";

const developers = [
  { name: "Aisha Bello", role: "Frontend Developer", avatar: "https://randomuser.me/api/portraits/women/44.jpg", bio: "Aisha specializes in React and modern UI frameworks." },
  { name: "Musa Abdullahi", role: "Backend Developer", avatar: "https://randomuser.me/api/portraits/men/45.jpg", bio: "Musa builds robust APIs and scalable server-side apps." },
  { name: "Fatima Sani", role: "UI/UX Designer", avatar: "https://randomuser.me/api/portraits/women/46.jpg", bio: "Fatima crafts user-friendly and beautiful interfaces." },
  { name: "Ibrahim Umar", role: "Full Stack Developer", avatar: "https://randomuser.me/api/portraits/men/47.jpg", bio: "Ibrahim bridges frontend and backend with ease." },
  { name: "Maryam Ali", role: "Mobile Developer", avatar: "https://randomuser.me/api/portraits/women/48.jpg", bio: "Maryam creates cross-platform mobile apps." },
  { name: "Suleiman Garba", role: "DevOps Engineer", avatar: "https://randomuser.me/api/portraits/men/49.jpg", bio: "Suleiman automates deployments and manages cloud infrastructure." }
];

const DevelopersPage = () => {
  const [selectedDev, setSelectedDev] = useState(null);

  return (
    <section className="developers-section">
      <h2 className="section-title">Meet Our Developers</h2>
      <div className="developers-grid">
        {developers.map((dev, idx) => (
          <div className="developer-card" key={idx}>
            <img src={dev.avatar} alt={dev.name} className="developer-avatar" />
            <div className="developer-name">{dev.name}</div>
            <div className="developer-role">{dev.role}</div>
            <button className="see-more-btn" onClick={() => setSelectedDev(dev)}>See More</button>
          </div>
        ))}
      </div>
      {selectedDev && (
        <div className="dev-modal-overlay" onClick={() => setSelectedDev(null)}>
          <div className="dev-modal" onClick={e => e.stopPropagation()}>
            <button className="dev-modal-close" onClick={() => setSelectedDev(null)}>&times;</button>
            <img src={selectedDev.avatar} alt={selectedDev.name} className="developer-avatar modal-avatar" />
            <div className="developer-name modal-name">{selectedDev.name}</div>
            <div className="developer-role modal-role">{selectedDev.role}</div>
            <div className="developer-bio modal-bio">{selectedDev.bio}</div>
          </div>
        </div>
      )}
    </section>
  );
};

export default DevelopersPage; 