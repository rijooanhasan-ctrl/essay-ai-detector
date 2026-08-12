"""
find_confident_errors.py

Scans the held-out test set, collects every sentence where the detector
is confidently wrong (high confidence on the wrong class), and prints
them sorted by degree of error. Used to find the three examples required
for the instructor's honest-accuracy report.
"""
import os
import json
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '../backend')))

from app.core.detector import EssayDetector
from app.core.features import FeatureExtractor
from app.instrument.gpt2_logprobs import GPT2ProbabilityInstrument
from app.core.config import settings

DATASET_DIR = "data_processing/dataset"
TEST_FILE   = os.path.join(DATASET_DIR, "test.json")

def main():
    with open(TEST_FILE) as f:
        test_essays = json.load(f)

    detector   = EssayDetector()
    instrument = detector.instrument
    extractor  = detector.extractor

    errors = []   # (confidence_error, record)

    for essay in test_essays:
        label = essay["label"]      # 0=human, 1=machine
        topic = essay["topic"]
        source_key = essay.get("source", essay.get("generator", "?"))
        result = detector.analyze_essay(essay["text"])

        mean_len = sum(len(s.sentence.split()) for s in result.sentences) / max(len(result.sentences), 1)

        for sent in result.sentences:
            prob = sent.probability          # probability of being AI
            predicted = 1 if sent.is_flagged else 0

            if predicted == label:
                continue                     # correct — skip

            # Confidence of the wrong prediction
            wrong_conf = prob if predicted == 1 else (1.0 - prob)

            # Re-extract raw features for display
            features, _ = extractor.extract_sentence_features(sent.sentence, mean_len)

            record = {
                "essay_id":    essay["id"],
                "topic":       topic,
                "source":      source_key,
                "true_label":  "HUMAN" if label == 0 else "AI",
                "predicted":   "AI" if predicted == 1 else "HUMAN",
                "probability": round(prob, 3),
                "wrong_conf":  round(wrong_conf, 3),
                "sentence":    sent.sentence,
                "features": {
                    "perplexity":    features["perplexity"],
                    "ttr":           round(features["ttr"], 3),
                    "avg_word_len":  round(features["avg_word_len"], 2),
                    "rhythm_dev":    round(features["rhythm_dev"], 2),
                    "cliche_count":  features["cliche_count"],
                    "sentence_len":  features["sentence_length"],
                },
                "evidence": {
                    "signal":       sent.evidence.signal if sent.evidence else "None",
                    "evidence_txt": sent.evidence.evidence_text if sent.evidence else "None",
                } if sent.is_flagged else {"signal": "None (not flagged)", "evidence_txt": ""}
            }
            errors.append((wrong_conf, record))

    errors.sort(key=lambda x: x[0], reverse=True)

    print("=" * 60)
    print("MOST CONFIDENTLY WRONG SENTENCES (TEST SET)")
    print("=" * 60)
    for rank, (conf, r) in enumerate(errors[:10], 1):
        print(f"\nRank #{rank}  Wrong Confidence: {conf:.1%}")
        print(f"  Essay:      {r['essay_id']}  [{r['topic']}]")
        print(f"  Source:     {r['source']}")
        print(f"  True Label: {r['true_label']}   Predicted: {r['predicted']}")
        print(f"  AI Score:   {r['probability']:.3f}")
        print(f"  Sentence:   {r['sentence'][:90]}")
        print(f"  Features:")
        f = r["features"]
        print(f"    perplexity={f['perplexity']}  ttr={f['ttr']}  "
              f"avg_word_len={f['avg_word_len']}  rhythm_dev={f['rhythm_dev']}  "
              f"cliche_count={f['cliche_count']}  sentence_len={f['sentence_len']}")
        print(f"  Signal:     {r['evidence']['signal']}")
    print("\n")

if __name__ == "__main__":
    main()
