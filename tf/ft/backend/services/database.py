import os
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()

# Initialize Client
try:
    client = MongoClient(os.getenv("MONGO_URI"))
    db = client.fintwin_db
    print("✅ Connected to MongoDB")
except Exception as e:
    print(f"❌ Failed to connect to MongoDB: {e}")
    db = None

# Helper functions to access specific collections
def get_users_collection():
    return db.users

def get_transactions_collection():
    return db.transactions

def get_threats_collection():
    return db.threats