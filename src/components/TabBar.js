// ============================================================
// src/components/TabBar.js
// Navigation tabs at the top of the main content area.
// Lets user switch between: Medicine Search, Disease Search, Scan
// ============================================================

import React from "react";
import "./TabBar.css";

// Tab definitions — each tab has an id, icon emoji, and display label
const TABS = [
  { id: "medicine", icon: "💊", label: "Medicine Lookup" },
  { id: "disease",  icon: "🩺", label: "Disease & Conditions" },
  { id: "scan",     icon: "📸", label: "Scan Medicine" },
];

// Props:
//   activeTab   - the currently selected tab id (string)
//   onTabChange - function called when user clicks a different tab
function TabBar({ activeTab, onTabChange }) {
  return (
    <div className="tab-bar">
      {/* Loop through each tab and render a button */}
      {TABS.map((tab) => (
        <button
          key={tab.id}
          // Add "active" class to the selected tab for styling
          className={`tab-btn ${activeTab === tab.id ? "active" : ""}`}
          onClick={() => onTabChange(tab.id)}
        >
          <span className="tab-icon">{tab.icon}</span>
          <span className="tab-label">{tab.label}</span>
        </button>
      ))}
    </div>
  );
}

export default TabBar;
