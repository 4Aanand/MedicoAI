// ============================================================
// src/hooks/useSearchHistory.js
// A custom React Hook to manage recent search history.
//
// What is a custom hook?
// - A function that starts with "use" and uses React hooks inside
// - Lets us reuse stateful logic across different components
// - This hook tracks the last 8 searches the user made
// ============================================================

import { useState } from "react";

// Maximum number of searches to remember
const MAX_HISTORY = 8;

// Custom hook: useSearchHistory
// Returns: [history array, addToHistory function, clearHistory function]
export function useSearchHistory() {
  // State: array of recent search strings
  const [history, setHistory] = useState([]);

  // ---- addToHistory ----
  // Adds a new search term to the front of the history list.
  // Prevents duplicates and keeps the list under MAX_HISTORY items.
  const addToHistory = (term) => {
    if (!term.trim()) return; // Don't save empty searches

    setHistory((prevHistory) => {
      // Remove this term if it already exists (avoid duplicates)
      const filtered = prevHistory.filter(
        (item) => item.toLowerCase() !== term.toLowerCase()
      );
      // Add new term at the beginning, keep only MAX_HISTORY items
      return [term, ...filtered].slice(0, MAX_HISTORY);
    });
  };

  // ---- clearHistory ----
  // Resets history to empty array
  const clearHistory = () => {
    setHistory([]);
  };

  // Return the state and functions for use in components
  return { history, addToHistory, clearHistory };
}
