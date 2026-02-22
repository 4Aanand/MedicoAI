// ============================================================
// src/App.js
// THE MAIN COMPONENT — This is the "brain" of the app.
// It manages all the state and coordinates between components.
//
// Component Tree:
//   App
//   ├── Header          (hero section + name input)
//   ├── Disclaimer      (medical disclaimer banner)
//   ├── TabBar          (Medicine / Disease / Scan tabs)
//   ├── SearchBox       (text search — shown for medicine & disease tabs)
//   ├── ScanBox         (image upload — shown for scan tab)
//   ├── LoadingSpinner  (shown while API is loading)
//   ├── ErrorMessage    (shown if API call fails)
//   └── ResultCard      (shown when results are ready)
// ============================================================

import React, { useState } from "react";

// ---- Import all components ----
import Header from "./components/Header";
import Disclaimer from "./components/Disclaimer";
import TabBar from "./components/TabBar";
import SearchBox from "./components/SearchBox";
import ScanBox from "./components/ScanBox";
import LoadingSpinner from "./components/LoadingSpinner";
import ErrorMessage from "./components/ErrorMessage";
import ResultCard from "./components/ResultCard";

// ---- Import API functions ----
import {
  searchMedicine,
  searchDisease,
  scanMedicineImage,
} from "./utils/claudeApi";

// ---- Import custom hook for search history ----
import { useSearchHistory } from "./hooks/useSearchHistory";

// ---- Import App-level styles ----
import "./App.css";

function App() {
  // ================================================================
  // STATE — Variables that control what the app shows
  // When any state changes, React re-renders the affected components
  // ================================================================

  // The user's saved name (empty string = not set yet)
  const [userName, setUserName] = useState("");

  // Which tab is currently active: "medicine" | "disease" | "scan"
  const [activeTab, setActiveTab] = useState("medicine");

  // The AI-generated HTML result (null = nothing to show yet)
  const [result, setResult] = useState(null);

  // What the user searched for (used as title in result card)
  const [lastQuery, setLastQuery] = useState("");

  // Is the API call in progress? (controls spinner & disabled buttons)
  const [isLoading, setIsLoading] = useState(false);

  // Error message string (null = no error)
  const [error, setError] = useState(null);

  // Custom hook: manages recent search history
  const { history, addToHistory } = useSearchHistory();

  // ================================================================
  // EVENT HANDLERS — Functions that respond to user actions
  // ================================================================

  // ---- When user saves their name ----
  const handleSaveName = (name) => {
    setUserName(name);
  };

  // ---- When user switches tabs ----
  const handleTabChange = (newTab) => {
    setActiveTab(newTab);
    // Clear results when switching tabs for a clean slate
    setResult(null);
    setError(null);
    setLastQuery("");
  };

  // ---- When user searches for a medicine or disease (text search) ----
  const handleSearch = async (query) => {
    // Reset previous results and errors
    setResult(null);
    setError(null);
    setLastQuery(query);
    setIsLoading(true); // Show spinner

    try {
      let htmlResult;

      if (activeTab === "medicine") {
        // Call the medicine search function from claudeApi.js
        htmlResult = await searchMedicine(query, userName);
      } else {
        // Call the disease search function from claudeApi.js
        htmlResult = await searchDisease(query, userName);
      }

      setResult(htmlResult);       // Store the result to display
      addToHistory(query);          // Add to recent searches list

    } catch (err) {
      // If something goes wrong (network error, API error, etc.)
      console.error("Search error:", err);
      setError("Failed to fetch information. Please check your connection and try again.");
    } finally {
      setIsLoading(false); // Hide spinner whether success or error
    }
  };

  // ---- When user uploads and analyzes a medicine image ----
  const handleScan = async (base64Image) => {
    setResult(null);
    setError(null);
    setLastQuery("Scanned Medicine");
    setIsLoading(true);

    try {
      // Call the image scan function from claudeApi.js
      const htmlResult = await scanMedicineImage(base64Image, userName);
      setResult(htmlResult);
      addToHistory("Scanned Medicine");

    } catch (err) {
      console.error("Scan error:", err);
      setError("Failed to analyze the image. Please try again with a clearer photo.");
    } finally {
      setIsLoading(false);
    }
  };

  // ================================================================
  // RENDER — What the app looks like
  // ================================================================

  return (
    <div className="app">

      {/* ---- HEADER (full width, above the container) ---- */}
      <Header
        userName={userName}
        onSaveName={handleSaveName}
      />

      {/* ---- MAIN CONTENT (centered container) ---- */}
      <main className="main-content">

        {/* Medical disclaimer */}
        <Disclaimer />

        {/* Tab navigation: Medicine / Disease / Scan */}
        <TabBar
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />

        {/* ---- Search or Scan Panel ---- */}
        {/* Show SearchBox for medicine and disease tabs */}
        {(activeTab === "medicine" || activeTab === "disease") && (
          <SearchBox
            type={activeTab}
            onSearch={handleSearch}
            history={history}
            isLoading={isLoading}
          />
        )}

        {/* Show ScanBox for the scan tab */}
        {activeTab === "scan" && (
          <ScanBox
            onScan={handleScan}
            isLoading={isLoading}
          />
        )}

        {/* ---- Loading Spinner (shown while API is working) ---- */}
        {isLoading && <LoadingSpinner userName={userName} />}

        {/* ---- Error Message (shown if API call fails) ---- */}
        {error && !isLoading && <ErrorMessage message={error} />}

        {/* ---- Result Card (shown when we have a result) ---- */}
        {result && !isLoading && (
          <ResultCard
            htmlContent={result}
            type={activeTab}
            queryName={lastQuery}
          />
        )}

      </main>

      {/* ---- FOOTER ---- */}
      <footer className="footer">
        <p>Medico AI • Powered by Medico AI</p>
        <p>For informational purposes only — Not a substitute for medical advice</p>
      </footer>

    </div>
  );
}

export default App;
