// ============================================================
// src/components/Header.js
// The top hero section of the app.
// Shows the app name, tagline, and user name input form.
// ============================================================

import React, { useState } from "react";
import "./Header.css";

// Props received from parent (App.js):
//   userName    - the currently saved user name (string)
//   onSaveName  - function to call when user saves their name
function Header({ userName, onSaveName }) {
  // Local state: what the user is typing in the name input
  const [nameInput, setNameInput] = useState("");

  // Called when the "Save" button is clicked or Enter is pressed
  const handleSave = () => {
    if (nameInput.trim()) {
      onSaveName(nameInput.trim()); // Pass name up to App.js
      setNameInput("");              // Clear the input field
    }
  };

  // Allow pressing Enter key to save the name
  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSave();
  };

  return (
    <header className="header">
      <div className="header-inner">

        {/* ---- Brand Logo Area ---- */}
        <div className="brand">
          <div className="brand-icon">⚕️</div>
          <span className="brand-name">MediScan AI</span>
        </div>

        {/* ---- Main Headline ---- */}
        <h1 className="header-title">
          Your Smart<br />Medical Assistant
        </h1>

        {/* ---- Subtitle Description ---- */}
        <p className="header-subtitle">
          Scan medicines, search conditions, and get instant AI-powered
          health information — personalized for you.
        </p>

        {/* ---- Name Input Section ---- */}
        {/* If user hasn't saved a name yet, show the input form */}
        {/* Once saved, show a greeting message instead */}
        {!userName ? (
          <div className="name-input-row">
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Enter your name to personalize..."
              className="name-input"
            />
            <button className="btn btn-white" onClick={handleSave}>
              Save Name
            </button>
          </div>
        ) : (
          <div className="name-greeting">
            👋 Hello, <strong>{userName}</strong>! How can I help you today?
          </div>
        )}

      </div>
    </header>
  );
}

export default Header;
