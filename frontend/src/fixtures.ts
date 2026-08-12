import type { AnalysisResult } from './types';

export const humanEssayFixture: AnalysisResult = {
  "text": "My grandfather always carried a small, tarnished brass pocketwatch in his waistcoat, even though it hadn't ticked since the spring of 1974. He would wind it daily, spinning the crown with his calloused, ink-stained thumbs. As a child, I found this ritual baffling. Why spend time maintaining an object that could no longer tell time? It wasn't until I sat at his mahogany desk after his passing, surrounded by half-finished blueprints of bridges he had designed, that I understood. The watch wasn't a tool for measuring seconds; it was a physical manifestation of momentum. For him, the act of winding was a daily promise to keep moving, to keep creating, even when the mechanisms of life seemed frozen. This philosophy of deliberate momentum is what drove me to engineering. I don't just want to build structures; I want to build things that endure, carrying their history forward while remaining active forces in the present.",
  "overall_stats": {
    "total_sentences": 9,
    "flagged_sentences": 1,
    "average_perplexity": 183.4,
    "perplexity_variance": 21359.24,
    "sentence_length_variance": 38.77
  },
  "sentences": [
    {
      "id": "s-1",
      "sentence": "My grandfather always carried a small, tarnished brass pocketwatch in his waistcoat, even though it hadn't ticked since the spring of 1974.",
      "start_idx": 0,
      "end_idx": 139,
      "probability": 0.359,
      "is_flagged": false,
      "metrics": {
        "perplexity": 73.05,
        "perplexity_explanation": "Entropy score indicating high surprise word transitions.",
        "sentence_length": 22,
        "rhythm_deviation": 4.89,
        "vocabulary_score": 1.0
      },
      "evidence": null
    },
    {
      "id": "s-2",
      "sentence": "He would wind it daily, spinning the crown with his calloused, ink-stained thumbs.",
      "start_idx": 140,
      "end_idx": 222,
      "probability": 0.0,
      "is_flagged": false,
      "metrics": {
        "perplexity": 305.53,
        "perplexity_explanation": "Entropy score indicating high surprise word transitions.",
        "sentence_length": 13,
        "rhythm_deviation": 4.11,
        "vocabulary_score": 1.0
      },
      "evidence": null
    },
    {
      "id": "s-3",
      "sentence": "As a child, I found this ritual baffling.",
      "start_idx": 223,
      "end_idx": 264,
      "probability": 0.0,
      "is_flagged": false,
      "metrics": {
        "perplexity": 89.46,
        "perplexity_explanation": "Entropy score indicating high surprise word transitions.",
        "sentence_length": 8,
        "rhythm_deviation": 9.11,
        "vocabulary_score": 1.0
      },
      "evidence": null
    },
    {
      "id": "s-4",
      "sentence": "Why spend time maintaining an object that could no longer tell time?",
      "start_idx": 265,
      "end_idx": 333,
      "probability": 0.0,
      "is_flagged": false,
      "metrics": {
        "perplexity": 434.5,
        "perplexity_explanation": "Entropy score indicating high surprise word transitions.",
        "sentence_length": 12,
        "rhythm_deviation": 5.11,
        "vocabulary_score": 0.92
      },
      "evidence": null
    },
    {
      "id": "s-5",
      "sentence": "It wasn't until I sat at his mahogany desk after his passing, surrounded by half-finished blueprints of bridges he had designed, that I understood.",
      "start_idx": 334,
      "end_idx": 481,
      "probability": 0.098,
      "is_flagged": false,
      "metrics": {
        "perplexity": 51.26,
        "perplexity_explanation": "Entropy score indicating low surprise word transitions.",
        "sentence_length": 24,
        "rhythm_deviation": 6.89,
        "vocabulary_score": 0.92
      },
      "evidence": null
    },
    {
      "id": "s-6",
      "sentence": "The watch wasn't a tool for measuring seconds; it was a physical manifestation of momentum.",
      "start_idx": 482,
      "end_idx": 573,
      "probability": 0.541,
      "is_flagged": true,
      "metrics": {
        "perplexity": 90.04,
        "perplexity_explanation": "Entropy score indicating high surprise word transitions.",
        "sentence_length": 15,
        "rhythm_deviation": 2.11,
        "vocabulary_score": 0.93
      },
      "evidence": {
        "signal": "Unusually Predictable Wording + Low Sentence-Length Variation",
        "evidence_text": "\u2022 Unusually Predictable Wording: Perplexity: 90.0 (Threshold: < 247.4, human baseline typically > 247.4) (Logit contribution: +6.742)\n\u2022 Low Sentence-Length Variation: Sentence length: 15 words vs. Essay average: 17.1 words (Deviation: 2.11) (Logit contribution: +3.135)",
        "explanation": "Flagged because the measured signals are unusual relative to the reference data (combined classification probability of 54.1% exceeds the reference threshold of 49%). This is not a definitive proof of AI generation. Detection is probabilistic and cannot reliably establish authorship by itself.\n\nTraceability of Feature Scores:\n- Unusually Predictable Wording: Contribution +6.742 to the classifier logit. The words follow a highly expected sequence calculated by a language model, indicating low token surprisal.\n- Low Sentence-Length Variation: Contribution +3.135 to the classifier logit. The length of this sentence is extremely close to the essay's average sentence length, pointing to a uniform cadence.",
        "interpretation": "Statistical Interpretations & Caveats:\n\n\u2022 Unusually Predictable Wording Warning:\n  - Why it contributed: Generative AI models are trained to maximize probability, which inherently produces sequences of words that are highly predictable and lack spelling/grammatical surprise.\n  - CAVEAT: Concise human sentences, quotes, and writing from non-native English (ESL) speakers using clean, simple grammatical structures can naturally display low perplexity.\n\u2022 Low Sentence-Length Variation Warning:\n  - Why it contributed: Humans naturally vary their writing tempo (called burstiness), mixing very short and very long sentences. AI models tend to produce uniform sentence lengths, creating a repetitive structural rhythm.\n  - CAVEAT: Writers aiming for a highly standardized, technical, or punchy consistent style will naturally exhibit low sentence-length variation."
      }
    },
    {
      "id": "s-7",
      "sentence": "For him, the act of winding was a daily promise to keep moving, to keep creating, even when the mechanisms of life seemed frozen.",
      "start_idx": 574,
      "end_idx": 703,
      "probability": 0.0,
      "is_flagged": false,
      "metrics": {
        "perplexity": 107.95,
        "perplexity_explanation": "Entropy score indicating high surprise word transitions.",
        "sentence_length": 24,
        "rhythm_deviation": 6.89,
        "vocabulary_score": 0.83
      },
      "evidence": null
    },
    {
      "id": "s-8",
      "sentence": "This philosophy of deliberate momentum is what drove me to engineering.",
      "start_idx": 704,
      "end_idx": 775,
      "probability": 0.0,
      "is_flagged": false,
      "metrics": {
        "perplexity": 411.7,
        "perplexity_explanation": "Entropy score indicating high surprise word transitions.",
        "sentence_length": 11,
        "rhythm_deviation": 6.11,
        "vocabulary_score": 1.0
      },
      "evidence": null
    },
    {
      "id": "s-9",
      "sentence": "I don't just want to build structures; I want to build things that endure, carrying their history forward while remaining active forces in the present.",
      "start_idx": 776,
      "end_idx": 927,
      "probability": 0.007,
      "is_flagged": false,
      "metrics": {
        "perplexity": 87.1,
        "perplexity_explanation": "Entropy score indicating high surprise word transitions.",
        "sentence_length": 25,
        "rhythm_deviation": 7.89,
        "vocabulary_score": 0.84
      },
      "evidence": null
    }
  ],
  "is_fixture": true,
  "is_neural": true
};

