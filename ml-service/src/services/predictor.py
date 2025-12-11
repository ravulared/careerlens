"""
PREDICTION SERVICE

Main prediction logic that uses ML models to generate predictions.
Coordinates between different models and formats predictions.

Why in services/: Business logic for predictions.
Separates prediction logic from API endpoints and model implementations.
"""

from src.models.time_series import predict_time_series
from src.models.regression import predict_regression

async def get_predictions(department_id: str, years: list[int]):
    """
    Get predictions for a department and set of years.
    
    Args:
        department_id: Department identifier
        years: List of years to predict
    
    Returns:
        Predictions for specified years
    """
    # Prediction logic will be implemented here
    # Will use time_series and regression models
    # For now, return placeholder
    return [
        {
            "departmentId": department_id,
            "year": year,
            "predictedPlaced": 0,
            "predictedUnplaced": 0,
            "confidence": 0.0,
        }
        for year in years
    ]

