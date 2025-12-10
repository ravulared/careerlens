"""
FASTAPI APPLICATION ENTRY POINT

Main file that starts the FastAPI server.
Sets up the ML service API and runs the server.

Why here: Entry point for the ML service.
Starts the FastAPI server and makes the API available.
"""

from fastapi import FastAPI
from src.api.routes import app
import uvicorn

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)

