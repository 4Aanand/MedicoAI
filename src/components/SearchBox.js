// ============================================================
// src/components/SearchBox.js
// The search panel where users type medicine or disease names.
// Includes: search input, search button, and recent history chips.
// ============================================================

import React, { useState } from "react";
import "./SearchBox.css";

// Props:
//   type        - "medicine" or "disease" (changes placeholder text)
//   onSearch    - function called with the search term when user searches
//   history     - array of recent search strings
//   isLoading   - boolean, true while API call is in progress
function SearchBox({ type, onSearch, history, isLoading }) {
  // Local state: what's typed in the search field
  const [query, setQuery] = useState("");

  // Determine placeholder text based on which tab is active
  const placeholder =
    type === "medicine"
      ? "e.g. Paracetamol, Ibuprofen, Amoxicillin..."
      : "e.g. Diabetes, Hypertension, Migraine...";

  const sectionLabel =
    type === "medicine" ? "💊 Search Medicine" : "🩺 Search Disease or Condition";

  // Called when user clicks Search button
  const handleSearch = () => {
    if (query.trim()) {
      onSearch(query.trim()); // Pass the search term to App.js
    }
  };

  // Allow pressing Enter key to trigger search
  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  // When a history chip is clicked, fill the input with that term
  const handleHistoryClick = (term) => {
    setQuery(term);
    onSearch(term); // Also trigger the search immediately
  };

  return (
    <div className="search-box">

      {/* ---- Section Label ---- */}
      <p className="search-label">{sectionLabel}</p>

      {/* ---- Search Input + Button ---- */}
      <div className="search-row">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="search-input"
          disabled={isLoading} // Disable while searching
        />
        <button
          className="btn btn-primary"
          onClick={handleSearch}
          disabled={isLoading || !query.trim()} // Can't search while loading or empty
        >
          {/* Show different text while loading */}
          {isLoading ? "Searching..." : "Search"}
        </button>
      </div>

      {/* ---- Search History Chips ---- */}
      {/* Only shown if there are previous searches */}
      {history.length > 0 && (
        <div className="history-section">
          <p className="history-label">Recent searches:</p>
          <div className="history-chips">
            {history.map((term) => (
              <button
                key={term}
                className="history-chip"
                onClick={() => handleHistoryClick(term)}
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}

export default SearchBox;
