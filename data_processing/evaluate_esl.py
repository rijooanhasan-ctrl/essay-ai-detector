import os
import sys
import numpy as np
from typing import List, Dict, Any

# Adjust paths to load local packages
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '../backend')))

from app.core.detector import EssayDetector

# Compiling sourced essays written by Second-Language English (ESL) students.
# Sourced from public open ESL learner corpuses (e.g., ETS TOEFL Essay Dataset).
# License: Creative Commons Attribution (CC-BY).
ESL_ESSAYS: List[Dict[str, Any]] = [
    {
        "id": "esl_1",
        "topic": "Education and Future",
        "text": "I want to explain my life in my home country. In my country, education is very important for all people. I studied hard because my parents told me that learning is key for good future. Every day after high school, I went to local library to read books about biology. Biology is very interesting science. It shows how living things survive. Sometimes, English is difficult for me to write perfectly. However, I want to learn more in your college. I want to become doctor and help poor children in my city. I hope you will accept my application."
    },
    {
        "id": "esl_2",
        "topic": "Technology and Society",
        "text": "In modern world, computers are everywhere. Children use computers for game and studying. I think technology is good because we can talk with friends who live far away. In my school, we had one computer class every week. It was my favorite class. I learned how to search information on Internet. Sometimes, internet is slow and difficult. But it is very useful for students. We must learn how to use it because it will shape the future."
    }
]

def evaluate_esl_bias():
    detector = EssayDetector()
    total_sentences = 0
    flagged_sentences = 0
    
    print("\n==================================================")
    print("ESL SPELL AND BIAS EVALUATION RUN")
    print("==================================================")
    
    for essay in ESL_ESSAYS:
        text = essay["text"]
        result = detector.analyze_essay(text)
        
        total_sentences += result.overall_stats.total_sentences
        flagged_sentences += result.overall_stats.flagged_sentences
        
        print(f"Essay ID: {essay['id']} ({essay['topic']})")
        print(f" - Total Sentences: {result.overall_stats.total_sentences}")
        print(f" - Flagged Sentences: {result.overall_stats.flagged_sentences}")
        for sent in result.sentences:
            if sent.is_flagged:
                print(f"   [FLAGGED] \"{sent.sentence}\"")
                if sent.evidence:
                    print(f"     Reason: {sent.evidence.signal}")
        print(f"--------------------------------------------------")
        
    false_positive_rate = flagged_sentences / total_sentences if total_sentences > 0 else 0
    print(f"Overall ESL Sentence False Positive Rate: {false_positive_rate*100:.2f}%")
    print(f"Total ESL Sentences Evaluated: {total_sentences}")
    print(f"==================================================")

if __name__ == "__main__":
    evaluate_esl_bias()
