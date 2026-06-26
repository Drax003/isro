from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
from mock_data import generate_mock_hcho_grid
from datetime import datetime

app = FastAPI(title="HCHO Platform API")

# Enable CORS for the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
def health_check():
    return {"status": "healthy"}

@app.get("/api/hcho/grid")
def get_hcho_grid(date: str):
    """
    Returns the HCHO grid for a specific date (YYYY-MM-DD).
    """
    try:
        # Validate date format
        datetime.strptime(date, "%Y-%m-%d")
        data = generate_mock_hcho_grid(date)
        return data
    except Exception as e:
        return {"error": str(e)}

@app.get("/api/hcho/timeseries")
def get_hcho_timeseries(start_date: str, end_date: str, lat: float, lon: float):
    """
    Returns a mock time-series data for a specific location.
    """
    return {
        "status": "not_implemented"
    }
