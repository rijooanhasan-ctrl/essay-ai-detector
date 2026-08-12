from typing import List, Optional
from pydantic import BaseModel

class EssayInput(BaseModel):
    text: str

class SentenceMetrics(BaseModel):
    perplexity: float
    perplexity_explanation: str
    sentence_length: int
    rhythm_deviation: float
    vocabulary_score: float

class SentenceEvidence(BaseModel):
    signal: str
    evidence_text: str
    explanation: str
    interpretation: str

class SentenceAnalysis(BaseModel):
    id: str
    sentence: str
    start_idx: int
    end_idx: int
    probability: float
    is_flagged: bool
    metrics: SentenceMetrics
    evidence: Optional[SentenceEvidence] = None

class OverallStats(BaseModel):
    total_sentences: int
    flagged_sentences: int
    average_perplexity: float
    perplexity_variance: float
    sentence_length_variance: float

class AnalysisResult(BaseModel):
    text: str
    overall_stats: OverallStats
    sentences: List[SentenceAnalysis]
    is_fixture: bool = False
    is_neural: bool = True

class ErrorResponse(BaseModel):
    error: str
    detail: str
