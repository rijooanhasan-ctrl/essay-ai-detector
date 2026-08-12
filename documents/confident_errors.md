# Three Essays the Detector Gets Confidently Wrong

**Purpose**: This document fulfils the instructor requirement to report three cases where
the detector is confidently wrong, explain why, and discuss what the failures reveal
about the system's limitations.

All examples are drawn from the **held-out test set only**.  
The detector was not modified after examining these failures.

---

## Example 1 — False Negative (100% Confidence)

**Essay ID**: `m_2`  
**Topic**: Art & Expression  
**Source / Generator**: Claude 3 Sonnet — Formal Summary Prompt  
**Ground-Truth Label**: AI-generated  
**Detector Prediction**: HUMAN  
**AI Probability Score**: `0.000` (0% — the detector is maximally wrong)  
**Wrong-Direction Confidence**: **100.0%**

### The Sentence

> *"These experiences significantly enhanced my understanding of artistic techniques."*

### Feature Values

| Feature | Value | Normal AI Range | Why this looks human |
|---|---|---|---|
| Perplexity | **345.91** | < 60 for flagged | Far above flagging threshold |
| Type-Token Ratio | **1.000** | < 0.75 for flagged | All 9 words are unique |
| Avg. Word Length | 8.0 chars | > 5.5 for suspicion | Counts as longer vocab |
| Rhythm Deviation | 3.56 | 0–2 for robotic | Moderate — looks variable |
| Cliché Count | **0** | > 0 for flag | No transition words at all |

### Why the Detector Got This Wrong

The distilgpt2 model found this sentence **statistically surprising** (perplexity = 345.91), because it contains a specific noun phrase ("artistic techniques") and an adverb ("significantly") whose combination is not common in plain internet text. Our sigmoid scorer treats high perplexity as strong evidence of human writing — so it assigned near-zero AI probability.

The real issue: Claude 3 Sonnet was prompted with a **formal summary style**, producing sentences that avoid clichés and use domain-specific vocabulary. This is precisely the kind of polished AI output our cliché-based signals cannot catch. High-quality LLMs can write sentences whose token distributions are locally surprising even though the overall essay structure is formulaic.

### What This Reveals

> **Detector Limitation 1**: The detector cannot distinguish between a human who uses specific vocabulary and an LLM that has been specifically prompted to use domain language. Perplexity alone is insufficient when the model generates semantically rich sentences. The detector needs contextual signals (e.g., consistency of specificity across the whole essay, or paragraph-level coherence) that it does not currently compute.

---

## Example 2 — False Negative (97.5% Confidence)

**Essay ID**: `m_2`  
**Topic**: Art & Expression  
**Source / Generator**: Claude 3 Sonnet — Formal Summary Prompt  
**Ground-Truth Label**: AI-generated  
**Detector Prediction**: HUMAN  
**AI Probability Score**: `0.025` (2.5%)  
**Wrong-Direction Confidence**: **97.5%**

### The Sentence

> *"In conclusion, I aspire to pursue fine arts at your esteemed institution."*

### Feature Values

| Feature | Value | Observation |
|---|---|---|
| Perplexity | **232.04** | Very high — model was surprised |
| Type-Token Ratio | 1.000 | All words unique |
| Avg. Word Length | 5.0 chars | Normal |
| Rhythm Deviation | 0.56 | Very close to essay average — robotic |
| Cliché Count | **1** | "In conclusion" matched |

### Why the Detector Got This Wrong

This sentence **does** contain a detected cliché ("in conclusion"), but the cliché's contribution to the logit (+2.0 points) was overwhelmed by the high-perplexity signal (345 → −10.0 points), pulling the final probability down to 0.025. The sigmoid formula weighted perplexity far more heavily than a single cliché hit.

This is a **feature conflict failure**: two signals disagree and the model resolves the conflict in the wrong direction. "In conclusion" is one of the most reliable AI markers, yet it was overruled by a perplexity score that measured the word sequence as surprising.

