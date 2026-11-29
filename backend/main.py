
from fastapi import FastAPI
from datetime import datetime

# Create EcoVision application
app = FastAPI(
    title="EcoVision API",
    description="AI-Powered Smart Waste Classification and Management System",
    version="1.0.0"
)

# Home endpoint
@app.get("/")
def home():
    return {
        "project": "EcoVision",
        "message": "Welcome to EcoVision AI Waste Management System",
        "status": "Backend is running"
    }

# Health check endpoint
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "project": "EcoVision",
        "timestamp": datetime.utcnow().isoformat()
    }

# Project information endpoint
@app.get("/api/info")
def project_info():
    return {
        "project_name": "EcoVision",
        "project_type": "AI Waste Management System",
        "waste_categories": [
            "Plastic",
            "Paper",
            "Glass",
            "Metal",
            "Organic Waste",
            "Cardboard",
            "Other / Unknown"
        ],
        "ai_enabled": False,
        "database_connected": False
    }
