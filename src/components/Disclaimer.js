// ============================================================
// src/components/Disclaimer.js
// Shows a medical disclaimer at the top of the main content.
// Important for user safety and legal reasons.
// ============================================================

import React from "react";
import "./Disclaimer.css";

function Disclaimer() {
  return (
    <div className="disclaimer">
      <span className="disclaimer-icon">⚠️</span>
      <p>
        <strong>Medical Disclaimer:</strong> MedicoScan AI provides general
        health information only. It is NOT a substitute for professional
        medical advice, diagnosis, or treatment. Always consult a qualified
        healthcare professional.
      </p>
    </div>
  );
}

export default Disclaimer;
