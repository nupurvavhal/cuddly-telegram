import os
import google.generativeai as genai
import json
from dotenv import load_dotenv

load_dotenv()

# Configure Gemini
api_key = os.getenv("GEMINI_API_KEY")
if not api_key:
    print("❌ Critical: GEMINI_API_KEY not found in .env")

genai.configure(api_key=api_key)

def scan_phishing_text(text):
    """
    Uses Gemini to analyze text for phishing risks.
    """
    try:
        # Use latest flash model
        model = genai.GenerativeModel('gemini-2.5-flash')
            
        prompt = f"""
        Act as a cybersecurity expert. Analyze this text for phishing/fraud.
        Text: "{text}"
        
        Return ONLY a raw JSON object (no markdown) with this structure:
        {{
            "risk_score": (integer 0-100),
            "verdict": (string "Safe", "Suspicious", or "Malicious"),
            "reason": (string, 1 short sentence explanation)
        }}
        """
        
        response = model.generate_content(prompt)
        
        # Clean the response text to ensure valid JSON
        clean_text = response.text.replace('```json', '').replace('```', '').strip()
        return json.loads(clean_text)

    except Exception as e:
        print(f"AI Error: {e}")
        # Fail-safe response if AI is down
        return {
            "risk_score": 0,
            "verdict": "Error",
            "reason": "AI service unavailable. Please try again."
        }