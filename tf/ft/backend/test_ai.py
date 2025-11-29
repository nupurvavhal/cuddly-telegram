"""Test script to verify AI agent is working"""
from services.ai_agent import scan_phishing_text

# Test 1: Phishing text
print("=" * 50)
print("TEST 1: Phishing/Scam Text")
print("=" * 50)
result1 = scan_phishing_text("Congratulations! You won $1000000. Click here to claim your prize now!")
print(f"Result: {result1}")
print()

# Test 2: Safe text
print("=" * 50)
print("TEST 2: Normal/Safe Text")
print("=" * 50)
result2 = scan_phishing_text("Hi, let's meet for coffee tomorrow at 3pm")
print(f"Result: {result2}")
print()

# Test 3: Suspicious text
print("=" * 50)
print("TEST 3: Suspicious Banking Text")
print("=" * 50)
result3 = scan_phishing_text("Your account will be suspended. Verify immediately: bit.ly/verify123")
print(f"Result: {result3}")
print()

print("✅ AI Agent test complete!")
