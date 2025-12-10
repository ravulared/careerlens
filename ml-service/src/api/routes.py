"""
FASTAPI ROUTES

API endpoints for the ML service.
Handles HTTP requests for predictions.

Why in api/: API routes are separated from ML logic.
Keeps API layer separate from business logic and models.
"""

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI()

class PredictionRequest(BaseModel):
    department_id: str
    years: list[int]
    historical_data: dict

@app.post("/predict")
async def predict(request: PredictionRequest):
    """
    Predict future statistics for a department.
    
    Args:
        request: Prediction request with department and years
    
    Returns:
        Predictions for requested years
    """
    # Route handler will be implemented here
    pass

@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy"}

