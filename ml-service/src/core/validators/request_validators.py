"""
REQUEST VALIDATORS

Validation logic for API requests.
Ensures incoming data is valid before processing.

Why in core/validators/: Core validation logic used across endpoints.
"""

from pydantic import BaseModel, Field
from typing import List

class PredictionRequest(BaseModel):
    department_id: str = Field(..., description="Department ID")
    years: List[int] = Field(..., description="List of years to predict")
    
    class Config:
        json_schema_extra = {
            "example": {
                "department_id": "cse",
                "years": [2024, 2025, 2026, 2027, 2028]
            }
        }