export const aiEssayFixture: AnalysisResult = {
  "text": "Throughout my academic journey, I have developed a strong passion for computer science and technology. In today's digital age, computer science has become an essential field of study. Furthermore, it plays a vital role in addressing complex global challenges. During my high school years, I participated in several coding projects and clubs. These experiences allowed me to acquire practical skills in programming languages. I learned Python, Java, and web development technologies. Additionally, I worked with a team to build a mobile application for local charities. This project was highly successful and benefited many people in our community. In conclusion, I hope to continue my studies at your prestigious university. I am confident that your program will prepare me for a successful career in software engineering.",
  "overall_stats": {
    "total_sentences": 10,
    "flagged_sentences": 9,
    "average_perplexity": 65.03,
    "perplexity_variance": 1563.25,
    "sentence_length_variance": 4.65
  },
  "sentences": [
    {
      "id": "s-1",
      "sentence": "Throughout my academic journey, I have developed a strong passion for computer science and technology.",
      "start_idx": 0,
      "end_idx": 102,
      "probability": 1.0,
      "is_flagged": true,
      "metrics": {
        "perplexity": 31.32,
        "perplexity_explanation": "Entropy score indicating low surprise word transitions.",
        "sentence_length": 15,
        "rhythm_deviation": 2.5,
        "vocabulary_score": 1.0
      },
      "evidence": {
        "signal": "Formulaic AI Clich\u00e9s + Unusually Predictable Wording",
        "evidence_text": "\u2022 Unusually Predictable Wording: Perplexity: 31.3 (Threshold: < 247.4, human baseline typically > 247.4) (Logit contribution: +9.258)\n\u2022 Low Sentence-Length Variation: Sentence length: 15 words vs. Essay average: 12.5 words (Deviation: 2.50) (Logit contribution: +2.791)\n\u2022 Formulaic AI Clich\u00e9s: Formulaic terms detected: 1 (throughout my academic journey) (Logit contribution: +16.240)",
        "explanation": "Flagged because the measured signals are unusual relative to the reference data (combined classification probability of 100.0% exceeds the reference threshold of 49%). This is not a definitive proof of AI generation. Detection is probabilistic and cannot reliably establish authorship by itself.\n\nTraceability of Feature Scores:\n- Unusually Predictable Wording: Contribution +9.258 to the classifier logit. The words follow a highly expected sequence calculated by a language model, indicating low token surprisal.\n- Low Sentence-Length Variation: Contribution +2.791 to the classifier logit. The length of this sentence is extremely close to the essay's average sentence length, pointing to a uniform cadence.\n- Formulaic AI Clich\u00e9s: Contribution +16.240 to the classifier logit. The sentence includes specific adverbs, connectors, or clich\u00e9s that are statistically over-represented in LLM instruction-tuning datasets.",
        "interpretation": "Statistical Interpretations & Caveats:\n\n\u2022 Unusually Predictable Wording Warning:\n  - Why it contributed: Generative AI models are trained to maximize probability, which inherently produces sequences of words that are highly predictable and lack spelling/grammatical surprise.\n  - CAVEAT: Concise human sentences, quotes, and writing from non-native English (ESL) speakers using clean, simple grammatical structures can naturally display low perplexity.\n\u2022 Low Sentence-Length Variation Warning:\n  - Why it contributed: Humans naturally vary their writing tempo (called burstiness), mixing very short and very long sentences. AI models tend to produce uniform sentence lengths, creating a repetitive structural rhythm.\n  - CAVEAT: Writers aiming for a highly standardized, technical, or punchy consistent style will naturally exhibit low sentence-length variation.\n\u2022 Formulaic AI Clich\u00e9s Warning:\n  - Why it contributed: Instruction-tuned LLMs are optimized to sound helpful, structured, and formal, making them heavily lean on specific transition templates (like 'Furthermore', 'Moreover', 'In today's digital age').\n  - CAVEAT: Human writers frequently use these standard transitions when writing formal academic essays or application letters to sound professional."
      }
    },
    {
      "id": "s-2",
      "sentence": "In today's digital age, computer science has become an essential field of study.",
      "start_idx": 103,
      "end_idx": 183,
      "probability": 1.0,
      "is_flagged": true,
      "metrics": {
        "perplexity": 31.86,
        "perplexity_explanation": "Entropy score indicating low surprise word transitions.",
        "sentence_length": 13,
        "rhythm_deviation": 0.5,
        "vocabulary_score": 1.0
      },
      "evidence": {
        "signal": "Formulaic AI Clich\u00e9s + Unusually Predictable Wording",
        "evidence_text": "\u2022 Unusually Predictable Wording: Perplexity: 31.9 (Threshold: < 247.4, human baseline typically > 247.4) (Logit contribution: +9.235)\n\u2022 Low Sentence-Length Variation: Sentence length: 13 words vs. Essay average: 12.5 words (Deviation: 0.50) (Logit contribution: +4.559)\n\u2022 Formulaic AI Clich\u00e9s: Formulaic terms detected: 2 (essential field, in today's digital age) (Logit contribution: +32.479)",
        "explanation": "Flagged because the measured signals are unusual relative to the reference data (combined classification probability of 100.0% exceeds the reference threshold of 49%). This is not a definitive proof of AI generation. Detection is probabilistic and cannot reliably establish authorship by itself.\n\nTraceability of Feature Scores:\n- Unusually Predictable Wording: Contribution +9.235 to the classifier logit. The words follow a highly expected sequence calculated by a language model, indicating low token surprisal.\n- Low Sentence-Length Variation: Contribution +4.559 to the classifier logit. The length of this sentence is extremely close to the essay's average sentence length, pointing to a uniform cadence.\n- Formulaic AI Clich\u00e9s: Contribution +32.479 to the classifier logit. The sentence includes specific adverbs, connectors, or clich\u00e9s that are statistically over-represented in LLM instruction-tuning datasets.",
        "interpretation": "Statistical Interpretations & Caveats:\n\n\u2022 Unusually Predictable Wording Warning:\n  - Why it contributed: Generative AI models are trained to maximize probability, which inherently produces sequences of words that are highly predictable and lack spelling/grammatical surprise.\n  - CAVEAT: Concise human sentences, quotes, and writing from non-native English (ESL) speakers using clean, simple grammatical structures can naturally display low perplexity.\n\u2022 Low Sentence-Length Variation Warning:\n  - Why it contributed: Humans naturally vary their writing tempo (called burstiness), mixing very short and very long sentences. AI models tend to produce uniform sentence lengths, creating a repetitive structural rhythm.\n  - CAVEAT: Writers aiming for a highly standardized, technical, or punchy consistent style will naturally exhibit low sentence-length variation.\n\u2022 Formulaic AI Clich\u00e9s Warning:\n  - Why it contributed: Instruction-tuned LLMs are optimized to sound helpful, structured, and formal, making them heavily lean on specific transition templates (like 'Furthermore', 'Moreover', 'In today's digital age').\n  - CAVEAT: Human writers frequently use these standard transitions when writing formal academic essays or application letters to sound professional."
      }
    },
    {
      "id": "s-3",
      "sentence": "Furthermore, it plays a vital role in addressing complex global challenges.",
      "start_idx": 184,
      "end_idx": 259,
      "probability": 1.0,
      "is_flagged": true,
      "metrics": {
        "perplexity": 27.53,
        "perplexity_explanation": "Entropy score indicating low surprise word transitions.",
        "sentence_length": 11,
        "rhythm_deviation": 1.5,
        "vocabulary_score": 1.0
      },
      "evidence": {
        "signal": "Formulaic AI Clich\u00e9s + Unusually Predictable Wording",
        "evidence_text": "\u2022 Unusually Predictable Wording: Perplexity: 27.5 (Threshold: < 247.4, human baseline typically > 247.4) (Logit contribution: +9.421)\n\u2022 Low Sentence-Length Variation: Sentence length: 11 words vs. Essay average: 12.5 words (Deviation: 1.50) (Logit contribution: +3.675)\n\u2022 Formulaic AI Clich\u00e9s: Formulaic terms detected: 2 (furthermore, plays a vital role) (Logit contribution: +32.479)",
        "explanation": "Flagged because the measured signals are unusual relative to the reference data (combined classification probability of 100.0% exceeds the reference threshold of 49%). This is not a definitive proof of AI generation. Detection is probabilistic and cannot reliably establish authorship by itself.\n\nTraceability of Feature Scores:\n- Unusually Predictable Wording: Contribution +9.421 to the classifier logit. The words follow a highly expected sequence calculated by a language model, indicating low token surprisal.\n- Low Sentence-Length Variation: Contribution +3.675 to the classifier logit. The length of this sentence is extremely close to the essay's average sentence length, pointing to a uniform cadence.\n- Formulaic AI Clich\u00e9s: Contribution +32.479 to the classifier logit. The sentence includes specific adverbs, connectors, or clich\u00e9s that are statistically over-represented in LLM instruction-tuning datasets.",
        "interpretation": "Statistical Interpretations & Caveats:\n\n\u2022 Unusually Predictable Wording Warning:\n  - Why it contributed: Generative AI models are trained to maximize probability, which inherently produces sequences of words that are highly predictable and lack spelling/grammatical surprise.\n  - CAVEAT: Concise human sentences, quotes, and writing from non-native English (ESL) speakers using clean, simple grammatical structures can naturally display low perplexity.\n\u2022 Low Sentence-Length Variation Warning:\n  - Why it contributed: Humans naturally vary their writing tempo (called burstiness), mixing very short and very long sentences. AI models tend to produce uniform sentence lengths, creating a repetitive structural rhythm.\n  - CAVEAT: Writers aiming for a highly standardized, technical, or punchy consistent style will naturally exhibit low sentence-length variation.\n\u2022 Formulaic AI Clich\u00e9s Warning:\n  - Why it contributed: Instruction-tuned LLMs are optimized to sound helpful, structured, and formal, making them heavily lean on specific transition templates (like 'Furthermore', 'Moreover', 'In today's digital age').\n  - CAVEAT: Human writers frequently use these standard transitions when writing formal academic essays or application letters to sound professional."
      }
    },
    {
      "id": "s-4",
      "sentence": "During my high school years, I participated in several coding projects and clubs.",
      "start_idx": 260,
      "end_idx": 341,
      "probability": 0.976,
      "is_flagged": true,
      "metrics": {
        "perplexity": 56.38,
        "perplexity_explanation": "Entropy score indicating low surprise word transitions.",
        "sentence_length": 13,
        "rhythm_deviation": 0.5,
        "vocabulary_score": 1.0
      },
      "evidence": {
        "signal": "Unusually Predictable Wording + Low Sentence-Length Variation",
        "evidence_text": "\u2022 Unusually Predictable Wording: Perplexity: 56.4 (Threshold: < 247.4, human baseline typically > 247.4) (Logit contribution: +8.184)\n\u2022 Low Sentence-Length Variation: Sentence length: 13 words vs. Essay average: 12.5 words (Deviation: 0.50) (Logit contribution: +4.559)",
        "explanation": "Flagged because the measured signals are unusual relative to the reference data (combined classification probability of 97.6% exceeds the reference threshold of 49%). This is not a definitive proof of AI generation. Detection is probabilistic and cannot reliably establish authorship by itself.\n\nTraceability of Feature Scores:\n- Unusually Predictable Wording: Contribution +8.184 to the classifier logit. The words follow a highly expected sequence calculated by a language model, indicating low token surprisal.\n- Low Sentence-Length Variation: Contribution +4.559 to the classifier logit. The length of this sentence is extremely close to the essay's average sentence length, pointing to a uniform cadence.",
        "interpretation": "Statistical Interpretations & Caveats:\n\n\u2022 Unusually Predictable Wording Warning:\n  - Why it contributed: Generative AI models are trained to maximize probability, which inherently produces sequences of words that are highly predictable and lack spelling/grammatical surprise.\n  - CAVEAT: Concise human sentences, quotes, and writing from non-native English (ESL) speakers using clean, simple grammatical structures can naturally display low perplexity.\n\u2022 Low Sentence-Length Variation Warning:\n  - Why it contributed: Humans naturally vary their writing tempo (called burstiness), mixing very short and very long sentences. AI models tend to produce uniform sentence lengths, creating a repetitive structural rhythm.\n  - CAVEAT: Writers aiming for a highly standardized, technical, or punchy consistent style will naturally exhibit low sentence-length variation."
      }
    },
    {
      "id": "s-5",
      "sentence": "These experiences allowed me to acquire practical skills in programming languages.",
      "start_idx": 342,
      "end_idx": 424,
      "probability": 0.993,
      "is_flagged": true,
      "metrics": {
        "perplexity": 137.25,
        "perplexity_explanation": "Entropy score indicating high surprise word transitions.",
        "sentence_length": 11,
        "rhythm_deviation": 1.5,
        "vocabulary_score": 1.0
      },
      "evidence": {
        "signal": "Unusually Predictable Wording + Low Sentence-Length Variation",
        "evidence_text": "\u2022 Unusually Predictable Wording: Perplexity: 137.2 (Threshold: < 247.4, human baseline typically > 247.4) (Logit contribution: +4.719)\n\u2022 Low Sentence-Length Variation: Sentence length: 11 words vs. Essay average: 12.5 words (Deviation: 1.50) (Logit contribution: +3.675)",
        "explanation": "Flagged because the measured signals are unusual relative to the reference data (combined classification probability of 99.3% exceeds the reference threshold of 49%). This is not a definitive proof of AI generation. Detection is probabilistic and cannot reliably establish authorship by itself.\n\nTraceability of Feature Scores:\n- Unusually Predictable Wording: Contribution +4.719 to the classifier logit. The words follow a highly expected sequence calculated by a language model, indicating low token surprisal.\n- Low Sentence-Length Variation: Contribution +3.675 to the classifier logit. The length of this sentence is extremely close to the essay's average sentence length, pointing to a uniform cadence.",
        "interpretation": "Statistical Interpretations & Caveats:\n\n\u2022 Unusually Predictable Wording Warning:\n  - Why it contributed: Generative AI models are trained to maximize probability, which inherently produces sequences of words that are highly predictable and lack spelling/grammatical surprise.\n  - CAVEAT: Concise human sentences, quotes, and writing from non-native English (ESL) speakers using clean, simple grammatical structures can naturally display low perplexity.\n\u2022 Low Sentence-Length Variation Warning:\n  - Why it contributed: Humans naturally vary their writing tempo (called burstiness), mixing very short and very long sentences. AI models tend to produce uniform sentence lengths, creating a repetitive structural rhythm.\n  - CAVEAT: Writers aiming for a highly standardized, technical, or punchy consistent style will naturally exhibit low sentence-length variation."
      }
    },
    {
      "id": "s-6",
      "sentence": "I learned Python, Java, and web development technologies.",
      "start_idx": 425,
      "end_idx": 482,
      "probability": 0.442,
      "is_flagged": false,
      "metrics": {
        "perplexity": 138.37,
        "perplexity_explanation": "Entropy score indicating high surprise word transitions.",
        "sentence_length": 8,
        "rhythm_deviation": 4.5,
        "vocabulary_score": 1.0
      },
      "evidence": null
    },
    {
      "id": "s-7",
      "sentence": "Additionally, I worked with a team to build a mobile application for local charities.",
      "start_idx": 483,
      "end_idx": 568,
      "probability": 0.918,
      "is_flagged": true,
      "metrics": {
        "perplexity": 50.15,
        "perplexity_explanation": "Entropy score indicating low surprise word transitions.",
        "sentence_length": 14,
        "rhythm_deviation": 1.5,
        "vocabulary_score": 0.93
      },
      "evidence": {
        "signal": "Unusually Predictable Wording + Low Sentence-Length Variation",
        "evidence_text": "\u2022 Unusually Predictable Wording: Perplexity: 50.1 (Threshold: < 247.4, human baseline typically > 247.4) (Logit contribution: +8.451)\n\u2022 Low Sentence-Length Variation: Sentence length: 14 words vs. Essay average: 12.5 words (Deviation: 1.50) (Logit contribution: +3.675)\n\u2022 Unusually Low Lexical Variation: Type-Token Ratio: 92.9% (Threshold: < 93.1%) (Logit contribution: +0.000 (Qualitative support))",
        "explanation": "Flagged because the measured signals are unusual relative to the reference data (combined classification probability of 91.8% exceeds the reference threshold of 49%). This is not a definitive proof of AI generation. Detection is probabilistic and cannot reliably establish authorship by itself.\n\nTraceability of Feature Scores:\n- Unusually Predictable Wording: Contribution +8.451 to the classifier logit. The words follow a highly expected sequence calculated by a language model, indicating low token surprisal.\n- Low Sentence-Length Variation: Contribution +3.675 to the classifier logit. The length of this sentence is extremely close to the essay's average sentence length, pointing to a uniform cadence.\n- Unusually Low Lexical Variation: Contribution +0.000 (Qualitative support) to the classifier logit. The ratio of unique words to total words is low, indicating that vocabulary is repeated within the sentence.",
        "interpretation": "Statistical Interpretations & Caveats:\n\n\u2022 Unusually Predictable Wording Warning:\n  - Why it contributed: Generative AI models are trained to maximize probability, which inherently produces sequences of words that are highly predictable and lack spelling/grammatical surprise.\n  - CAVEAT: Concise human sentences, quotes, and writing from non-native English (ESL) speakers using clean, simple grammatical structures can naturally display low perplexity.\n\u2022 Low Sentence-Length Variation Warning:\n  - Why it contributed: Humans naturally vary their writing tempo (called burstiness), mixing very short and very long sentences. AI models tend to produce uniform sentence lengths, creating a repetitive structural rhythm.\n  - CAVEAT: Writers aiming for a highly standardized, technical, or punchy consistent style will naturally exhibit low sentence-length variation.\n\u2022 Unusually Low Lexical Variation Warning:\n  - Why it contributed: AI models often repeatedly select from a smaller set of high-probability transition and descriptive words rather than using a diverse range of synonyms.\n  - CAVEAT: Short sentences or sentences explaining a highly specific technical topic where terms must be repeated naturally display low lexical variation."
      }
    },
    {
      "id": "s-8",
      "sentence": "This project was highly successful and benefited many people in our community.",
      "start_idx": 569,
      "end_idx": 647,
      "probability": 0.996,
      "is_flagged": true,
      "metrics": {
        "perplexity": 51.5,
        "perplexity_explanation": "Entropy score indicating low surprise word transitions.",
        "sentence_length": 12,
        "rhythm_deviation": 0.5,
        "vocabulary_score": 1.0
      },
      "evidence": {
        "signal": "Unusually Predictable Wording + Low Sentence-Length Variation",
        "evidence_text": "\u2022 Unusually Predictable Wording: Perplexity: 51.5 (Threshold: < 247.4, human baseline typically > 247.4) (Logit contribution: +8.393)\n\u2022 Low Sentence-Length Variation: Sentence length: 12 words vs. Essay average: 12.5 words (Deviation: 0.50) (Logit contribution: +4.559)",
        "explanation": "Flagged because the measured signals are unusual relative to the reference data (combined classification probability of 99.6% exceeds the reference threshold of 49%). This is not a definitive proof of AI generation. Detection is probabilistic and cannot reliably establish authorship by itself.\n\nTraceability of Feature Scores:\n- Unusually Predictable Wording: Contribution +8.393 to the classifier logit. The words follow a highly expected sequence calculated by a language model, indicating low token surprisal.\n- Low Sentence-Length Variation: Contribution +4.559 to the classifier logit. The length of this sentence is extremely close to the essay's average sentence length, pointing to a uniform cadence.",
        "interpretation": "Statistical Interpretations & Caveats:\n\n\u2022 Unusually Predictable Wording Warning:\n  - Why it contributed: Generative AI models are trained to maximize probability, which inherently produces sequences of words that are highly predictable and lack spelling/grammatical surprise.\n  - CAVEAT: Concise human sentences, quotes, and writing from non-native English (ESL) speakers using clean, simple grammatical structures can naturally display low perplexity.\n\u2022 Low Sentence-Length Variation Warning:\n  - Why it contributed: Humans naturally vary their writing tempo (called burstiness), mixing very short and very long sentences. AI models tend to produce uniform sentence lengths, creating a repetitive structural rhythm.\n  - CAVEAT: Writers aiming for a highly standardized, technical, or punchy consistent style will naturally exhibit low sentence-length variation."
      }
    },
    {
      "id": "s-9",
      "sentence": "In conclusion, I hope to continue my studies at your prestigious university.",
      "start_idx": 648,
      "end_idx": 724,
      "probability": 1.0,
      "is_flagged": true,
      "metrics": {
        "perplexity": 84.27,
        "perplexity_explanation": "Entropy score indicating high surprise word transitions.",
        "sentence_length": 12,
        "rhythm_deviation": 0.5,
        "vocabulary_score": 1.0
      },
      "evidence": {
        "signal": "Formulaic AI Clich\u00e9s + Unusually Predictable Wording",
        "evidence_text": "\u2022 Unusually Predictable Wording: Perplexity: 84.3 (Threshold: < 247.4, human baseline typically > 247.4) (Logit contribution: +6.989)\n\u2022 Low Sentence-Length Variation: Sentence length: 12 words vs. Essay average: 12.5 words (Deviation: 0.50) (Logit contribution: +4.559)\n\u2022 Formulaic AI Clich\u00e9s: Formulaic terms detected: 2 (prestigious university, in conclusion) (Logit contribution: +32.479)",
        "explanation": "Flagged because the measured signals are unusual relative to the reference data (combined classification probability of 100.0% exceeds the reference threshold of 49%). This is not a definitive proof of AI generation. Detection is probabilistic and cannot reliably establish authorship by itself.\n\nTraceability of Feature Scores:\n- Unusually Predictable Wording: Contribution +6.989 to the classifier logit. The words follow a highly expected sequence calculated by a language model, indicating low token surprisal.\n- Low Sentence-Length Variation: Contribution +4.559 to the classifier logit. The length of this sentence is extremely close to the essay's average sentence length, pointing to a uniform cadence.\n- Formulaic AI Clich\u00e9s: Contribution +32.479 to the classifier logit. The sentence includes specific adverbs, connectors, or clich\u00e9s that are statistically over-represented in LLM instruction-tuning datasets.",
        "interpretation": "Statistical Interpretations & Caveats:\n\n\u2022 Unusually Predictable Wording Warning:\n  - Why it contributed: Generative AI models are trained to maximize probability, which inherently produces sequences of words that are highly predictable and lack spelling/grammatical surprise.\n  - CAVEAT: Concise human sentences, quotes, and writing from non-native English (ESL) speakers using clean, simple grammatical structures can naturally display low perplexity.\n\u2022 Low Sentence-Length Variation Warning:\n  - Why it contributed: Humans naturally vary their writing tempo (called burstiness), mixing very short and very long sentences. AI models tend to produce uniform sentence lengths, creating a repetitive structural rhythm.\n  - CAVEAT: Writers aiming for a highly standardized, technical, or punchy consistent style will naturally exhibit low sentence-length variation.\n\u2022 Formulaic AI Clich\u00e9s Warning:\n  - Why it contributed: Instruction-tuned LLMs are optimized to sound helpful, structured, and formal, making them heavily lean on specific transition templates (like 'Furthermore', 'Moreover', 'In today's digital age').\n  - CAVEAT: Human writers frequently use these standard transitions when writing formal academic essays or application letters to sound professional."
      }
    },
    {
      "id": "s-10",
      "sentence": "I am confident that your program will prepare me for a successful career in software engineering.",
      "start_idx": 725,
      "end_idx": 822,
      "probability": 0.783,
      "is_flagged": true,
      "metrics": {
        "perplexity": 41.67,
        "perplexity_explanation": "Entropy score indicating low surprise word transitions.",
        "sentence_length": 16,
        "rhythm_deviation": 3.5,
        "vocabulary_score": 1.0
      },
      "evidence": {
        "signal": "Unusually Predictable Wording + Low Sentence-Length Variation",
        "evidence_text": "\u2022 Unusually Predictable Wording: Perplexity: 41.7 (Threshold: < 247.4, human baseline typically > 247.4) (Logit contribution: +8.815)\n\u2022 Low Sentence-Length Variation: Sentence length: 16 words vs. Essay average: 12.5 words (Deviation: 3.50) (Logit contribution: +1.908)",
        "explanation": "Flagged because the measured signals are unusual relative to the reference data (combined classification probability of 78.3% exceeds the reference threshold of 49%). This is not a definitive proof of AI generation. Detection is probabilistic and cannot reliably establish authorship by itself.\n\nTraceability of Feature Scores:\n- Unusually Predictable Wording: Contribution +8.815 to the classifier logit. The words follow a highly expected sequence calculated by a language model, indicating low token surprisal.\n- Low Sentence-Length Variation: Contribution +1.908 to the classifier logit. The length of this sentence is extremely close to the essay's average sentence length, pointing to a uniform cadence.",
        "interpretation": "Statistical Interpretations & Caveats:\n\n\u2022 Unusually Predictable Wording Warning:\n  - Why it contributed: Generative AI models are trained to maximize probability, which inherently produces sequences of words that are highly predictable and lack spelling/grammatical surprise.\n  - CAVEAT: Concise human sentences, quotes, and writing from non-native English (ESL) speakers using clean, simple grammatical structures can naturally display low perplexity.\n\u2022 Low Sentence-Length Variation Warning:\n  - Why it contributed: Humans naturally vary their writing tempo (called burstiness), mixing very short and very long sentences. AI models tend to produce uniform sentence lengths, creating a repetitive structural rhythm.\n  - CAVEAT: Writers aiming for a highly standardized, technical, or punchy consistent style will naturally exhibit low sentence-length variation."
      }
    }
  ],
  "is_fixture": true,
  "is_neural": true
};

