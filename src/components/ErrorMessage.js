// ============================================================
// src/components/ErrorMessage.js
// Shows an error message if the API call fails.
// ============================================================

import React from "react";
import "./ErrorMessage.css";

// Props:
//   message - the error message string to display
function ErrorMessage({ message }) {
  return (
    <div className="error-box">
      <span className="error-icon">❌</span>
      <p>{message || "Something went wrong. Please try again."}</p>
    </div>
  );
}

export default ErrorMessage;
