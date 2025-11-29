"""Test the AI agent through the API endpoint"""
import requests
import json

BASE_URL = "http://localhost:5000"

print("=" * 60)
print("Testing AI Agent via API Endpoint")
print("=" * 60)

# Test 1: Health check
print("\n1. Testing health check endpoint...")
try:
    response = requests.get(f"{BASE_URL}/")
    print(f"✅ Status: {response.status_code}")
    print(f"Response: {response.json()}")
except Exception as e:
    print(f"❌ Error: {e}")

# Test 2: Phishing scan - Malicious
print("\n2. Testing phishing scan with malicious text...")
try:
    data = {
        "text": "URGENT: Your bank account has been compromised. Click here: http://fake-bank.com"
    }
    response = requests.post(f"{BASE_URL}/api/immune/scan", json=data)
    print(f"✅ Status: {response.status_code}")
    result = response.json()
    print(f"Risk Score: {result.get('risk_score')}/100")
    print(f"Verdict: {result.get('verdict')}")
    print(f"Reason: {result.get('reason')}")
except Exception as e:
    print(f"❌ Error: {e}")

# Test 3: Phishing scan - Safe
print("\n3. Testing phishing scan with safe text...")
try:
    data = {
        "text": "Hey, how are you doing? Want to grab lunch tomorrow?"
    }
    response = requests.post(f"{BASE_URL}/api/immune/scan", json=data)
    print(f"✅ Status: {response.status_code}")
    result = response.json()
    print(f"Risk Score: {result.get('risk_score')}/100")
    print(f"Verdict: {result.get('verdict')}")
    print(f"Reason: {result.get('reason')}")
except Exception as e:
    print(f"❌ Error: {e}")

print("\n" + "=" * 60)
print("✅ API Testing Complete!")
print("=" * 60)
