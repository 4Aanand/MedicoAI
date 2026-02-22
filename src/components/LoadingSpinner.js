// ============================================================
// src/components/LoadingSpinner.js
// Shows a loading animation while the API is fetching data.
// ============================================================

import React from "react";
import "./LoadingSpinner.css";

// Props:
//   userName - optional, for a personalized loading message
function LoadingSpinner({ userName }) {
  return (
    <div className="spinner-container">
      {/* Spinning circle */}
      <div className="spinner" />
      {/* Personalized message if user name is set */}
      <p className="spinner-text">
        AI is analyzing your request{userName ? `, ${userName}` : ""}...
      </p>
    </div>
  );
}

export default LoadingSpinner;
