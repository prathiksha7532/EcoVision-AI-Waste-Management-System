from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="EcoVision API",
    description="AI-powered Smart Waste Management System",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "Welcome to EcoVision API",
        "status": "running"
    }

@app.get("/health")
def health():
    return {
        "status": "healthy"
    }

@app.get("/api/info")
def api_info():
    return {
        "project": "EcoVision",
        "classes": [
            "Cardboard",
            "Glass",
            "Metal",
            "Paper",
            "Plastic",
            "Trash"
        ],
        "ai_enabled": False
    }
