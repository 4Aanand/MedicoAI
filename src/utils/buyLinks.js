// ============================================================
// src/utils/buyLinks.js
// This file generates "where to buy" links for medicines.
// We create search URLs for popular online pharmacies/stores.
// ============================================================

// Each store has: label, CSS class name, emoji icon, and URL builder
const STORES = [
  {
    label: "Amazon",
    cssClass: "amazon",   // Used for styling in BuyLinks.css
    icon: "📦",
    // encodeURIComponent makes the medicine name URL-safe (spaces → %20 etc.)
    getUrl: (name) =>
      `https://www.amazon.com/s?k=${encodeURIComponent(name + " medicine")}`,
  },
  {
    label: "Walmart",
    cssClass: "walmart",
    icon: "🛒",
    getUrl: (name) =>
      `https://www.walmart.com/search?q=${encodeURIComponent(name)}`,
  },
  {
    label: "CVS Pharmacy",
    cssClass: "cvs",
    icon: "💊",
    getUrl: (name) =>
      `https://www.cvs.com/search?searchTerm=${encodeURIComponent(name)}`,
  },
  {
    label: "Google Shopping",
    cssClass: "google",
    icon: "🔍",
    getUrl: (name) =>
      `https://www.google.com/search?q=buy+${encodeURIComponent(name + " medicine")}&tbm=shop`,
  },
];

// ---- EXPORTED FUNCTION ----
// Returns an array of link objects for a given medicine name
// Example output:
// [{ label: "Amazon", cssClass: "amazon", icon: "📦", url: "https://..." }, ...]
export function getBuyLinks(medicineName) {
  return STORES.map((store) => ({
    label: store.label,
    cssClass: store.cssClass,
    icon: store.icon,
    url: store.getUrl(medicineName), // Generate the actual URL
  }));
}
