import React, { useState, useEffect } from "react";
import "./HighContrastToggle.css";

const HighContrastToggle = () => {
  const [highContrast, setHighContrast] = useState(() => {
    return localStorage.getItem("highContrast") === "true";
  });

  useEffect(() => {
    if (highContrast) {
      document.body.classList.add("high-contrast");
    } else {
      document.body.classList.remove("high-contrast");
    }
    localStorage.setItem("highContrast", highContrast);
  }, [highContrast]);

  return (
    <button
      className={`contrast-toggle${highContrast ? " active" : ""}`}
      aria-label="Toggle high contrast mode"
      onClick={() => setHighContrast((v) => !v)}
    >
      {highContrast ? "🌙 High Contrast" : "☀️ Default"}
    </button>
  );
};

export default HighContrastToggle; 