// ============================================================
// src/components/ScanBox.js
// Allows users to upload a photo of a medicine.
// The image is converted to base64 and sent to the Claude API.
// ============================================================

import React, { useRef, useState } from "react";
import "./ScanBox.css";

// Props:
//   onScan    - function called with base64 image data when user clicks Analyze
//   isLoading - boolean, true while API is processing
function ScanBox({ onScan, isLoading }) {
  // Store the image preview URL (so we can show the photo the user picked)
  const [preview, setPreview] = useState(null);

  // Store the base64 encoded image data (to send to the API)
  const [imageBase64, setImageBase64] = useState(null);

  // Reference to the hidden file input element
  const fileInputRef = useRef(null);

  // Called when the user selects an image file
  const handleFileChange = (e) => {
    const file = e.target.files?.[0]; // Get the selected file
    if (!file) return;

    // FileReader converts the image file into base64 format
    const reader = new FileReader();

    reader.onload = (event) => {
      const result = event.target.result; // This is "data:image/jpeg;base64,xxxx..."
      setPreview(result);                  // For showing the image preview

      // API needs only the base64 part (after the comma)
      const base64Only = result.split(",")[1];
      setImageBase64(base64Only);
    };

    reader.readAsDataURL(file); // Start reading the file
  };

  // Called when user clicks "Analyze" button
  const handleAnalyze = () => {
    if (imageBase64) {
      onScan(imageBase64); // Pass base64 up to App.js
    }
  };

  // Clicking the styled div opens the hidden file picker
  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="scan-box">
      <p className="scan-label">📸 Scan or Upload Medicine Image</p>

      {/* ---- Drop Zone / Upload Area ---- */}
      <div className="scan-dropzone" onClick={openFilePicker}>

        {/* Hidden file input — we trigger it programmatically */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*" // Only accept image files
          onChange={handleFileChange}
          style={{ display: "none" }}
        />

        {/* Before image is selected: show upload prompt */}
        {!preview && (
          <>
            <div className="scan-icon">📷</div>
            <h3 className="scan-title">Click to Upload Medicine Photo</h3>
            <p className="scan-hint">
              Take a photo of the medicine box, label, or pill — AI will identify it for you
            </p>
          </>
        )}

        {/* After image is selected: show the preview */}
        {preview && (
          <img
            src={preview}
            alt="Medicine preview"
            className="scan-preview"
          />
        )}
      </div>

      {/* ---- Analyze Button (only shown after image selected) ---- */}
      {imageBase64 && (
        <button
          className="btn btn-primary btn-full"
          onClick={handleAnalyze}
          disabled={isLoading}
        >
          {isLoading ? "🔍 Analyzing Medicine..." : "🔍 Analyze Medicine Image"}
        </button>
      )}

      {/* ---- Instructions ---- */}
      <p className="scan-tip">
        💡 Tip: Make sure the medicine label or packaging is clearly visible in the photo.
      </p>
    </div>
  );
}

export default ScanBox;
