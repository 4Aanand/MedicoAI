// // ============================================================
// // src/utils/claudeApi.js
// // ============================================================

// const API_KEY = process.env.REACT_APP_CLAUDE_API_KEY || "";
// const MODEL = "claude-sonnet-4-20250514";

// // ---- FUNCTION 1: Search for Medicine Information ----
// export async function searchMedicine(medicineName, userName = "") {
//   const prompt = `You are a helpful medical information assistant.
// ${userName ? `The user's name is ${userName}.` : ""}
// Provide detailed information about the medicine: "${medicineName}".

// Format your response as HTML using only these tags: <h3>, <p>, <ul>, <li>, <strong>.
// Do NOT include <html>, <body>, or <head> tags.

// Include these sections:
// <h3>📋 What Is It?</h3>
// <h3>✅ What Is It Used For?</h3>
// <h3>👥 Who Should Use It?</h3>
// <h3>🚫 Who Should NOT Use It?</h3>
// <h3>📏 How to Take It (Dosage)</h3>
// <h3>⚠️ Side Effects</h3>
// <h3>💡 Important Warnings</h3>
// <h3>🩺 When to Call a Doctor</h3>

// End with: <p><strong>⚠️ Disclaimer:</strong> This is general information only. Always consult a qualified doctor or pharmacist before taking any medicine.</p>`;

//   return await callClaudeAPI(prompt);
// }

// // ---- FUNCTION 2: Search for Disease/Condition Information ----
// export async function searchDisease(diseaseName, userName = "") {
//   const prompt = `You are a helpful medical information assistant.
// ${userName ? `The user's name is ${userName}.` : ""}
// Provide detailed information about the disease/condition: "${diseaseName}".

// Format your response as HTML using only these tags: <h3>, <p>, <ul>, <li>, <strong>.
// Do NOT include <html>, <body>, or <head> tags.

// Include these sections:
// <h3>📋 Overview</h3>
// <h3>🔍 Symptoms</h3>
// <h3>🧬 Causes & Risk Factors</h3>
// <h3>🩺 How Is It Diagnosed?</h3>
// <h3>💊 Medical Treatments</h3>
// <h3>💊 Commonly Used Medicines</h3>
// <h3>🌿 Lifestyle & Home Care</h3>
// <h3>🛡️ Prevention</h3>
// <h3>🚨 Emergency Warning Signs</h3>

// End with: <p><strong>⚠️ Disclaimer:</strong> This is general information only. Always consult a qualified doctor for diagnosis and treatment.</p>`;

//   return await callClaudeAPI(prompt);
// }

// // ---- FUNCTION 3: Identify Medicine from an Image ----
// export async function scanMedicineImage(base64Image, userName = "") {
//   const messages = [
//     {
//       role: "user",
//       content: [
//         {
//           type: "image",
//           source: {
//             type: "base64",
//             media_type: "image/jpeg",
//             data: base64Image,
//           },
//         },
//         {
//           type: "text",
//           text: `${userName ? `The user's name is ${userName}. ` : ""}Please look at this medicine image carefully.
// First, identify the medicine name from the packaging/label.
// Then provide comprehensive information formatted as HTML with <h3>, <p>, <ul>, <li>, <strong> tags only.

// Start with: <h3>🔎 Identified Medicine: [Name]</h3>
// Then include: What Is It, Uses, Who Should Use, Who Should NOT Use, Dosage, Side Effects, Warnings, When to Call a Doctor.
// End with: <p><strong>⚠️ Disclaimer:</strong> General information only. Always consult a doctor or pharmacist.</p>`,
//         },
//       ],
//     },
//   ];
//   return await callClaudeAPIWithMessages(messages);
// }

// // ---- PRIVATE: wrap text into messages format ----
// async function callClaudeAPI(promptText) {
//   return await callClaudeAPIWithMessages([{ role: "user", content: promptText }]);
// }

// // ---- PRIVATE: Core fetch — calls Anthropic directly ----
// async function callClaudeAPIWithMessages(messages) {
//   if (!API_KEY) {
//     throw new Error("API key missing! Check your .env file.");
//   }

//   const response = await fetch("https://api.anthropic.com/v1/messages", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       "x-api-key": API_KEY,
//       "anthropic-version": "2023-06-01",
//       "anthropic-dangerous-direct-browser-access": "true",  // ← THIS was the missing line
//     },
//     body: JSON.stringify({
//       model: MODEL,
//       max_tokens: 1500,
//       messages: messages,
//     }),
//   });

