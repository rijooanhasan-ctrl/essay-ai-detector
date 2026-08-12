export interface SentenceMetrics {
  perplexity: number;
  perplexity_explanation: string;
  sentence_length: number;
  rhythm_deviation: number;
  vocabulary_score: number;
}

export interface SentenceEvidence {
  signal: string;
  evidence_text: string;
  explanation: string;
  interpretation: string;
}

export interface SentenceAnalysis {
  id: string;
  sentence: string;
  start_idx: number;
  end_idx: number;
  probability: number;
  is_flagged: boolean;
  metrics: SentenceMetrics;
  evidence?: SentenceEvidence | null;
}

export interface OverallStats {
  total_sentences: number;
  flagged_sentences: number;
  average_perplexity: number;
  perplexity_variance: number; // Burstiness metric
  sentence_length_variance: number; // Rhythm metric
}

export interface AnalysisResult {
  text: string;
  overall_stats: OverallStats;
  sentences: SentenceAnalysis[];
  is_fixture?: boolean;
  is_neural?: boolean;
}