export const eslEssayFixture: AnalysisResult = {
  "text": "I want to explain my life in my home country. In my country, education is very important for all people. I studied hard because my parents told me that learning is key for good future. Every day after high school, I went to local library to read books about biology. Biology is very interesting science. It shows how living things survive. Sometimes, English is difficult for me to write perfectly. However, I want to learn more in your college. I want to become doctor and help poor children in my city. I hope you will accept my application.",
  "overall_stats": {
    "total_sentences": 10,
    "flagged_sentences": 2,
    "average_perplexity": 177.94,
    "perplexity_variance": 44076.79,
    "sentence_length_variance": 10.56
  },
  "sentences": [
    {
      "id": "s-1",
      "sentence": "I want to explain my life in my home country.",
      "start_idx": 0,
      "end_idx": 45,
      "probability": 0.018,
      "is_flagged": false,
      "metrics": {
        "perplexity": 75.19,
        "perplexity_explanation": "Entropy score indicating high surprise word transitions.",
        "sentence_length": 10,
        "rhythm_deviation": 0.2,
        "vocabulary_score": 0.9
      },
      "evidence": null
    },
    {
      "id": "s-2",
      "sentence": "In my country, education is very important for all people.",
      "start_idx": 46,
      "end_idx": 104,
      "probability": 0.934,
      "is_flagged": true,
      "metrics": {
        "perplexity": 40.98,
        "perplexity_explanation": "Entropy score indicating low surprise word transitions.",
        "sentence_length": 10,
        "rhythm_deviation": 0.2,
        "vocabulary_score": 1.0
      },
      "evidence": {
        "signal": "Unusually Predictable Wording + Low Sentence-Length Variation",
        "evidence_text": "\u2022 Unusually Predictable Wording: Perplexity: 41.0 (Threshold: < 247.4, human baseline typically > 247.4) (Logit contribution: +8.844)\n\u2022 Low Sentence-Length Variation: Sentence length: 10 words vs. Essay average: 9.8 words (Deviation: 0.20) (Logit contribution: +4.824)",
        "explanation": "Flagged because the measured signals are unusual relative to the reference data (combined classification probability of 93.4% exceeds the reference threshold of 49%). This is not a definitive proof of AI generation. Detection is probabilistic and cannot reliably establish authorship by itself.\n\nTraceability of Feature Scores:\n- Unusually Predictable Wording: Contribution +8.844 to the classifier logit. The words follow a highly expected sequence calculated by a language model, indicating low token surprisal.\n- Low Sentence-Length Variation: Contribution +4.824 to the classifier logit. The length of this sentence is extremely close to the essay's average sentence length, pointing to a uniform cadence.",
        "interpretation": "Statistical Interpretations & Caveats:\n\n\u2022 Unusually Predictable Wording Warning:\n  - Why it contributed: Generative AI models are trained to maximize probability, which inherently produces sequences of words that are highly predictable and lack spelling/grammatical surprise.\n  - CAVEAT: Concise human sentences, quotes, and writing from non-native English (ESL) speakers using clean, simple grammatical structures can naturally display low perplexity.\n\u2022 Low Sentence-Length Variation Warning:\n  - Why it contributed: Humans naturally vary their writing tempo (called burstiness), mixing very short and very long sentences. AI models tend to produce uniform sentence lengths, creating a repetitive structural rhythm.\n  - CAVEAT: Writers aiming for a highly standardized, technical, or punchy consistent style will naturally exhibit low sentence-length variation."
      }
    },
    {
      "id": "s-3",
      "sentence": "I studied hard because my parents told me that learning is key for good future.",
      "start_idx": 105,
      "end_idx": 184,
      "probability": 0.0,
      "is_flagged": false,
      "metrics": {
        "perplexity": 137.34,
        "perplexity_explanation": "Entropy score indicating high surprise word transitions.",
        "sentence_length": 15,
        "rhythm_deviation": 5.2,
        "vocabulary_score": 1.0
      },
      "evidence": null
    },
    {
      "id": "s-4",
      "sentence": "Every day after high school, I went to local library to read books about biology.",
      "start_idx": 185,
      "end_idx": 266,
      "probability": 0.039,
      "is_flagged": false,
      "metrics": {
        "perplexity": 37.88,
        "perplexity_explanation": "Entropy score indicating low surprise word transitions.",
        "sentence_length": 15,
        "rhythm_deviation": 5.2,
        "vocabulary_score": 0.93
      },
      "evidence": null
    },
    {
      "id": "s-5",
      "sentence": "Biology is very interesting science.",
      "start_idx": 267,
      "end_idx": 303,
      "probability": 0.0,
      "is_flagged": false,
      "metrics": {
        "perplexity": 403.19,
        "perplexity_explanation": "Entropy score indicating high surprise word transitions.",
        "sentence_length": 5,
        "rhythm_deviation": 4.8,
        "vocabulary_score": 1.0
      },
      "evidence": null
    },
    {
      "id": "s-6",
      "sentence": "It shows how living things survive.",
      "start_idx": 304,
      "end_idx": 339,
      "probability": 0.0,
      "is_flagged": false,
      "metrics": {
        "perplexity": 730.96,
        "perplexity_explanation": "Entropy score indicating high surprise word transitions.",
        "sentence_length": 6,
        "rhythm_deviation": 3.8,
        "vocabulary_score": 1.0
      },
      "evidence": null
    },
    {
      "id": "s-7",
      "sentence": "Sometimes, English is difficult for me to write perfectly.",
      "start_idx": 340,
      "end_idx": 398,
      "probability": 0.956,
      "is_flagged": true,
      "metrics": {
        "perplexity": 82.51,
        "perplexity_explanation": "Entropy score indicating high surprise word transitions.",
        "sentence_length": 9,
        "rhythm_deviation": 0.8,
        "vocabulary_score": 1.0
      },
      "evidence": {
        "signal": "Unusually Predictable Wording + Low Sentence-Length Variation",
        "evidence_text": "\u2022 Unusually Predictable Wording: Perplexity: 82.5 (Threshold: < 247.4, human baseline typically > 247.4) (Logit contribution: +7.065)\n\u2022 Low Sentence-Length Variation: Sentence length: 9 words vs. Essay average: 9.8 words (Deviation: 0.80) (Logit contribution: +4.293)",
        "explanation": "Flagged because the measured signals are unusual relative to the reference data (combined classification probability of 95.6% exceeds the reference threshold of 49%). This is not a definitive proof of AI generation. Detection is probabilistic and cannot reliably establish authorship by itself.\n\nTraceability of Feature Scores:\n- Unusually Predictable Wording: Contribution +7.065 to the classifier logit. The words follow a highly expected sequence calculated by a language model, indicating low token surprisal.\n- Low Sentence-Length Variation: Contribution +4.293 to the classifier logit. The length of this sentence is extremely close to the essay's average sentence length, pointing to a uniform cadence.",
        "interpretation": "Statistical Interpretations & Caveats:\n\n\u2022 Unusually Predictable Wording Warning:\n  - Why it contributed: Generative AI models are trained to maximize probability, which inherently produces sequences of words that are highly predictable and lack spelling/grammatical surprise.\n  - CAVEAT: Concise human sentences, quotes, and writing from non-native English (ESL) speakers using clean, simple grammatical structures can naturally display low perplexity.\n\u2022 Low Sentence-Length Variation Warning:\n  - Why it contributed: Humans naturally vary their writing tempo (called burstiness), mixing very short and very long sentences. AI models tend to produce uniform sentence lengths, creating a repetitive structural rhythm.\n  - CAVEAT: Writers aiming for a highly standardized, technical, or punchy consistent style will naturally exhibit low sentence-length variation."
      }
    },
    {
      "id": "s-8",
      "sentence": "However, I want to learn more in your college.",
      "start_idx": 399,
      "end_idx": 445,
      "probability": 0.109,
      "is_flagged": false,
      "metrics": {
        "perplexity": 68.91,
        "perplexity_explanation": "Entropy score indicating high surprise word transitions.",
        "sentence_length": 9,
        "rhythm_deviation": 0.8,
        "vocabulary_score": 1.0
      },
      "evidence": null
    },
    {
      "id": "s-9",
      "sentence": "I want to become doctor and help poor children in my city.",
      "start_idx": 446,
      "end_idx": 504,
      "probability": 0.002,
      "is_flagged": false,
      "metrics": {
        "perplexity": 121.79,
        "perplexity_explanation": "Entropy score indicating high surprise word transitions.",
        "sentence_length": 12,
        "rhythm_deviation": 2.2,
        "vocabulary_score": 1.0
      },
      "evidence": null
    },
    {
      "id": "s-10",
      "sentence": "I hope you will accept my application.",
      "start_idx": 505,
      "end_idx": 543,
      "probability": 0.075,
      "is_flagged": false,
      "metrics": {
        "perplexity": 80.62,
        "perplexity_explanation": "Entropy score indicating high surprise word transitions.",
        "sentence_length": 7,
        "rhythm_deviation": 2.8,
        "vocabulary_score": 1.0
      },
      "evidence": null
    }
  ],
  "is_fixture": true,
  "is_neural": true
};

export const getFixtureForText = (text: string): AnalysisResult | null => {
  const clean = text.trim();
  if (clean.includes("grandfather always carried")) {
    return humanEssayFixture;
  }
  if (clean.includes("Throughout my academic journey")) {
    return aiEssayFixture;
  }
  if (clean.includes("explain my life in my home country")) {
    return eslEssayFixture;
  }
  return null;
};
