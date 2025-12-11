"""
FASTAPI ROUTES

API endpoints for the ML service.
Handles HTTP requests for predictions.

Why in api/: API routes are separated from ML logic.
Keeps API layer separate from business logic and models.
"""

from fastapi import FastAPI, HTTPException
from src.core.validators.request_validators import PredictionRequest
from src.services.predictor import get_predictions

app = FastAPI()

@app.post("/predict")
async def predict(request: PredictionRequest):
    """
    Predict future statistics for a department.
    
    Args:
        request: Prediction request with department and years
    
    Returns:
        Predictions for requested years
    """
    try:
        predictions = await get_predictions(request.department_id, request.years)
        return {"data": predictions}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy"}

