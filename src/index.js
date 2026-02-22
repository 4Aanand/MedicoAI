// ============================================================
// src/index.js
// This is the ENTRY POINT of the React application.
// It connects React to the HTML page (index.html).
// ============================================================

import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/global.css"; // Global CSS styles
import App from "./App";     // Our main App component

// Find the <div id="root"> in public/index.html and mount React there
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    {/* StrictMode helps catch bugs during development */}
    <App />
  </React.StrictMode>
);
