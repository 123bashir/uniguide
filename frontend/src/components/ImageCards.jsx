import React, { useState, useEffect, useRef } from "react";
import "./ImageCards.css";

const members = [
  {
    img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
    name: "Member Name 1",
    role: "Role 1"
  },
  {
    img: "https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5",
    name: "Member Name 2",
    role: "Role 2"
  },
  {
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    name: "Member Name 3",
    role: "Role 3"
  },
  {
    img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca",
    name: "Member Name 4",
    role: "Role 4"
  },
  {
    img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308",
    name: "Member Name 5",
    role: "Role 5"
  },
  {
    img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca",
    name: "Member Name 6",
    role: "Role 6"
  },
  {
    img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308",
    name: "Member Name 7",
    role: "Role 7"
  }
];

const getImageSize = () => {
  if (window.innerWidth < 600) return 150;
  if (window.innerWidth < 900) return 150;
  return 220;
};

const getGap = () => {
  if (window.innerWidth < 600) return 8;
  if (window.innerWidth < 900) return 12;
  return 24;
};

const getVisibleCount = () => {
  if (window.innerWidth < 600) return 1;
  if (window.innerWidth < 900) return 3;
  return 6;
};

const SLIDE_INTERVAL = 1000;
const END_PAUSE = 10000; // 10 seconds

const ImageCards = () => {
  const [current, setCurrent] = useState(0);
  const [visibleCount, setVisibleCount] = useState(getVisibleCount());
  const [imageSize, setImageSize] = useState(getImageSize());
  const [gap, setGap] = useState(getGap());
  const [direction, setDirection] = useState(1); // 1 for right, -1 for left
  const intervalRef = useRef();

  useEffect(() => {
    const handleResize = () => {
      setVisibleCount(getVisibleCount());
      setImageSize(getImageSize());
      setGap(getGap());
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(members.length - visibleCount, 0);
  const slideWidth = imageSize + gap;
  const viewportWidth = visibleCount * imageSize + (visibleCount - 1) * gap;
  const translateX = (current > maxIndex ? maxIndex : current) * slideWidth;

  useEffect(() => {
    if (intervalRef.current) clearTimeout(intervalRef.current);
    if (current === maxIndex && direction === 1 && members.length > visibleCount) {
      // Pause at the end, then reverse direction
      intervalRef.current = setTimeout(() => {
        setDirection(-1);
        setCurrent((prev) => prev - 1);
      }, END_PAUSE);
    } else if (current === 0 && direction === -1) {
      // Pause at the start, then reverse direction
      intervalRef.current = setTimeout(() => {
        setDirection(1);
        setCurrent((prev) => prev + 1);
      }, END_PAUSE);
    } else {
      // Normal interval
      intervalRef.current = setTimeout(() => {
        setCurrent((prev) => {
          if (direction === 1) return Math.min(prev + 1, maxIndex);
          else return Math.max(prev - 1, 0);
        });
      }, SLIDE_INTERVAL);
    }
    return () => clearTimeout(intervalRef.current);
  }, [current, maxIndex, visibleCount, members.length, direction]);

  useEffect(() => {
    if (current > maxIndex) setCurrent(maxIndex);
    if (current < 0) setCurrent(0);
  }, [visibleCount, maxIndex, current]);

  return (
    <div className="carousel-container">
      <h2 className="exco-title">Exco Members</h2>
      <div className="carousel-viewport" style={{ width: viewportWidth }}>
        <div
          className="image-cards-carousel"
          style={{
            transform: `translateX(-${translateX}px)`,
            gap: `${gap}px`
          }}
        >
          {members.map((member, idx) => (
            <div className="image-card-container" key={idx}>
              <img src={member.img} alt={member.name} className="image-card" style={{ width: imageSize, height: imageSize }} />
              <div className="image-card-overlay">
                <div className="member-name">{member.name}</div>
                <div className="member-role">{member.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImageCards; 