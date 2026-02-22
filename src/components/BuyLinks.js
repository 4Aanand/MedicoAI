// ============================================================
// src/components/BuyLinks.js
// Shows "Where to Buy" buttons for a given medicine.
// Each button links to a store search for that medicine.
// ============================================================

import React from "react";
import { getBuyLinks } from "../utils/buyLinks"; // Our utility function
import "./BuyLinks.css";

// Props:
//   medicineName - the name of the medicine to search for in stores
function BuyLinks({ medicineName }) {
  // Generate the store links using our utility function
  const links = getBuyLinks(medicineName);

  return (
    <div className="buy-section">
      <h3 className="buy-heading">🛒 Where to Buy</h3>
      <div className="buy-links-row">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.url}
            target="_blank"          // Open in new tab
            rel="noreferrer"         // Security: don't pass referrer info
            className={`buy-btn ${link.cssClass}`} // e.g. "buy-btn amazon"
          >
            {link.icon} {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}

export default BuyLinks;
