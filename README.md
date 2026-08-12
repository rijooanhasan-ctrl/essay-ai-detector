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


The detector is **not an LLM wrapper**. It extracts measurable linguistic signals from each sentence and combines them using a calibrated statistical classifier.

The local `distilgpt2` model is used only as an **instrument for measuring token-level predictability**. It does not make the final AI/human judgement.

The evaluated signals include:

| Signal | What it measures | Role |
|---|---|---|
| **Perplexity** | Token-level statistical predictability using local `distilgpt2` | Active classifier feature |
| **Lexical Diversity (TTR)** | Unique words / total words | Evaluated feature; currently has zero classifier weight after calibration |
| **Rhythm Deviation** | Sentence length relative to the essay's sentence-length pattern | Active classifier feature |
| **Average Word Length** | Mean character count per word | Active classifier feature |
| **AI Cliché Detection** | Presence of phrases overrepresented in generated prose | Active classifier feature |

The final classifier uses calibrated logistic-regression parameters rather than asking a language model for an AI/human verdict.

The current classification threshold is **0.49**.

The detector operates at the sentence/passage level so that flagged text can be accompanied by measurable evidence rather than a single unexplained percentage.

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

## Honest Evaluation Results

The detector was evaluated using separate training, validation, and held-out test data.

### Held-Out Test Set

| Metric | Result |
|---|---:|
| Accuracy | **83.33%** |
| Precision | **87.50%** |
| Recall | **77.78%** |
| F1-Score | **82.35%** |

The held-out test set contains **2 essays and 18 sentences**. Because the test set is small, these results have substantial statistical uncertainty and should not be interpreted as production-level accuracy.

The latest evaluation prioritizes reducing false positives while still detecting AI-written passages.

### ESL Bias Audit

| Group | False Positive Rate |
|---|---:|
| Native English control | **12.20%** |
| ESL | **21.05%** |
| ESL − Native disparity | **+8.86 percentage points** |

The ESL result is an important limitation of the system. Non-native English writing can contain simpler or more predictable linguistic patterns that overlap with some of the signals associated with generated text.

### Known Failure Cases

The detector was also evaluated against confidently misclassified examples.

Examples include:

1. **AI false negative:**  
   `"I believe that your curriculum will provide me with the necessary tools to make a meaningful impact in the creative industry."`  
   The detector scored this as strongly human because its sentence rhythm and measured features did not resemble the learned AI pattern.

2. **AI false negative:**  
   `"I explored watercolor, oil painting, and digital media formats."`  
   The sentence had features that pushed its classification toward human writing.

3. **Human false positive:**  
   `"The watch wasn't a tool for measuring seconds; it was a physical manifestation of momentum."`  
   Its predictable transitions and sentence characteristics resembled patterns associated with generated prose.

These examples demonstrate why the detector should be treated as an **evidence-producing statistical tool rather than proof that a person used AI**.


> **Limitation:** The detector prioritizes avoiding false accusations against human writers. It can miss AI-generated sentences that avoid common AI patterns and mimic human narrative style. Detailed dataset methodology, bias analysis, and evaluation notes are available in `data_processing/README.md` and `documents/confident_errors.md`.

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
