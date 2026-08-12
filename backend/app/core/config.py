import os
from pydantic import BaseModel

class Settings(BaseModel):
    PROJECT_NAME: str = "VeriWrite AI Detector API"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api"
    
    # Model configuration
    LOCAL_MODEL_NAME: str = os.getenv("LOCAL_MODEL_NAME", "distilgpt2")
    CLASSIFIER_PATH: str = os.getenv("CLASSIFIER_PATH", "backend/app/models/classifier.joblib")
    SCALER_PATH: str = os.getenv("SCALER_PATH", "backend/app/models/scaler.joblib")
    
    # Thresholds
    AI_THRESHOLD: float = 0.49  # Confidence probability threshold to flag a sentence as AI

settings = Settings()
