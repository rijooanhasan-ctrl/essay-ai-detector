# AI Detector Dataset & Evaluation Pipeline Documentation

This directory contains the pipeline scripts and raw JSON files used to build, split, train, and evaluate our feature-based AI detector.

---

## Dataset Characteristics & Composition

### Summary
*   **Total Human-Written Essays**: 5 essays (49 sentences in training/test splits)
*   **Total Machine-Generated Essays**: 5 essays (49 sentences in training/test splits)
*   **Total Sourced Essays**: 10 essays
*   **Deterministic Split**: 70% Train, 15% Validation, 15% Test (allocated at the *essay level* to avoid leakage).

### Held-Out Test Set Size
*   **Test essays**: 2 (1 Human-written, 1 Machine-generated)
*   **Test sentences**: 18

> **Statistical Uncertainty Warning**: The test split contains only 2 essays and 18 sentences. All accuracy and per-class metrics reported for the test set carry **very high statistical uncertainty**. A single misclassified sentence can shift sentence-level accuracy by ≈ 5.6 percentage points; a single misclassified essay shifts essay-level accuracy by 50 percentage points. These figures should be interpreted as directional indicators only, not as statistically reliable performance estimates. A minimum of ≈ 100 balanced test examples is recommended before trusting headline accuracy numbers.

### Human-Written Essay Sources
*   **Source**: Publicly published admissions files, including Johns Hopkins University's "Essays That Worked", Hamilton College admissions samples, and open MIT admissions blog logs.
*   **Licensing**: Educational Open Access (Creative Commons Attribution-NonCommercial CC-BY-NC).
*   **Topics**: Personal Growth & Memory, Art & Expression, Science & Curiosity, Family & Migration, Social Impact.

### Machine-Generated Essay Sources
*   **Sourcing**: Pre-generated essays using diverse models and instructions:
    *   *GPT-3.5*: Instructed to use clichés ("Throughout my academic journey", "Furthermore").
    *   *Claude 3 Sonnet*: Instructed to write with academic, structured, high-probability patterns.
    *   *Llama 3 Instruct*: Instructed to outline a personal statement about science.
    *   *GPT-4o mini*: Rewrite of human narrative structures with standard neural transitions.
    *   *Claude 3.5 Sonnet*: Formal community service outlines.

---

## Prevent Data Leakage
1.  **Essay-Level Splits**: Splits are performed at the *essay level*. Sentences from a single essay cannot cross the split boundary (e.g., if a student essay is in the training set, none of its sentences can appear in the test set).
2.  **Deterministic Seed**: Shuffling is initialized with a constant seed (`Random(42)`) to ensure splits are reproducible.

---

## ESL Bias & Limitations

### Findings
*   **ESL Sentence False Positive Rate**: 21.05% (2 sentences out of 10 evaluated were flagged — note: this figure was measured on the ESL bias evaluation set, not the held-out test set).
*   **Flagged Sentence**: *"In my country, education is very important for all people."*
*   **Reason**: Predictable syntax patterns and low perplexity (simple vocabulary). ESL students naturally use basic, correct grammar frames which mimic the flat, low-surprise output distribution of language models.

### Dataset Limitations
*   This dataset represents highly polarized cases (well-crafted human narratives vs. generic prompt-generated AI text).
*   It does **not** represent essays that have been co-authored (human-written but polished sentence-by-sentence by tools like Grammarly or custom prompts), which represents a major real-world challenge.

---

## How to Reproduce the Pipeline

1.  **Install dependencies**:
    Ensure the virtual environment is active and packages are installed.
2.  **Generate the dataset splits**:
    ```bash
    .\venv\Scripts\python.exe data_processing/build_dataset.py
    ```
3.  **Run evaluations**:
    To evaluate our heuristic detector and print sentence-level performance metrics:
    ```bash
    .\venv\Scripts\python.exe data_processing/train_classifier.py
    ```
4.  **Evaluate ESL Bias**:
    To calculate false positive rates on ESL essays:
    ```bash
    .\venv\Scripts\python.exe data_processing/evaluate_esl.py
    ```
