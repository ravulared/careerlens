"""
ML SERVICE CONFIGURATION

Configuration settings for the ML service.
Environment variables, model paths, etc.

Why in core/config/: Core configuration shared across the service.
"""

import os

class Settings:
    ML_MODEL_PATH = os.getenv("ML_MODEL_PATH", "./models")
    DATA_PATH = os.getenv("DATA_PATH", "./data")
    API_HOST = os.getenv("API_HOST", "0.0.0.0")
    API_PORT = int(os.getenv("API_PORT", "8000"))

settings = Settings()