The root cause is that `distilgpt2` assigns high surprise to the phrase "esteemed institution" (rare in its training data), inflating the sentence's perplexity even though the overall sentence is structurally formulaic.

### What This Reveals

> **Detector Limitation 2**: The weighting of signals in the sigmoid logit was calibrated heuristically, not trained on labelled data. A single rare word can overwhelm multiple cliché flags. A trained classifier (e.g., logistic regression fitted on our training split) would learn the correct relative weights. Additionally, our cliché pattern list covers only ~14 phrases — an expanded list would have more weight.

---

## Example 3 — False Negative (55.4% Confidence)

**Essay ID**: `m_2`  
**Topic**: Art & Expression  
**Source / Generator**: Claude 3 Sonnet — Formal Summary Prompt  
**Ground-Truth Label**: AI-generated  
**Detector Prediction**: HUMAN  
**AI Probability Score**: `0.446` (44.6% — close to the boundary)  
**Wrong-Direction Confidence**: **55.4%**

### The Sentence

> *"I believe that your curriculum will provide me with the necessary tools to make a meaningful impact in the creative industry."*

### Feature Values

| Feature | Value | Observation |
|---|---|---|
| Perplexity | **43.70** | Low — predictable |
| Type-Token Ratio | 0.952 | High — all different words |
| Avg. Word Length | 4.95 chars | Normal |
| Rhythm Deviation | **8.44** | Very long sentence — far above average |
| Cliché Count | 0 | No matched phrases |
| Sentence Length | 21 words | The longest in this essay |

### Why the Detector Got This Wrong

Perplexity is low (43.7), which **pushes toward AI**. However, the rhythm deviation of 8.44 — the sentence is 21 words long when the essay average is ~12.5 — strongly **pushes toward human** in our scorer, because high rhythm deviation is one of our "human burstiness" indicators.

Result: the two signals cancel each other, leaving a score of 0.446 — just below the 0.65 threshold, so the sentence is classified as human.

The perplexity signal was correct here (low = likely AI), but the rhythm signal was wrong: Claude 3 Sonnet occasionally generates long closing sentences to create an essay arc, which our feature incorrectly interprets as human-like variation.

### What This Reveals

> **Detector Limitation 3**: Sentence length burstiness is a valid signal at the **essay level** (humans vary lengths across the whole essay), but it is unreliable at the **individual sentence level** because both humans and AI occasionally write long sentences. Using rhythm deviation as a per-sentence feature introduces noise. A better implementation would compute the essay-level coefficient of variation of sentence lengths and use that as a single scalar, rather than applying per-sentence deviations to the scoring logit.

---

## Summary of Failure Modes Exposed

| # | Type | Root Cause | How to Address |
|---|---|---|---|
| 1 | False Negative (100% conf.) | High-vocab AI drives perplexity above threshold | Add essay-level consistency features; compare local vs. global perplexity |
| 2 | False Negative (97.5% conf.) | Feature conflict: perplexity overrules cliché hit | Train logit weights on labelled data; expand cliché list |
| 3 | False Negative (55.4% conf.) | Long AI sentence incorrectly scored as human (rhythm) | Move rhythm to essay-level; do not penalise individual long sentences |

### All Three Errors Came from the Same Essay

Every confident error in the test set comes from essay `m_2` (Claude 3 Sonnet, Art & Expression). This reveals a **systematic blind spot**: the detector was trained and calibrated primarily on essays that use boilerplate AI transitions. Claude 3 Sonnet (the most capable model in our generation set) was prompted to write a formal summary essay — a style that avoids transitions and uses domain vocabulary. The detector has essentially no coverage of this writing mode.

**This is not hidden.** It is an honest representation of what the current heuristic pipeline can and cannot detect.

---

## Reproduction

```bash
# Generate the ranked list of confident errors from the test set:
.\venv\Scripts\python.exe data_processing/find_confident_errors.py
```

Output is deterministic (fixed-seed splits, no randomness in the feature extractor).
