Product Requirements Document (PRD): FinTwin
Version: 1.0 (Hackathon MVP) Date: November 27, 2025 Team: THE FINTWINS Status: In Development

1. Introduction
1.1 Purpose
The purpose of FinTwin is to eliminate the "cognitive load" of modern financial management. Unlike traditional tools that provide passive insights (charts/graphs), FinTwin is an Agentic AI that acts as a user's autonomous "financial twin," executing strategies based on the user's defined philosophy and values.

1.2 Problem Statement
Modern life requires managing a complex web of subscriptions, bills, savings goals, and threats. This causes "decision fatigue," leading users to miss savings opportunities, fall victim to "loyalty penalties" on bills, and suffer from low-level financial anxiety. Users have the information but lack the cognitive bandwidth to act.

1.3 Vision
To build a "Glass Guardian"—a transparent, secure, and proactive AI agent that moves the user from financial insight to autonomous financial action, reclaiming their mental headspace.

2. Product Overview
2.1 Value Proposition
Autonomy: "Done-for-you" finance. The AI negotiates, cancels, and moves money.

Philosophy-Driven: Decisions are based on the user's core values (e.g., "Freedom > Luxury"), not just rigid budgets.

Protection: An active "Financial Immune System" that neutralizes threats before they cause harm.

Privacy: A "Local-First" architecture that ensures the AI helps you without spying on you.

2.2 Target Audience
The Busy Professional: High earners with complex finances but zero time to optimize them.

The Anxious Saver: Individuals terrified of fraud or recession who need a "guardian."

The Social Spender: People navigating shared expenses with friends/partners of different income levels.

3. Functional Requirements
3.1 Core Pillar: The Autonomous Twin (MVP)
FR-01 Philosophy Onboarding:

Description: A conversational chat interface to capture user values (e.g., risk tolerance, life goals).

Output: A structured "User Philosophy Profile" stored in the database.

FR-02 Autonomous Subscription Management:

Description: Scans transaction logs for unused recurring payments.

Action: Generates an "Approve/Deny" proposal card to cancel specific services.

FR-03 Proactive Bill Negotiation:

Description: AI agent simulates interaction with service provider chatbots.

Action: Negotiates lower rates for internet/phone bills based on competitor data.

FR-04 Smart "Goal-Based" Micro-Saving:

Description: Detects cash flow surplus.

Action: Autonomously siphons small "safe" amounts into specific goals (e.g., "Goa Trip").

3.2 Pillar: The Financial Immune System (Security)
FR-05 Phishing Sniffer:

Description: Input field for analyzing suspicious texts/emails.

Action: LLM analyzes text for social engineering cues and provides a Risk Score (0-100) and Verdict.

FR-06 Predictive Anomaly Detection:

Description: Monitors for patterns like "Impossible Travel" (transactions in distant locations within short timeframes).

Action: Triggers a "High Threat" alert on the dashboard.

FR-07 Autonomous Response Protocol:

Description: Upon confirming a high threat.

Action: Simulates locking the primary card and generating a single-use virtual card for pending legitimate payments.

3.3 Pillar: Financial Empowerment (Innovations)
FR-08 The Freedom Fund (Project Autonomy):

Description: Calculates the "Fuck You Money" number (6 months expenses).

Visual: "Days Until Freedom" countdown clock.

Action: "Rage Save" button allows users to aggressively cut short-term budget to accelerate the countdown.

FR-09 Debt Demolition (Chain Breaker):

Visual: Represents loans as chain links.

Action: "Final Push" intervention proposes lump-sum payment when remaining balance < cash surplus.

FR-10 Personal Economic Radar:

Description: Monitors macro-economic indicators (Interest Rates, Tech Layoffs).

Action: Visualizes impact (e.g., EMI increase) and proposes a "Defensive Mode" shift (pausing discretionary goals).

3.4 Pillar: Social & Ethical (Smart Split)
FR-11 Smart Split Circles:

Description: A group expense splitting tool for friends/couples.

Logic: Calculates "Fair Capacity Split" (e.g., 70/30) based on income/philosophy, not just 50/50.

Privacy: Uses simulated Zero-Knowledge Proof (ZKP) logic to prove fairness without revealing raw salaries.

4. User Experience (UX/UI) Requirements
4.1 Design System: "The Glass Guardian"
Theme: Modern Dark Mode (bg-slate-950).

Aesthetics: Glassmorphism (translucent cards, blur effects), glowing gradients for "Aura," monospaced fonts for data.

Motion: Smooth transitions using Framer Motion (no jarring page loads).

4.2 Key UI Components
The Shield: A central status icon (Green = Safe, Red = Threat) that pulses.

The Countdown: A massive, ticking clock for the Freedom Fund.

The Ripple: Visual effect for the Economic Radar to show external threats hitting personal finances.

Action Cards: Clear "Approve / Deny" cards for all autonomous proposals.

5. Technical Architecture
5.1 Tech Stack
Frontend: React (Vite), Tailwind CSS, Framer Motion.

Backend: Python (Flask) for AI agents and logic.

Database: MongoDB (User profiles, philosophy, transaction logs).

AI Engine: LLM API (Gemini/OpenAI) for NLP, negotiation, and threat analysis.

Privacy/Web3: Node.js (ZKP simulation), Solidity (Mock verification contract).

5.2 Data Flow (Privacy First)
Local-First: Transaction parsing happens on-device or in a secure session where possible.

Black Box Processing: AI analysis occurs in isolated environments; raw data is discarded after action.

Kill Switch: User has a one-click option to wipe all data/memory.

6.Success Metrics
Functionality: Does the "Agentic Action" (e.g., auto-cancel) work without manual intervention?

Experience: Does the "Freedom Countdown" update dynamically?

Wow Factor: Does the "Immune System" red-alert demo successfully convey the concept?

Clarity: Can a judge understand the "Smart Split" ZKP concept within 30 seconds?