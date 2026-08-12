import os
import json
import sys
import numpy as np
from typing import List, Dict, Any

# Adjust paths to load local packages
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '../backend')))

from app.core.detector import EssayDetector

DATASET_DIR = "data_processing/dataset"
TEST_FILE = os.path.join(DATASET_DIR, "test.json")

def load_data(filepath: str) -> List[Dict[str, Any]]:
    if not os.path.exists(filepath):
        print(f"File not found: {filepath}")
        return []
    with open(filepath, 'r') as f:
        return json.load(f)

def run_reproducible_evaluation():
    test_essays = load_data(TEST_FILE)
    if not test_essays:
        print("Test set is empty. Please run build_dataset.py first.")
        return
        
    detector = EssayDetector()
    
    # 1. Collect Sentence-Level Ground Truth and Probabilities
    y_true_sents = []
    y_probs_sents = []
    
    # 2. Collect Essay-Level Ground Truth and Probabilities (derived as average of sentence probabilities)
    y_true_essays = []
    y_probs_essays = []
    
    # Topic breakdowns
    topic_data: Dict[str, Dict[str, List[float]]] = {}
    
    for essay in test_essays:
        label = essay["label"]
        text = essay["text"]
        topic = essay["topic"]
        
        result = detector.analyze_essay(text)
        
        # Sentence level collection
        sent_probs = []
        for sent in result.sentences:
            y_true_sents.append(label)
            y_probs_sents.append(sent.probability)
            sent_probs.append(sent.probability)
            
        # Essay level metrics
        avg_prob = np.mean(sent_probs) if sent_probs else 0.0
        y_true_essays.append(label)
        y_probs_essays.append(avg_prob)
        
        if topic not in topic_data:
            topic_data[topic] = {"true": [], "probs": []}
        topic_data[topic]["true"].append(label)
        topic_data[topic]["probs"].append(avg_prob)
        
    # --- Calculate Sentence-Level Performance at standard threshold (0.65) ---
    threshold = 0.65
    y_true_s = np.array(y_true_sents)
    y_probs_s = np.array(y_probs_sents)
    y_pred_s = (y_probs_s >= threshold).astype(int)
    
    tp_s = np.sum((y_true_s == 1) & (y_pred_s == 1))
    fp_s = np.sum((y_true_s == 0) & (y_pred_s == 1))
    fn_s = np.sum((y_true_s == 1) & (y_pred_s == 0))
    tn_s = np.sum((y_true_s == 0) & (y_pred_s == 0))
    
    acc_s = (tp_s + tn_s) / len(y_true_s) if len(y_true_s) > 0 else 0
    prec_s = tp_s / (tp_s + fp_s) if (tp_s + fp_s) > 0 else 0
    rec_s = tp_s / (tp_s + fn_s) if (tp_s + fn_s) > 0 else 0
    f1_s = 2 * prec_s * rec_s / (prec_s + rec_s) if (prec_s + rec_s) > 0 else 0
    
    fpr_s = fp_s / (tn_s + fp_s) if (tn_s + fp_s) > 0 else 0
    fnr_s = fn_s / (tp_s + fn_s) if (tp_s + fn_s) > 0 else 0
    
    # Simple Area Under ROC approximation
    # Sort by probability
    sorted_indices = np.argsort(y_probs_s)
    y_true_sorted = y_true_s[sorted_indices]
    num_neg = np.sum(y_true_s == 0)
    num_pos = np.sum(y_true_s == 1)
    
    auc_s = 0.5
    if num_neg > 0 and num_pos > 0:
        ranks = np.arange(1, len(y_true_s) + 1)
        rank_sum_pos = np.sum(ranks[y_true_sorted == 1])
        auc_s = (rank_sum_pos - (num_pos * (num_pos + 1)) / 2) / (num_pos * num_neg)
        
    print("==================================================")
    print("DETECTOR PERFORMANCE AUDIT LOG: HELD-OUT TEST SET")
    print("==================================================")
    print(f"SENTENCE-LEVEL METRICS (Threshold: {threshold}):")
    print(f" - Total Samples: {len(y_true_s)}")
    print(f" - Accuracy:      {acc_s*100:.2f}%")
    print(f" - Precision:     {prec_s*100:.2f}%")
    print(f" - Recall:        {rec_s*100:.2f}%")
    print(f" - F1 Score:      {f1_s*100:.2f}%")
    print(f" - ROC-AUC Score: {auc_s*100:.2f}%")
    print(f" - False Positive Rate (FPR): {fpr_s*100:.2f}%")
    print(f" - False Negative Rate (FNR): {fnr_s*100:.2f}%")
    print("\nConfusion Matrix:")
    print(f"                  Predicted Human   Predicted AI")
    print(f"Actual Human (0)        {tn_s} (TN)            {fp_s} (FP)")
    print(f"Actual AI (1)           {fn_s} (FN)            {tp_s} (TP)")
    
    # --- Threshold Sensitivity Check ---
    print("\n--------------------------------------------------")
    print("THRESHOLD SENSITIVITY TESTING (Sentence-Level):")
    print("--------------------------------------------------")
    print("Thresh | Acc    | Prec   | Recall | FPR    | FNR")
    for th in [0.30, 0.50, 0.65, 0.80]:
        y_p = (y_probs_s >= th).astype(int)
        tp = np.sum((y_true_s == 1) & (y_p == 1))
        fp = np.sum((y_true_s == 0) & (y_p == 1))
        fn = np.sum((y_true_s == 1) & (y_p == 0))
        tn = np.sum((y_true_s == 0) & (y_p == 0))
        
        acc = (tp + tn) / len(y_true_s)
        prec = tp / (tp + fp) if (tp + fp) > 0 else 0
        rec = tp / (tp + fn) if (tp + fn) > 0 else 0
        fpr = fp / (tn + fp) if (tn + fp) > 0 else 0
        fnr = fn / (tp + fn) if (tp + fn) > 0 else 0
        print(f" {th:.2f}  | {acc*100:5.1f}% | {prec*100:5.1f}% | {rec*100:5.1f}% | {fpr*100:5.1f}% | {fnr*100:5.1f}%")

    # --- Essay-Level Metrics ---
    y_true_e = np.array(y_true_essays)
    y_probs_e = np.array(y_probs_essays)
    y_pred_e = (y_probs_e >= 0.50).astype(int)
    
    tp_e = np.sum((y_true_e == 1) & (y_pred_e == 1))
    fp_e = np.sum((y_true_e == 0) & (y_pred_e == 1))
    fn_e = np.sum((y_true_e == 1) & (y_pred_e == 0))
    tn_e = np.sum((y_true_e == 0) & (y_pred_e == 0))
    
    acc_e = (tp_e + tn_e) / len(y_true_e)
    
    print("\n--------------------------------------------------")
    print("ESSAY-LEVEL METRICS (Thresh: 0.50 average):")
    print("--------------------------------------------------")
    print(f" - Total Essays:  {len(y_true_e)}")
    print(f" - Accuracy:      {acc_e*100:.2f}%")
    print(f" - True Positives: {tp_e} | False Positives: {fp_e}")
    print(f" - True Negatives: {tn_e} | False Negatives: {fn_e}")
    print("==================================================")

if __name__ == "__main__":
    run_reproducible_evaluation()