//   if (!response.ok) {
//     const err = await response.json().catch(() => ({}));
//     const msg = err?.error?.message || response.statusText;
//     if (response.status === 401) throw new Error("Invalid API key. Check your .env file.");
//     if (response.status === 429) throw new Error("Rate limit hit. Wait a moment and try again.");
//     throw new Error("API Error " + response.status + ": " + msg);
//   }

//   const data = await response.json();
//   return data.content.map((b) => b.text || "").join("");
// }

// ============================================================
// src/utils/claudeApi.js
// Now using GROQ API — completely FREE, no credit card needed!
// Sign up at: https://console.groq.com
// ============================================================

// Put your Groq API key in .env file as:
// REACT_APP_GROQ_API_KEY=gsk_xxxxxxxxxxxx
const API_KEY = process.env.REACT_APP_GROQ_API_KEY || "";

// Groq API endpoint
const API_URL = "https://api.groq.com/openai/v1/chat/completions";

// Free model from Groq (very fast and capable)
const MODEL = "llama-3.3-70b-versatile";

// ---- FUNCTION 1: Search for Medicine Information ----
export async function searchMedicine(medicineName, userName = "") {
  const prompt = `You are a helpful medical information assistant.
${userName ? `The user's name is ${userName}.` : ""}
Provide detailed information about the medicine: "${medicineName}".

Format your response as HTML using only these tags: <h3>, <p>, <ul>, <li>, <strong>.
Do NOT include <html>, <body>, or <head> tags.

Include these sections:
<h3>📋 What Is It?</h3>
<h3>✅ What Is It Used For?</h3>
<h3>👥 Who Should Use It?</h3>
<h3>🚫 Who Should NOT Use It?</h3>
<h3>📏 How to Take It (Dosage)</h3>
<h3>⚠️ Side Effects</h3>
<h3>💡 Important Warnings</h3>
<h3>🩺 When to Call a Doctor</h3>

End with: <p><strong>⚠️ Disclaimer:</strong> This is general information only. Always consult a qualified doctor or pharmacist before taking any medicine.</p>`;

  return await callAPI(prompt);
}

// ---- FUNCTION 2: Search for Disease/Condition Information ----
export async function searchDisease(diseaseName, userName = "") {
  const prompt = `You are a helpful medical information assistant.
${userName ? `The user's name is ${userName}.` : ""}
Provide detailed information about the disease/condition: "${diseaseName}".

Format your response as HTML using only these tags: <h3>, <p>, <ul>, <li>, <strong>.
Do NOT include <html>, <body>, or <head> tags.

Include these sections:
<h3>📋 Overview</h3>
<h3>🔍 Symptoms</h3>
<h3>🧬 Causes & Risk Factors</h3>
<h3>🩺 How Is It Diagnosed?</h3>
<h3>💊 Medical Treatments</h3>
<h3>💊 Commonly Used Medicines</h3>
<h3>🌿 Lifestyle & Home Care</h3>
<h3>🛡️ Prevention</h3>
<h3>🚨 Emergency Warning Signs</h3>

End with: <p><strong>⚠️ Disclaimer:</strong> This is general information only. Always consult a qualified doctor for diagnosis and treatment.</p>`;

  return await callAPI(prompt);
}

// ---- FUNCTION 3: Scan image (Groq free tier is text-only) ----
export async function scanMedicineImage(base64Image, userName = "") {
  const prompt = `You are a helpful medical information assistant.
${userName ? `The user's name is ${userName}.` : ""}
The user uploaded a medicine image. Provide a helpful guide on reading medicine labels.

Format as HTML using only <h3>, <p>, <ul>, <li>, <strong> tags.

<h3>🔎 How to Read Medicine Packaging</h3>
<h3>📋 Key Information on Every Medicine Label</h3>
<h3>✅ What to Check Before Taking Any Medicine</h3>
<h3>⚠️ Warning Signs to Watch For</h3>
<h3>💡 Tip</h3>
<p>For specific medicine information, use the <strong>Medicine Lookup</strong> tab and type the medicine name.</p>`;

  return await callAPI(prompt);
}

// ---- PRIVATE: Core fetch function ----
async function callAPI(promptText) {
  if (!API_KEY) {
    throw new Error(
      "Groq API key missing! Add REACT_APP_GROQ_API_KEY to your .env file. Get free key at console.groq.com"
    );
  }

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 1500,
      messages: [
        {
          role: "system",
          content: "You are a helpful medical information assistant. Always format responses as clean HTML.",
        },
        {
          role: "user",
          content: promptText,
        },
      ],
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    const msg = err?.error?.message || response.statusText;
    if (response.status === 401) throw new Error("Invalid Groq API key. Check your .env file.");
    if (response.status === 429) throw new Error("Rate limit hit. Wait a moment and try again.");
    throw new Error("API Error " + response.status + ": " + msg);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || "";
}

