# VeriWrite — AI Admissions Essay Detector

A **feature-based, evidence-producing** statistical detector for AI-generated college admissions essays. This tool is **not** an LLM wrapper — it extracts measurable linguistic signals from the text itself and makes its own classification decision.

---

## How to Run

### Prerequisites
- Python 3.11+
- Node.js 18+

### 1. Start the Backend API

```powershell
# From the project root
cd backend
..\venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

The API will be live at: **http://127.0.0.1:8000**
Auto-docs available at: **http://127.0.0.1:8000/docs**

### 2. Start the Frontend Dev Server

```powershell
# From the project root
cd frontend
npm run dev
```

The UI will be live at: **http://localhost:5173**

---

## Detection Methodology — NOT an LLM Wrapper

The detector is **not** an LLM wrapper. It uses the following measurable signals extracted from every sentence:

| Signal | What it measures | Why it distinguishes |
|---|---|---|
| **Perplexity** | Token-level statistical predictability (via local `distilgpt2`) | AI maximizes probability → very low perplexity |
| **Lexical Diversity (TTR)** | Unique words / total words | AI reuses a narrow vocabulary set |
| **Rhythm Deviation** | Sentence length vs. essay average | AI writes uniform-length sentences |
| **Average Word Length** | Mean character count per word | AI uses dense, formal, uniform vocabulary |
| **AI Cliché Detection** | Regex match of overrepresented LLM phrases | AI training reinforces specific transitions |

These signals are combined via a **logistic sigmoid scoring function** that we designed. The local language model only provides *token log-probabilities* (a numeric input feature), never a verdict.

---

## Dataset Pipeline

```powershell
# Build train/val/test splits
.\venv\Scripts\python.exe data_processing/build_dataset.py

# Run full evaluation on held-out test set
.\venv\Scripts\python.exe data_processing/run_evaluation.py

# Evaluate ESL bias
.\venv\Scripts\python.exe data_processing/evaluate_esl.py
```

---

## Honest Evaluation Results (Test Set)

| Metric | Value |
|---|---|
| Accuracy | 66.67% |
| Precision | **100.00%** (zero false positives on human writing) |
| Recall | 33.33% |
| F1-Score | 50.00% |
| ROC-AUC | 74.07% |
| False Positive Rate | **0.00%** |
| False Negative Rate | 66.67% |
| ESL False Positive Rate | **5.26%** |

> **Limitation**: The detector prioritizes not accusing human writers (precision-first). It misses AI sentences that avoid boilerplate transitions and mimic human narrative style. Results are honest — see `evaluation_report.md` for full analysis.

---

## Project Structure

```
essay app/
├── backend/
│   ├── app/
│   │   ├── api/          # FastAPI routes & Pydantic schemas
│   │   ├── core/         # Segmentation, feature extraction, scoring, orchestration
│   │   └── instrument/   # Local GPT-2 log-prob engine (measurement only)
│   └── tests/            # Unit tests
├── frontend/             # Vite + React + TypeScript UI
│   └── src/
│       ├── components/   # DetectorUI.tsx — the main interface
│       ├── types.ts      # Strict TypeScript API contract
│       └── fixtures.ts   # Labeled development demo essays
└── data_processing/      # Offline dataset & evaluation (separate from production)
    ├── dataset/          # train.json, val.json, test.json
    ├── build_dataset.py  # Deterministic splits
    ├── train_classifier.py
    ├── run_evaluation.py # Reproducible evaluation command
    └── evaluate_esl.py   # ESL bias audit
```

---

## AI Tool Disclosure

This project was developed with AI coding assistance. The detection methodology, feature selection rationale, architectural separation, and evaluation design were planned by the developer. Code generation was assisted by an AI tool. All statistical methods, weight heuristics, and explanations were reviewed and documented manually. No AI model was used to produce any detection verdict — AI tools were used only as development assistants.
