import os
import json
import sys
import numpy as np
from typing import List, Dict, Any

# Adjust paths to load local packages
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '../backend')))

from app.core.detector import EssayDetector
from app.core.segmentation import segment_text

DATASET_DIR = "data_processing/dataset"
TRAIN_FILE = os.path.join(DATASET_DIR, "train.json")
VAL_FILE = os.path.join(DATASET_DIR, "val.json")
TEST_FILE = os.path.join(DATASET_DIR, "test.json")

def load_data(filepath: str) -> List[Dict[str, Any]]:
    if not os.path.exists(filepath):
        print(f"File not found: {filepath}")
        return []
    with open(filepath, 'r') as f:
        return json.load(f)

def evaluate_detector_on_split(split_name: str, essays: List[Dict[str, Any]]):
    """
    Evaluates our custom heuristic EssayDetector on the given dataset split.
    """
    if not essays:
        print(f"No data to evaluate for {split_name}")
        return
        
    detector = EssayDetector()
    
    y_true_sents = []
    y_pred_sents = []
    
    for essay in essays:
        label = essay["label"] # 0 for human, 1 for machine
        text = essay["text"]
        
        # Analyze essay sentence-by-sentence
        result = detector.analyze_essay(text)
        
        # Each sentence in the essay shares the overall essay label for ground truth
        for sent in result.sentences:
            y_true_sents.append(label)
            y_pred_sents.append(1 if sent.is_flagged else 0)
            
    # Calculate metrics
    y_true = np.array(y_true_sents)
    y_pred = np.array(y_pred_sents)
    
    tp = np.sum((y_true == 1) & (y_pred == 1))
    fp = np.sum((y_true == 0) & (y_pred == 1))
    fn = np.sum((y_true == 1) & (y_pred == 0))
    tn = np.sum((y_true == 0) & (y_pred == 0))
    
    accuracy = (tp + tn) / len(y_true) if len(y_true) > 0 else 0
    precision = tp / (tp + fp) if (tp + fp) > 0 else 0
    recall = tp / (tp + fn) if (tp + fn) > 0 else 0
    f1 = 2 * precision * recall / (precision + recall) if (precision + recall) > 0 else 0
    
    print(f"\n==================================================")
    print(f"EVALUATION REPORT: {split_name.upper()} SPLIT")
    print(f"==================================================")
    print(f"Total Sentences Evaluated: {len(y_true)}")
    print(f"True Positives (AI caught): {tp}")
    print(f"False Positives (Human flagged): {fp}")
    print(f"False Negatives (AI missed): {fn}")
    print(f"True Negatives (Human passed): {tn}")
    print(f"--------------------------------------------------")
    print(f"Accuracy:  {accuracy*100:.2f}%")
    print(f"Precision: {precision*100:.2f}%")
    print(f"Recall:    {recall*100:.2f}%")
    print(f"F1-Score:  {f1*100:.2f}%")
    print(f"==================================================")

if __name__ == "__main__":
    train_essays = load_data(TRAIN_FILE)
    val_essays = load_data(VAL_FILE)
    test_essays = load_data(TEST_FILE)
    
    evaluate_detector_on_split("Train", train_essays)
    evaluate_detector_on_split("Validation", val_essays)
    evaluate_detector_on_split("Test", test_essays)
