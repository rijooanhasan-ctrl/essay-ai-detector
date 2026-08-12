import numpy as np
from typing import List, Dict, Any
from app.core.config import settings
from app.core.segmentation import segment_text
from app.instrument.gpt2_logprobs import GPT2ProbabilityInstrument
from app.core.features import FeatureExtractor
from app.api.schemas import AnalysisResult, OverallStats, SentenceAnalysis, SentenceMetrics, SentenceEvidence

class EssayDetector:
    """
    Main detection coordinator. Matches the complete pipeline flow:
    Essay -> Segmentation -> Feature Extraction -> Classification -> Evidence Generation
    """
    def __init__(self):
        # Initialize instrument and feature extractor
        self.instrument = GPT2ProbabilityInstrument(model_name=settings.LOCAL_MODEL_NAME)
        self.extractor = FeatureExtractor(self.instrument)

    def analyze_essay(self, text: str) -> AnalysisResult:
        # 1. Segment essay into sentences
        raw_sentences = segment_text(text)
        total_sents = len(raw_sentences)
        
        if total_sents == 0:
            return AnalysisResult(
                text=text,
                overall_stats=OverallStats(
                    total_sentences=0,
                    flagged_sentences=0,
                    average_perplexity=0.0,
                    perplexity_variance=0.0,
                    sentence_length_variance=0.0
                ),
                sentences=[],
                is_fixture=False,
                is_neural=self.instrument.is_neural
            )
            
        # 2. Extract basic statistics for rhythm average
        sentence_lengths = []
        for s_data in raw_sentences:
            words = s_data["sentence"].split()
            sentence_lengths.append(len(words))
            
        mean_sentence_length = np.mean(sentence_lengths)
        
        # 3. Core feature extraction and classification loop
        sentence_analyses = []
        flagged_count = 0
        perplexities = []
        
        for s_data in raw_sentences:
            sent_str = s_data["sentence"]
            
            # Extract features and evidence
            features, raw_evidence = self.extractor.extract_sentence_features(
                sent_str, 
                essay_avg_len=mean_sentence_length
            )
            
            # Compute classification score (probability of AI signature match)
            prob = self.extractor.score_sentence(features)
            
            is_flagged = prob >= settings.AI_THRESHOLD
            if is_flagged:
                flagged_count += 1
                
            perplexities.append(features["perplexity"])
            
            # Map metrics to API schema
            metrics = SentenceMetrics(
                perplexity=features["perplexity"],
                perplexity_explanation=f"Entropy score indicating "
                                       f"{'low' if features['perplexity'] < 60 else 'high'} surprise word transitions.",
                sentence_length=features["sentence_length"],
                rhythm_deviation=round(features["rhythm_dev"], 2),
                vocabulary_score=round(features["ttr"], 2)
            )
            
            # Map evidence to API schema if available and flagged
            evidence = None
            if is_flagged and raw_evidence:
                evidence = SentenceEvidence(
                    signal=raw_evidence["signal"],
                    evidence_text=raw_evidence["evidence_text"],
                    explanation=raw_evidence["explanation"],
                    interpretation=raw_evidence["interpretation"]
                )
            
            # Build SentenceAnalysis structure
            sentence_analyses.append(
                SentenceAnalysis(
                    id=s_data["id"],
                    sentence=sent_str,
                    start_idx=s_data["start_idx"],
                    end_idx=s_data["end_idx"],
                    probability=prob,
                    is_flagged=is_flagged,
                    metrics=metrics,
                    evidence=evidence
                )
            )
            
        # 4. Calculate overall statistics
        avg_ppl = float(np.mean(perplexities))
        ppl_var = float(np.var(perplexities)) if len(perplexities) > 1 else 0.0
        len_var = float(np.var(sentence_lengths)) if len(sentence_lengths) > 1 else 0.0
        
        overall = OverallStats(
            total_sentences=total_sents,
            flagged_sentences=flagged_count,
            average_perplexity=round(avg_ppl, 2),
            perplexity_variance=round(ppl_var, 2),
            sentence_length_variance=round(len_var, 2)
        )
        
        return AnalysisResult(
            text=text,
            overall_stats=overall,
            sentences=sentence_analyses,
            is_fixture=False,
            is_neural=self.instrument.is_neural
        )
