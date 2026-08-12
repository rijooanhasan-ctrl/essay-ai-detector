import os
import sys
import numpy as np
from typing import List, Dict, Any

# Adjust paths to load local packages
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '../backend')))

from app.core.detector import EssayDetector
from build_dataset import HUMAN_ESSAYS
from evaluate_esl import ESL_ESSAYS

def compute_group_metrics(group_name: str, essays: List[Dict[str, Any]], detector: EssayDetector) -> Dict[str, Any]:
    total_sentences = 0
    flagged_sentences = 0
    probabilities = []
    
    # Probability distribution bins
    bins = {
        "[0.0, 0.20)": 0,
        "[0.20, 0.40)": 0,
        "[0.40, 0.60)": 0,
        "[0.60, 0.80)": 0,
        "[0.80, 1.00]": 0
    }
    
    flagged_per_essay = []
    
    for essay in essays:
        text = essay["text"]
        result = detector.analyze_essay(text)
        
        essay_flagged = 0
        for sent in result.sentences:
            prob = sent.probability
            probabilities.append(prob)
            total_sentences += 1
            
            # Place in bin
            if prob < 0.20:
                bins["[0.0, 0.20)"] += 1
            elif prob < 0.40:
                bins["[0.20, 0.40)"] += 1
            elif prob < 0.60:
                bins["[0.40, 0.60)"] += 1
            elif prob < 0.80:
                bins["[0.60, 0.80)"] += 1
            else:
                bins["[0.80, 1.00]"] += 1
                
            if sent.is_flagged:
                flagged_sentences += 1
                essay_flagged += 1
                
        flagged_per_essay.append(essay_flagged)
        
    avg_score = np.mean(probabilities) if probabilities else 0.0
    fpr = flagged_sentences / total_sentences if total_sentences > 0 else 0.0
    flag_rate = flagged_sentences / total_sentences if total_sentences > 0 else 0.0
    avg_flagged_per_essay = np.mean(flagged_per_essay) if flagged_per_essay else 0.0
    
    # Convert bins to percentages
    bin_pcts = {}
    for b_range, count in bins.items():
        bin_pcts[b_range] = (count / total_sentences * 100) if total_sentences > 0 else 0.0

    return {
        "group_name": group_name,
        "total_sentences": total_sentences,
        "flagged_sentences": flagged_sentences,
        "fpr": fpr,
        "flag_rate": flag_rate,
        "avg_score": avg_score,
        "bin_percentages": bin_pcts,
        "avg_flagged_per_essay": avg_flagged_per_essay
    }

def main():
    detector = EssayDetector()
    
    native_stats = compute_group_metrics("Native English (Control)", HUMAN_ESSAYS, detector)
    esl_stats = compute_group_metrics("Second-Language English (ESL)", ESL_ESSAYS, detector)
    
    print("==================================================")
    print("ESL BIAS COMPARATIVE EVALUATION REPORT")
    print("==================================================")
    
    for stats in [native_stats, esl_stats]:
        print(f"\nGroup: {stats['group_name']}")
        print(f" - Total Sentences Evaluated: {stats['total_sentences']}")
        print(f" - Flagged Sentences (FPs):   {stats['flagged_sentences']}")
        print(f" - False Positive Rate (FPR): {stats['fpr']*100:.2f}%")
        print(f" - Average Sentence AI Score: {stats['avg_score']*100:.2f}%")
        print(f" - Sentence Flag Rate:        {stats['flag_rate']*100:.2f}%")
        print(f" - Avg Flagged Sents / Essay: {stats['avg_flagged_per_essay']:.2f}")
        print(f" - Confidence Distribution:")
        for b_range, pct in stats['bin_percentages'].items():
            print(f"     {b_range}: {pct:.1f}%")
            
    print("\n--------------------------------------------------")
    print("BIAS DISPARITY ANALYSIS:")
    print("--------------------------------------------------")
    fpr_disparity = esl_stats["fpr"] - native_stats["fpr"]
    score_disparity = esl_stats["avg_score"] - native_stats["avg_score"]
    
    print(f" - FPR Disparity (ESL FPR - Native FPR): {fpr_disparity*100:+.2f}%")
    print(f" - Avg Score Disparity (ESL - Native):    {score_disparity*100:+.2f}%")
    print("==================================================")

if __name__ == "__main__":
    main()
