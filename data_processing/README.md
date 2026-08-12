# AI Detector Dataset & Evaluation Pipeline Documentation

This directory contains the dataset pipeline and evaluation scripts used to build, calibrate, and evaluate the feature-based AI essay detector.

The pipeline is separate from the production application. It is used for dataset preparation, classifier calibration, evaluation, and bias analysis.

---

## Dataset Characteristics & Composition

### Summary

- **Total Human-Written Essays:** 5
- **Total Machine-Generated Essays:** 5
- **Total Sourced Essays:** 10
- **Total Sentences:** 98
- **Deterministic Split:** 70% training, 15% validation, and 15% test
- **Split Strategy:** Essay-level splitting to prevent sentences from the same essay appearing in different splits.

The dataset contains both human-written admissions-style essays and machine-generated essays produced using different models and prompting styles.

---

## Held-Out Test Set Size

The final held-out test set contains:

- **Test essays:** 2
- **Human-written essays:** 1
- **Machine-generated essays:** 1
- **Test sentences:** 18

> **Statistical Uncertainty Warning:** The test split contains only 2 essays and 18 sentences. Therefore, all test-set accuracy and per-class metrics have substantial statistical uncertainty. A single misclassified sentence changes sentence-level accuracy by approximately 5.6 percentage points, while a single misclassified essay changes essay-level essay accuracy by 50 percentage points. These results should therefore be interpreted as directional indicators rather than production-level performance estimates. A substantially larger and more diverse test set would be required for reliable generalization claims.

---

## Human-Written Essay Sources

The human-written portion consists of publicly available admissions-style writing and covers topics such as:

- Personal Growth & Memory
- Art & Expression
- Science & Curiosity
- Family & Migration
- Social Impact

The dataset documentation records the source and licensing information associated with the collected examples.

---

## Machine-Generated Essay Sources

The machine-generated portion was created using multiple models and prompting styles to introduce variation into the generated writing.

The generation set includes examples from:

- **GPT-3.5** — prompted to use common admissions-style transitions and clichés.
- **Claude 3 Sonnet** — prompted to produce academic and structured writing.
- **Llama 3 Instruct** — prompted to produce a personal statement about science.
- **GPT-4o mini** — used to rewrite human narrative structures using standard generated prose patterns.
- **Claude 3.5 Sonnet** — used for formal community-service-oriented essay outlines.

This diversity is intended to reduce dependence on a single generation style.

---

## Preventing Data Leakage

The evaluation pipeline uses essay-level splitting.

### 1. Essay-Level Splits

Sentences belonging to the same essay cannot appear in different dataset splits.

For example, if an essay is assigned to the training set, none of its sentences can appear in the validation or test set.

This prevents the detector from being evaluated on sentences that are structurally or contextually related to examples it has already seen.

### 2. Deterministic Seed

Dataset shuffling uses a fixed random seed:

```text
Random(42)