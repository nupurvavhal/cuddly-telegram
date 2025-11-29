# 🛡️ FinTwin: The Agentic AI Financial Guardian

> **Team:** THE FINTWINS  
> **Track:** Fintech  
> **Event:** MumbaiHacks 2025

## 💡 The Problem: Cognitive Load & Financial Anxiety
Modern financial management is broken. We have infinite data—charts, graphs, credit scores—but zero **bandwidth**. 
* We miss savings opportunities because we don't have time to call internet providers.
* We panic about fraud because we can't monitor transactions 24/7.
* We struggle to split bills with friends because we lack a fair mechanism.

Existing apps give you **Insight**. FinTwin gives you **Action**.

---

## 🤖 The Solution: An Agentic AI Twin
FinTwin is not a budgeting app. It is an **Autonomous Agent** that acts as your financial "Twin." It learns your philosophy (e.g., "Value time over money") and executes financial strategies on your behalf.

### 🌟 Key Features (The "Awe" Factors)

#### 1. 🦠 The Financial Immune System
* **What it does:** Acts as an active defense layer against fraud and social engineering.
* **Agentic Capability:** * **Phishing Sniffer:** Uses **Google Gemini AI** to analyze suspicious texts/emails in real-time and provide a risk verdict.
    * **Autonomous Response:** Simulates freezing cards and generating virtual numbers instantly upon detecting "Impossible Travel" anomalies.

#### 2. 💸 The Freedom Fund (Project Autonomy)
* **What it does:** Reframes "Emergency Funds" into a "Walk-Away Stash."
* **Agentic Capability:** * **Rage Save:** Detects stress spending and proposes aggressive short-term budget cuts to "buy back" freedom days.
    * **Found Money Siphon:** Automatically redirects savings from negotiated bills directly into this fund.

#### 3. ⚖️ Smart Split Circles (Equity > Equality)
* **What it does:** Splits group expenses based on **financial capacity**, not just equal division.
* **The Tech:** Uses a **Zero-Knowledge Proof (ZKP)** simulation to calculate fair ratios (e.g., 70/30 split) without revealing raw salary data to friends.

#### 4. 📡 Personal Economic Radar
* **What it does:** Translates macro-economic news (Rate Hikes, Layoffs) into micro-economic impact.
* **Agentic Capability:** Simulates the exact increase in your EMI and auto-activates "Defensive Mode" to protect cash flow.

---

## 🛠️ Tech Stack

### Frontend (The Glass Guardian)
* **Framework:** React (Vite)
* **Styling:** Tailwind CSS (Glassmorphism Design System)
* **Animations:** Framer Motion
* **Icons:** Lucide React

### AI & Logic (The Brain)
* **LLM:** Google Gemini 1.5 Flash (via `generative-ai` SDK)
* **Architecture:** Hybrid. Real-time AI analysis happens client-side for the demo to ensure zero latency, with a designed Python/Flask microservice architecture for production scaling.

### Privacy First Architecture
* **Local-First:** Transaction parsing logic designed to run on-edge.
* **Zero-Knowledge:** Logic designed to verify financial facts without exposing raw data.

---

## 🚀 How to Run the Prototype

### Prerequisites
* Node.js installed
* A Google Gemini API Key (Free tier)

### Installation Steps

1.  **Clone the Repository**
    ```bash
    git clone [https://github.com/nupurvavhal/fintwin_mumbaihacks_2025]

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Setup Environment Variables**
    Create a `.env` file in the root directory:
    ```env
    VITE_GEMINI_API_KEY="YourKeyHere"
    ```

4.  **Run the App**
    ```bash
    npm run dev
    ```
    Open `http://localhost:5173` in your browser.

---

## 📸 Demo Highlights

### 1. Phishing Sniffer (Live AI)
Go to the **Immune System** tab. Paste this text to test the Agent:
> *"URGENT: Your account is suspended. Click bit.ly/reset now to avoid closure."*
*(The AI will flag this as Malicious based on urgency and suspicious links.)*

### 2. Economic Radar (Simulation)
On the **Home Dashboard**, click the hidden **"Simulate Rate Hike"** button. Watch the "Ripple Effect" update your EMI in real-time.

### 3. The Freedom Countdown
On the **Freedom** tab, click **"Rage Save"**. Watch the chain link shatter and your freedom date move closer.

---

## 🔮 Future Roadmap
* **Full Backend Integration:** Deploy the Python/Flask microservices designed in `/backend`.
* **Real Banking APIs:** Integrate Plaid/Account Aggregator framework for live transaction data.
* **On-Chain ZKP:** Deploy the Solidity verifier contracts to Polygon testnet for the Smart Split feature.

---

**Built by THE FINTWINS for MumbaiHacks 2025.**
