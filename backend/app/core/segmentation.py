import re
from typing import List, Dict, Any

try:
    import nltk
    # Lazy download punkt tokenizer data
    try:
        nltk.data.find('tokenizers/punkt')
    except LookupError:
        nltk.download('punkt', quiet=True)
    from nltk.tokenize import sent_tokenize
except ImportError:
    sent_tokenize = None

def segment_text(text: str) -> List[Dict[str, Any]]:
    """
    Segments the essay into sentences and finds their precise character bounds.
    """
    if not text:
        return []
        
    sentences: List[str] = []
    
    if sent_tokenize:
        try:
            sentences = sent_tokenize(text)
        except Exception:
            sentences = fallback_segment(text)
    else:
        sentences = fallback_segment(text)
        
    results = []
    current_search_idx = 0
    
    for i, sent in enumerate(sentences):
        # Clean sentence
        sent_clean = sent.strip()
        if not sent_clean:
            continue
            
        # Find start and end indices in the original text
        start_idx = text.find(sent_clean, current_search_idx)
        if start_idx == -1:
            # Fallback search from beginning if text structure got shifted
            start_idx = text.find(sent_clean)
            
        if start_idx != -1:
            end_idx = start_idx + len(sent_clean)
            current_search_idx = end_idx
        else:
            # Fallback bounds if not found (unlikely)
            start_idx = 0
            end_idx = 0
            
        results.append({
            "id": f"s-{i+1}",
            "sentence": sent_clean,
            "start_idx": start_idx,
            "end_idx": end_idx
        })
        
    return results

def fallback_segment(text: str) -> List[str]:
    """
    Splits text by typical sentence terminals (. ! ?) with lookbehind/lookahead.
    """
    # Split sentences while keeping terminals
    pattern = r'(?<=[.!?])\s+'
    splits = re.split(pattern, text)
    return [s.strip() for s in splits if s.strip()]
