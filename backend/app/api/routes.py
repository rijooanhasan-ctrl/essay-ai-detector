import logging
from fastapi import APIRouter, HTTPException
from app.api.schemas import EssayInput, AnalysisResult
from app.core.detector import EssayDetector
from app.core.config import settings

logger = logging.getLogger(__name__)

router = APIRouter()
detector = EssayDetector()

# Maximum word count to prevent abuse / timeout on very long essays
MAX_WORDS = 10000

@router.post("/detect", response_model=AnalysisResult)
def detect_essay(payload: EssayInput):
    """
    Analyze an essay using the real feature-based detection pipeline.
    
    Always runs the full pipeline:
    Essay → Segmentation → Feature Extraction → Classification → Evidence Generation
    
    No mock results. No fixture shortcuts. No LLM verdict queries.
    """
    text = (payload.text or "").strip()
    
    # --- Input validation ---
    if not text:
        raise HTTPException(
            status_code=400,
            detail="No essay text provided. Please paste an essay to analyze."
        )
    
    words = text.split()
    word_count = len(words)
    
    if word_count < 15:
        raise HTTPException(
            status_code=400,
            detail=f"Essay is too short for reliable statistical analysis ({word_count} words). Minimum 15 words required."
        )
    
    if word_count > MAX_WORDS:
        raise HTTPException(
            status_code=400,
            detail=f"Essay exceeds the maximum length ({word_count} words). Maximum {MAX_WORDS} words allowed to ensure timely analysis."
        )
    
    # --- Run real detection pipeline ---
    try:
        result = detector.analyze_essay(text)
        return result
    except Exception as e:
        # Log the full error server-side for debugging but never expose internals to the client
        logger.exception(f"Detection pipeline failed: {e}")
        raise HTTPException(
            status_code=500,
            detail="The analysis engine encountered an unexpected error. Please try again or contact support if the issue persists."
        )
