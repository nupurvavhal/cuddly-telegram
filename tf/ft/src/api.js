// src/api.js
const API_BASE_URL = "http://localhost:5000/api";

export const scanPhishing = async (text) => {
  try {
    const response = await fetch(`${API_BASE_URL}/immune/scan`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    return await response.json();
  } catch (error) {
    console.error("Backend Error:", error);
    return { risk_score: 0, verdict: "Connection Error", reason: "Is Flask running?" };
  }
};

export const getFreedomStatus = async () => {
    const response = await fetch(`${API_BASE_URL}/freedom/status`);
    return await response.json();
};

export const triggerRageSave = async () => {
    const response = await fetch(`${API_BASE_URL}/freedom/accelerate`, { method: "POST" });
    return await response.json();
};

export const simulateRateHike = async () => {
    const response = await fetch(`${API_BASE_URL}/economy/simulate`, { method: "POST" });
    return await response.json();
};