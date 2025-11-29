from flask import Flask, request, jsonify
from flask_cors import CORS
from services.ai_agent import scan_phishing_text
from services.database import get_threats_collection
from datetime import datetime

app = Flask(__name__)
# Enable CORS so your React app (localhost:5173) can talk to Flask (localhost:5000)
CORS(app) 

# --- ROOT ROUTE: Health Check ---
@app.route('/', methods=['GET'])
def health_check():
    return jsonify({
        "status": "running",
        "message": "FinTwin Backend API is live!",
        "endpoints": [
            "POST /api/immune/scan",
            "GET /api/freedom/status",
            "POST /api/freedom/accelerate",
            "POST /api/economy/simulate"
        ]
    })

# --- ROUTE 1: AI Phishing Scanner ---
@app.route('/api/immune/scan', methods=['POST'])
def scan_phishing():
    data = request.json
    text = data.get('text', '')
    
    if not text:
        return jsonify({"error": "No text provided"}), 400

    # 1. Call the AI Agent
    result = scan_phishing_text(text)
    
    # 2. (Optional) Save the threat to MongoDB if it's malicious
    if result.get('risk_score', 0) > 70:
        threats_col = get_threats_collection()
        if threats_col is not None:
            threats_col.insert_one({
                "text": text[:50] + "...", # Store snippet
                "analysis": result,
                "timestamp": datetime.now()
            })
    
    return jsonify(result)

# --- ROUTE 2: Freedom Fund Status ---
@app.route('/api/freedom/status', methods=['GET'])
def freedom_status():
    # In a real app, query MongoDB for user's savings goals
    return jsonify({
        "freedom_date": "2026-10-12",
        "days_remaining": 412,
        "current_runway_months": 2.5
    })

# --- ROUTE 3: Trigger Rage Save ---
@app.route('/api/freedom/accelerate', methods=['POST'])
def rage_save():
    # Logic: Deduct money from mock account, add to freedom fund
    return jsonify({
        "success": True,
        "message": "Agent autonomously cancelled 'Netflix Standard' and moved ₹499 to Freedom Fund.",
        "new_freedom_date": "2026-09-15"
    })

# --- ROUTE 4: Economic Radar Simulation ---
@app.route('/api/economy/simulate', methods=['POST'])
def simulate_economy():
    return jsonify({
        "event": "Central Bank Repo Rate Hike (+0.50%)",
        "impact": {
            "monthly_increase": 2400,
            "affected_loan": "Home Loan (HDFC)",
            "new_emi": 27400
        },
        "action": "Defensive Mode Activated"
    })

if __name__ == '__main__':
    print("🚀 FinTwin Backend running on http://localhost:5000")
    app.run(debug=False, port=5000)