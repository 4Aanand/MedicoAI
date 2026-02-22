// ============================================================
// src/components/ResultCard.js
// Displays the AI-generated information for a medicine or disease.
// The AI returns HTML, which we render using dangerouslySetInnerHTML.
// For medicine results, it also shows the "Buy Links" section.
// ============================================================

import React from "react";
import BuyLinks from "./BuyLinks";
import "./ResultCard.css";

// Props:
//   htmlContent - HTML string returned from Claude API
//   type        - "medicine", "disease", or "scan"
//   queryName   - the search term or "Scanned Medicine"
function ResultCard({ htmlContent, type, queryName }) {
  // Determine the emoji icon based on type
  const icon = type === "disease" ? "🩺" : "💊";

  // Show buy links only for medicine searches (not disease searches)
  const showBuyLinks = type === "medicine" || type === "scan";

  return (
    <div className="result-card">

      {/* ---- Card Header: icon + search term ---- */}
      <div className="result-header">
        <span className="result-icon">{icon}</span>
        <h2 className="result-title">{queryName}</h2>
      </div>

      {/* ---- AI Response Content ----
          dangerouslySetInnerHTML renders the HTML returned by Claude.
          This is safe here because we control what Claude returns.
          The AI is instructed to only use <h3>, <p>, <ul>, <li> tags. */}
      <div
        className="result-body"
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />

      {/* ---- Buy Links (medicine only) ---- */}
      {showBuyLinks && <BuyLinks medicineName={queryName} />}

    </div>
  );
}

export default ResultCard;
