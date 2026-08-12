import unittest
import sys
import os

# Adjust paths to load local packages
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from app.core.segmentation import segment_text
from app.core.features import FeatureExtractor
from app.instrument.gpt2_logprobs import GPT2ProbabilityInstrument
from app.core.detector import EssayDetector

class TestEssayDetector(unittest.TestCase):
    def setUp(self):
        # Initialize dependencies
        self.instrument = GPT2ProbabilityInstrument(model_name="distilgpt2")
        self.extractor = FeatureExtractor(self.instrument)
        self.detector = EssayDetector()

    def test_segmentation(self):
        text = "This is the first sentence. And here is the second sentence! Could this be a third?"
        sents = segment_text(text)
        
        self.assertEqual(len(sents), 3)
        self.assertEqual(sents[0]["sentence"], "This is the first sentence.")
        self.assertEqual(sents[1]["sentence"], "And here is the second sentence!")
        self.assertEqual(sents[0]["id"], "s-1")
        self.assertGreater(sents[1]["start_idx"], sents[0]["end_idx"])

    def test_feature_extraction(self):
        sentence = "Furthermore, this tapestry demonstrates a crucial role in today's digital age."
        # Average length is 10
        features, evidence = self.extractor.extract_sentence_features(sentence, essay_avg_len=10.0)
        
        # Should detect clichés
        self.assertGreater(features["cliche_count"], 0)
        self.assertIsNotNone(evidence)
        self.assertIn("Formulaic AI Clichés", evidence["signal"])
        
        # Word length, lexical diversity
        self.assertGreater(features["avg_word_len"], 3.0)
        self.assertGreater(features["ttr"], 0.0)
        self.assertLessEqual(features["ttr"], 1.0)

    def test_score_calculation(self):
        # AI template sentence
        ai_sent_features = {
            "perplexity": 20.0,
            "ttr": 0.5,
            "avg_word_len": 5.2,
            "rhythm_dev": 1.0,
            "cliche_count": 2
        }
        
        # Natural human sentence features
        human_sent_features = {
            "perplexity": 180.0,
            "ttr": 0.95,
            "avg_word_len": 4.1,
            "rhythm_dev": 8.0,
            "cliche_count": 0
        }
        
        ai_prob = self.extractor.score_sentence(ai_sent_features)
        human_prob = self.extractor.score_sentence(human_sent_features)
        
        self.assertGreater(ai_prob, 0.65)
        self.assertLess(human_prob, 0.30)

    def test_detector_pipeline(self):
        text = "This is a simple human sentence. It has natural flow and does not contain artificial cliches."
        result = self.detector.analyze_essay(text)
        
        self.assertEqual(result.overall_stats.total_sentences, 2)
        self.assertFalse(result.is_fixture)
        self.assertEqual(len(result.sentences), 2)
        for sent in result.sentences:
            self.assertIsNotNone(sent.metrics)

if __name__ == '__main__':
    unittest.main()
