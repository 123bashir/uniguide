import React from "react";
import "./NewsSection.css";

const news = [
  { title: "TVET Initiative Launches New Training Tracks", date: "2024-07-01", desc: "Explore our expanded list of technical and vocational training programs for 2024." },
  { title: "Monthly Stipends Increased", date: "2024-06-15", desc: "Participants will now receive higher monthly stipends as part of our support package." },
  { title: "Application Deadline Extended", date: "2024-06-10", desc: "You now have more time to apply for fully funded training opportunities." },
  { title: "NACOS Tech Conference Announced", date: "2024-07-10", desc: "Join us for our annual tech conference featuring industry leaders and hands-on workshops." },
  { title: "Internship Partners Expanded", date: "2024-07-05", desc: "We have added new companies to our internship program for broader opportunities." },
  { title: "Scholarship Winners Revealed", date: "2024-06-30", desc: "Congratulations to the recipients of this year’s NACOS scholarships!" }
];

const NewsSection = () => (
  <section className="news-section" id="news">
    <h2 className="section-title">Latest News & Announcements</h2>
    <div className="news-cards">
      {news.map((item, idx) => (
        <div className="news-card" key={idx}>
          <div className="news-date">{item.date}</div>
          <div className="news-title">{item.title}</div>
          <div className="news-desc">{item.desc}</div>
        </div>
      ))}
    </div>
  </section>
);

export default NewsSection; 