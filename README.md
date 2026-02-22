# 🏥 MediScan AI — React Project

An AI-powered medical assistant built with React and Claude AI.

---

## 📁 Project Structure

```
mediscan-ai/
├── public/
│   └── index.html              ← The main HTML page (React renders into this)
├── src/
│   ├── index.js                ← Entry point: connects React to HTML
│   ├── App.js                  ← Main component (manages all state & logic)
│   ├── App.css                 ← App-level layout styles
│   ├── styles/
│   │   └── global.css          ← Global CSS variables and base styles
│   ├── utils/
│   │   ├── claudeApi.js        ← All Claude AI API calls (medicine, disease, scan)
│   │   └── buyLinks.js         ← Generates "where to buy" store links
│   ├── hooks/
│   │   └── useSearchHistory.js ← Custom hook to track recent searches
│   └── components/
│       ├── Header.js / .css    ← Hero banner + user name input
│       ├── TabBar.js / .css    ← Medicine / Disease / Scan tab navigation
│       ├── SearchBox.js / .css ← Text search input + history chips
│       ├── ScanBox.js / .css   ← Image upload and analysis
│       ├── ResultCard.js / .css← Displays AI-generated results
│       ├── BuyLinks.js / .css  ← "Where to Buy" store buttons
│       ├── LoadingSpinner.js   ← Spinning loader animation
│       ├── ErrorMessage.js     ← Error display box
│       └── Disclaimer.js       ← Medical safety disclaimer
└── package.json                ← Project dependencies
```

---

## 🚀 How to Run

### 1. Install Node.js
Download from: https://nodejs.org (use LTS version)

### 2. Install dependencies
```bash
cd mediscan-ai
npm install
```

### 3. Start the app
```bash
npm start
```
The app opens at: http://localhost:3000

---

## 🔑 How the Claude AI API Works

The app uses the Anthropic Claude API (`claude-sonnet-4-20250514`).

**API Endpoint:** `https://api.anthropic.com/v1/messages`

**Example request (simplified):**
```js
fetch("https://api.anthropic.com/v1/messages", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1500,
    messages: [{ role: "user", content: "Tell me about Paracetamol" }]
  })
})
```

All API logic is in `src/utils/claudeApi.js`.

---

## 🧠 Key React Concepts Used

| Concept | Where Used |
|---------|-----------|
| `useState` | App.js — manages result, loading, error, tab, userName |
| `useRef` | ScanBox.js — controls the hidden file input element |
| Custom Hook | `useSearchHistory.js` — reusable search history logic |
| Props | All components receive data from parent via props |
| Conditional Rendering | App.js — shows spinner, error, or result based on state |
| `dangerouslySetInnerHTML` | ResultCard.js — renders HTML from Claude API |
| Event Handlers | SearchBox, ScanBox — handle user input events |

---

## ✨ Features

- 💊 **Medicine Search** — Get full info about any medicine
- 🩺 **Disease Search** — Learn about diseases + get medicine suggestions
- 📸 **Scan Medicine** — Upload a photo and AI identifies the medicine
- 👤 **Personalized** — Enter your name for a personalized experience
- 🛒 **Buy Links** — Direct links to Amazon, Walmart, CVS, Google Shopping
- 🕒 **Search History** — Quick access to recent searches
- 📱 **Responsive** — Works on mobile and desktop

---

## ⚠️ Important Note

This app provides **general health information only**. It is not a substitute for professional medical advice. Always consult a qualified doctor or pharmacist.
