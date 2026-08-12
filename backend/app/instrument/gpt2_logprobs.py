import math
import logging
from typing import Tuple, Dict, List, Optional

logger = logging.getLogger(__name__)

# Fallback English word log probabilities dictionary (top common words based on Zipf ranking)
# Used if GPT-2 is unavailable to measure lexical predictability (surprisal).
COMMON_WORDS_LOGPROB: Dict[str, float] = {
    "the": -1.2, "be": -2.0, "to": -2.1, "of": -2.2, "and": -2.3, "a": -2.4, "in": -2.6, "that": -2.8,
    "have": -3.0, "i": -3.1, "it": -3.2, "for": -3.3, "not": -3.4, "on": -3.5, "with": -3.6, "he": -3.7,
    "as": -3.8, "you": -3.9, "do": -4.0, "at": -4.1, "this": -4.2, "but": -4.3, "his": -4.4, "by": -4.5,
    "from": -4.6, "they": -4.7, "we": -4.8, "say": -4.9, "her": -5.0, "she": -5.1, "or": -5.2, "an": -5.3,
    "will": -5.4, "my": -5.5, "one": -5.6, "all": -5.7, "would": -5.8, "there": -5.9, "their": -6.0,
    "what": -6.1, "so": -6.2, "up": -6.3, "out": -6.4, "if": -6.5, "about": -6.6, "who": -6.7, "get": -6.8,
    "which": -6.9, "go": -7.0, "me": -7.1, "furthermore": -5.5, "moreover": -5.8, "consequently": -6.2,
    "essential": -5.9, "passion": -6.0, "journey": -6.1, "academic": -5.8, "community": -5.4
}

class GPT2ProbabilityInstrument:
    """
    Instrument for extracting token-level log probabilities and sentence perplexity.
    """
    def __init__(self, model_name: str = "distilgpt2"):
        self.model_name = model_name
        self.model = None
        self.tokenizer = None
        self.is_neural = False
        
        # Try loading Hugging Face components
        try:
            import torch
            from transformers import GPT2LMHeadModel, GPT2Tokenizer
            
            logger.info(f"Loading local LM: {model_name}...")
            # Set local files only false to download if not present, but timeout/catch errors
            self.tokenizer = GPT2Tokenizer.from_pretrained(model_name, local_files_only=False)
            self.model = GPT2LMHeadModel.from_pretrained(model_name, local_files_only=False)
            
            # Put model in evaluation mode
            self.model.eval()
            
            # Disable gradients to speed up execution
            if torch.cuda.is_available():
                self.model = self.model.to("cuda")
                
            self.is_neural = True
            logger.info("Local GPT2 model loaded successfully.")
        except Exception as e:
            logger.warning(
                f"Could not load local transformer model '{model_name}' (offline or downloading failed). "
                f"Error: {e}. Falling back to statistical lexical predictability scoring."
            )
            self.model = None
            self.tokenizer = None
            self.is_neural = False

    def compute_perplexity(self, sentence: str) -> float:
        """
        Calculates the perplexity score of a given sentence.
        Low perplexity indicates high predictability (more likely AI-generated boilerplate).
        """
        if not sentence or not sentence.strip():
            return 999.0
            
        if self.is_neural and self.model and self.tokenizer:
            try:
                import torch
                inputs = self.tokenizer(sentence, return_tensors="pt")
                input_ids = inputs["input_ids"]
                
                # Move to GPU if model is on CUDA
                if next(self.model.parameters()).is_cuda:
                    input_ids = input_ids.to("cuda")
                    
                with torch.no_grad():
                    outputs = self.model(input_ids, labels=input_ids)
                    loss = outputs.loss
                    
                # Perplexity is the exponent of cross-entropy loss
                ppl = torch.exp(loss).item()
                
                # Handle edge cases
                if math.isnan(ppl) or math.isinf(ppl):
                    return 999.0
                return round(ppl, 2)
            except Exception as e:
                logger.error(f"Error computing neural perplexity: {e}")
                # Fall through to statistical mode if torch crashes
                
        # --- Fallback Lexical Predictability (Statistical) ---
        # Calculate surrogate perplexity using Zipf distribution weights on words.
        # AI writing overuses highly frequent common words, leading to a low score.
        words = [w.strip(".,!?;:()\"'").lower() for w in sentence.split()]
        if not words:
            return 999.0
            
        log_prob_sum = 0.0
        for word in words:
            # If word is in common list, retrieve its log probability
            # Otherwise assign a default low probability for rare/unique words (-9.0)
            log_prob = COMMON_WORDS_LOGPROB.get(word, -9.0)
            log_prob_sum += log_prob
            
        # Average negative log-likelihood surrogate
        avg_nll = - (log_prob_sum / len(words))
        
        # Exponential conversion to match a typical perplexity range [10, 300]
        surrogate_ppl = math.exp(avg_nll)
        
        # Scale to standard perplexity ranges for consistent UI reporting
        scaled_ppl = min(300.0, max(15.0, surrogate_ppl * 3.5))
        return round(scaled_ppl, 2)
