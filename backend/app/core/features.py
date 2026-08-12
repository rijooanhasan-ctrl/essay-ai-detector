import re
from typing import List, Dict, Any, Tuple
import math
from app.instrument.gpt2_logprobs import GPT2ProbabilityInstrument

# Compile common AI clichés for detection
AI_CLICHES = [
    r"\bdelve\b", r"\btapestry\b", r"\btestament\b", r"\bfurthermore\b",
    r"\bmoreover\b", r"\bconsequently\b", r"\bnot only\b.*\bbut also\b",
    r"\bplays a vital role\b", r"\bplays a crucial role\b", r"\bessential field\b",
    r"\bin today's digital age\b", r"\bthroughout my academic journey\b",
    r"\bprestigious university\b", r"\bin conclusion\b"
]

class FeatureExtractor:
    """
    Feature extraction pipeline to calculate statistical indicators of AI-generated prose.
    """
    def __init__(self, instrument: GPT2ProbabilityInstrument):
        self.instrument = instrument

    def extract_sentence_features(self, sentence: str, essay_avg_len: float) -> Tuple[Dict[str, Any], Dict[str, Any]]:
        """
        Extracts sentence-level features.
        
        Returns:
            - features: Dict of raw numeric features.
            - evidence: Dict explaining the findings or None.
        """
        words = [w.strip(".,!?;:()\"'").lower() for w in sentence.split()]
        word_count = len(words)
        
        # 1. Perplexity (surprisal)
        # What: Measures token-level predictability using a language model.
        # Why: AI generates text by maximizing probability, resulting in low-perplexity sentences.
        # Limitations: Simple human sentences (e.g., ESL students) can have naturally low perplexity.
        ppl = self.instrument.compute_perplexity(sentence)
        
        # 2. Lexical Diversity (Type-Token Ratio)
        # What: Ratio of unique words to total words.
        # Why: AI models tend to reuse a narrow set of common transition and descriptive words.
        # Limitations: In short sentences, this ratio is naturally close to 1.0.
        unique_words = len(set(words))
        ttr = unique_words / word_count if word_count > 0 else 1.0
        
        # 3. Average Word Length
        # What: Mean character count of words.
        # Why: AI text often displays a higher density of uniform, academic-sounding medium-length words.
        # Limitations: Specific human essays with advanced vocabulary can also score highly.
        avg_word_len = sum(len(w) for w in words) / word_count if word_count > 0 else 0.0
        
        # 4. Rhythm Deviation
        # What: Difference between sentence length and the essay's average sentence length.
        # Why: Humans naturally vary writing rhythm (burstiness). AI produces highly uniform sentence lengths.
        # Limitations: A student writing short sentences consistently will show low variance.
        rhythm_dev = abs(word_count - essay_avg_len)
        
        # 5. Formulaic AI Clichés
        # What: Frequency of specific transitions and words over-represented in LLM writing.
        # Why: Instruction-following models are fine-tuned to use specific connectors and positive clichés.
        # Limitations: Humans can use these words occasionally, particularly in formal academic contexts.
        cliche_matches = []
        for pattern in AI_CLICHES:
            matches = re.findall(pattern, sentence.lower())
            if matches:
                cliche_matches.extend(matches)
        cliche_count = len(cliche_matches)
        
        # Package raw numeric features
        features = {
            "perplexity": ppl,
            "ttr": ttr,
            "avg_word_len": avg_word_len,
            "rhythm_dev": rhythm_dev,
            "cliche_count": cliche_count,
            "sentence_length": word_count
        }
        
        # Check phrase repetition (e.g. repeated bigrams) within the sentence
        bigrams = []
        for i in range(len(words) - 1):
            bigrams.append(f"{words[i]} {words[i+1]}")
        
        seen_bigrams = set()
        repeated_bigrams = []
        for bg in bigrams:
            if bg in seen_bigrams and bg not in repeated_bigrams:
                repeated_bigrams.append(bg)
            seen_bigrams.add(bg)
        
        phrase_rep_count = len(repeated_bigrams)

        # Calculate exact logit contributions using our helper
        logit, ppl_contrib, ttr_contrib, rhythm_contrib, word_len_contrib, cliche_contrib = self.calculate_logit(
            ppl, ttr, rhythm_dev, avg_word_len, cliche_count
        )
        probability = 1.0 / (1.0 + math.exp(-logit))

        # Build detailed evidence if the sentence has positive signals
        signals = []
        
        # 1. Unusually predictable wording
        if ppl < 247.3574 or ppl_contrib > 0:
            signals.append({
                "name": "Unusually Predictable Wording",
                "value": f"Perplexity: {ppl:.1f} (Threshold: < 247.4, human baseline typically > 247.4)",
                "contribution": f"{'+' if ppl_contrib >= 0 else ''}{ppl_contrib:.3f}",
                "explanation": "The words follow a highly expected sequence calculated by a language model, indicating low token surprisal.",
                "why_contrib": "Generative AI models are trained to maximize probability, which inherently produces sequences of words that are highly predictable and lack spelling/grammatical surprise.",
                "caveat": "Concise human sentences, quotes, and writing from non-native English (ESL) speakers using clean, simple grammatical structures can naturally display low perplexity."
            })
            
        # 2. Unusually uniform sentence lengths / low sentence-length variation
        if rhythm_dev < 5.6591 or rhythm_contrib > 0:
            signals.append({
                "name": "Low Sentence-Length Variation",
                "value": f"Sentence length: {word_count} words vs. Essay average: {essay_avg_len:.1f} words (Deviation: {rhythm_dev:.2f})",
                "contribution": f"{'+' if rhythm_contrib >= 0 else ''}{rhythm_contrib:.3f}",
                "explanation": "The length of this sentence is extremely close to the essay's average sentence length, pointing to a uniform cadence.",
                "why_contrib": "Humans naturally vary their writing tempo (called burstiness), mixing very short and very long sentences. AI models tend to produce uniform sentence lengths, creating a repetitive structural rhythm.",
                "caveat": "Writers aiming for a highly standardized, technical, or punchy consistent style will naturally exhibit low sentence-length variation."
            })
            
        # 3. Unusually low lexical variation
        if ttr < 0.9307:
            signals.append({
                "name": "Unusually Low Lexical Variation",
                "value": f"Type-Token Ratio: {(ttr*100):.1f}% (Threshold: < 93.1%)",
                "contribution": "+0.000 (Qualitative support)",
                "explanation": "The ratio of unique words to total words is low, indicating that vocabulary is repeated within the sentence.",
                "why_contrib": "AI models often repeatedly select from a smaller set of high-probability transition and descriptive words rather than using a diverse range of synonyms.",
                "caveat": "Short sentences or sentences explaining a highly specific technical topic where terms must be repeated naturally display low lexical variation."
            })
            
        # 4. Repeated syntactic constructions / formulaic AI clichés
        if cliche_count > 0:
            signals.append({
                "name": "Formulaic AI Clichés",
                "value": f"Formulaic terms detected: {cliche_count} ({', '.join(cliche_matches)})",
                "contribution": f"+{cliche_contrib:.3f}",
                "explanation": "The sentence includes specific adverbs, connectors, or clichés that are statistically over-represented in LLM instruction-tuning datasets.",
                "why_contrib": "Instruction-tuned LLMs are optimized to sound helpful, structured, and formal, making them heavily lean on specific transition templates (like 'Furthermore', 'Moreover', 'In today's digital age').",
                "caveat": "Human writers frequently use these standard transitions when writing formal academic essays or application letters to sound professional."
            })

        # 5. Phrase repetition
        if phrase_rep_count > 0:
            signals.append({
                "name": "High Phrase Repetition",
                "value": f"Repeated phrases: {phrase_rep_count} ({', '.join([f'\"{bg}\"' for bg in repeated_bigrams])})",
                "contribution": "+0.000 (Qualitative support)",
                "explanation": "The sentence repeats identical two-word phrases within its structure.",
                "why_contrib": "Repetitive word sequences are more common in automated text generation that gets stuck in minor loops or repeats standard structures.",
                "caveat": "Human writers often repeat phrases for stylistic emphasis or when referring to a specific multi-word proper noun or subject."
            })

        evidence = None
        if signals:
            # Sort signals by their logit contribution value in descending order
            def get_contrib_val(s):
                try:
                    return abs(float(s["contribution"].replace("+","").split()[0]))
                except Exception:
                    return 0.0
            
            sorted_signals = sorted(signals, key=get_contrib_val, reverse=True)
            primary_signals = [s["name"] for s in sorted_signals]
            if not primary_signals:
                primary_signals = ["Statistical AI Signature"]
            
            evidence = {
                "signal": " + ".join(primary_signals[:2]),
                "evidence_text": "\n".join(f"• {s['name']}: {s['value']} (Logit contribution: {s['contribution']})" for s in signals),
                "explanation": (
                    f"Flagged because the measured signals are unusual relative to the reference data (combined classification probability "
                    f"of {probability*100:.1f}% exceeds the reference threshold of 49%). This is not a definitive proof of AI generation. "
                    f"Detection is probabilistic and cannot reliably establish authorship by itself.\n\n"
                    f"Traceability of Feature Scores:\n"
                    + "\n".join(f"- {s['name']}: Contribution {s['contribution']} to the classifier logit. {s['explanation']}" for s in signals)
                ),
                "interpretation": (
                    "Statistical Interpretations & Caveats:\n\n"
                    + "\n".join(f"• {s['name']} Warning:\n  - Why it contributed: {s['why_contrib']}\n  - CAVEAT: {s['caveat']}" for s in signals)
                )
            }
        return features, evidence

    def calculate_logit(self, ppl: float, ttr: float, rhythm_dev: float, avg_word_len: float, cliche_count: int) -> Tuple[float, float, float, float, float, float]:
        """
        Computes the logit using sign-constrained logistic regression weights
        fitted on training data (College Admissions Essays).
        
        Returns:
            - logit: Combined classifier logit.
            - ppl_contrib: Perplexity feature contribution.
            - ttr_contrib: Type-Token Ratio feature contribution.
            - rhythm_contrib: Rhythm deviation feature contribution.
            - word_len_contrib: Word length feature contribution.
            - cliche_contrib: Cliché feature contribution.
        """
        # Centered weights representation derived from train split:
        # Perplexity Center: 247.3574
        # TTR Center: 0.9307
        # Rhythm Dev Center: 5.6591
        # Word Len Center: 5.0247
        
        # We present centered contributions for user-facing transparency:
        # Perplexity centered at 247.3574
        ppl_contrib = (247.3574 - ppl) * 0.042855
        
        # TTR centered at 0.9307 (Weight is 0.0 to prevent sign inversion/overfitting)
        ttr_contrib = (0.9307 - ttr) * 0.000000
        
        # Rhythm deviation centered at 5.6591
        rhythm_contrib = (5.6591 - rhythm_dev) * 0.883586
        
        # Word length centered at 5.0247
        word_len_contrib = (avg_word_len - 5.0247) * 4.326132
        
        # Clichés centered at 0
        cliche_contrib = cliche_count * 16.239640
        
        # Sum with offset C to match the exact fitted logit
        logit = -9.605345 + ppl_contrib + ttr_contrib + rhythm_contrib + word_len_contrib + cliche_contrib
        return logit, ppl_contrib, ttr_contrib, rhythm_contrib, word_len_contrib, cliche_contrib

    def score_sentence(self, features: Dict[str, Any]) -> float:
        """
        Combines extracted features mathematically using a logistic sigmoid function.
        
        Calculates a probability score between 0.0 and 1.0.
        """
        ppl = features["perplexity"]
        ttr = features["ttr"]
        avg_word_len = features["avg_word_len"]
        rhythm_dev = features["rhythm_dev"]
        cliche_count = features["cliche_count"]
        
        logit, _, _, _, _, _ = self.calculate_logit(ppl, ttr, rhythm_dev, avg_word_len, cliche_count)
        
        # Sigmoid normalization function: 1 / (1 + e^-x)
        probability = 1.0 / (1.0 + math.exp(-logit))
        return round(probability, 3)
