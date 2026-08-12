import React, { useState } from 'react';
import type { AnalysisResult, SentenceAnalysis } from '../types';
import { humanEssayFixture, aiEssayFixture, eslEssayFixture } from '../fixtures';

export const DetectorUI: React.FC = () => {
  const [essayText, setEssayText] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [selectedSentence, setSelectedSentence] = useState<SentenceAnalysis | null>(null);

  // Perform essay analysis using the real detection pipeline
  const runAnalysis = async (text: string) => {
    const sanitizedText = (text || '').trim();
    if (!sanitizedText) {
      setError("Please paste an essay before analyzing.");
      return;
    }

    const wordCount = sanitizedText.split(/\s+/).length;
    if (wordCount < 15) {
      setError(`Essay is too short for reliable statistical analysis (${wordCount} words). Minimum 15 words required.`);
      return;
    }

    if (wordCount > 10000) {
      setError(`Essay exceeds the maximum length (${wordCount} words). Maximum 10,000 words allowed to ensure timely analysis.`);
      return;
    }

    setLoading(true);
    setError(null);
    setSelectedSentence(null);
    setResult(null);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch('http://localhost:8000/api/detect', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: sanitizedText }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        const data: AnalysisResult = await response.json();
        setResult(data);
        const firstFlagged = data.sentences.find(s => s.is_flagged);
        setSelectedSentence(firstFlagged || data.sentences[0] || null);
      } else {
        let errorDetail = "The analysis engine encountered an unexpected error.";
        try {
          const errData = await response.json();
          errorDetail = errData.detail || errData.error || errorDetail;
        } catch {}
        setError(errorDetail);
      }
    } catch (err: any) {
      clearTimeout(timeoutId);
      if (err.name === 'AbortError') {
        setError("The analysis request timed out. The local language model took too long to analyze the essay. Please try a shorter passage or try again.");
      } else {
        setError("Cannot connect to the VeriWrite Analysis Server. Please verify the backend is running locally on port 8000 and try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = () => {
    runAnalysis(essayText);
  };

  // Load a developer fixture and run it through the real detection pipeline
  const loadFixture = (type: 'human' | 'ai' | 'esl') => {
    let text = '';
    if (type === 'human') text = humanEssayFixture.text;
    else if (type === 'ai') text = aiEssayFixture.text;
    else text = eslEssayFixture.text;

    setEssayText(text);
    runAnalysis(text);
  };

  const handleReset = () => {
    setEssayText('');
    setResult(null);
    setSelectedSentence(null);
    setError(null);
  };

  return (
    <div className="detector-container">
      <header className="detector-header">
        <div className="logo-group">
          <div className="logo-icon">▲</div>
          <h1>VeriWrite <span className="badge">Admissions AI Detector</span></h1>
        </div>
        <p className="subtitle">
          An evidence-based statistical analyzer built to evaluate style, vocabulary variance, and rhythm in college application essays.
        </p>
      </header>

      {/* Overview / Method Explanation */}
      <section className="intro-banner">
        <h3>How it Works</h3>
        <p>
          VeriWrite is <strong>not</strong> a simple LLM query wrapper. It does not ask another AI for a binary verdict. Instead, it extracts measurable text signals—such as sentence-by-sentence predictability (perplexity), variation in writing flow (burstiness), vocabulary diversity, and structural rhythm—and feeds them into an offline classifier. Every flag is mapped to statistical evidence you can audit.
        </p>
      </section>

      {/* Error Message */}
      {error && (
        <div className="alert alert-error">
          <strong>Validation Error:</strong> {error}
        </div>
      )}

      {/* Main Workspace */}
      <main className="workspace-grid">
        {/* Input Panel / Editor */}
        {!result && (
          <div className="panel input-panel">
            <div className="panel-header">
              <h2>Admissions Essay Input</h2>
              <div className="fixture-selector">
                <span>Load Demo:</span>
                <button type="button" className="btn btn-sm btn-outline" onClick={() => loadFixture('human')}>Human Narrative</button>
                <button type="button" className="btn btn-sm btn-outline" onClick={() => loadFixture('ai')}>AI Generated</button>
                <button type="button" className="btn btn-sm btn-outline" onClick={() => loadFixture('esl')}>ESL Essay (Self-Written)</button>
              </div>
            </div>

            <div className="panel-body">
              <textarea
                className="essay-textarea"
                placeholder="Paste the student's admissions essay here... (Minimum 15 words)"
                value={essayText}
                onChange={(e) => setEssayText(e.target.value)}
                disabled={loading}
              />
            </div>

            <div className="panel-footer">
              <span className="word-count-indicator">
                Words: {essayText.trim() === '' ? 0 : essayText.trim().split(/\s+/).length}
              </span>
              <button
                className="btn btn-primary"
                onClick={handleAnalyze}
                disabled={loading || essayText.trim().length === 0}
              >
                {loading ? 'Running Statistical Extraction...' : 'Analyze Essay'}
              </button>
            </div>
          </div>
        )}

        {/* Loading State Overlay */}
        {loading && (
          <div className="panel loading-panel">
            <div className="spinner"></div>
            <h3>Analyzing Essay Mechanics</h3>
            <p>Segmenting passages, running token predictability models, and calculating rhythm distributions...</p>
          </div>
        )}

        {/* Analysis Results View */}
        {result && !loading && (
          <div className="results-container">
            
            {/* Header info */}
            <div className="results-banner">
              <div className="banner-info">
                <h2>Analysis Complete</h2>
                <p>
                  {result.is_neural === true ? (
                    <span className="badge badge-success">Neural Model Active (distilgpt2)</span>
                  ) : result.is_neural === false ? (
                    <span className="badge badge-warning">Statistical Fallback Mode</span>
                  ) : (
                    <span className="badge badge-info">Using Preset Development Fixture</span>
                  )}
                </p>
              </div>
              <button className="btn btn-secondary" onClick={handleReset}>Analyze New Essay</button>
            </div>
 
            {/* Neural offline warning banner */}
            {result.is_neural === false && (
              <div className="alert alert-warning" style={{ margin: '1rem 0', display: 'flex', gap: '0.75rem', alignItems: 'center', borderRadius: 'var(--radius-md)' }}>
                <span style={{ fontSize: '1.2rem' }}>⚠️</span>
                <div>
                  <strong>Model Offline:</strong> The neural perplexity instrument (distilgpt2) could not be loaded. VeriWrite has automatically transitioned to statistical fallback mode, calculating predictability markers using common English word frequency datasets.
                </div>
              </div>
            )}

            {/* General Authorship Disclaimer Alert */}
            <div className="alert alert-info" style={{ margin: '1rem 0 1.5rem 0', display: 'flex', gap: '0.75rem', alignItems: 'center', borderRadius: 'var(--radius-md)' }}>
              <span style={{ fontSize: '1.2rem' }}>ℹ️</span>
              <div>
                <strong>Disclaimer:</strong> Detection is probabilistic and cannot reliably establish authorship by itself. Do not use flagged markers as direct accusations of AI usage.
              </div>
            </div>

            {/* Results Grid split */}
            <div className="results-grid">
              
              {/* Highlighted text viewer */}
              <div className="panel text-viewer-panel">
                <div className="panel-header">
                  <h3>Essay Sentences</h3>
                  <span className="help-text">Click highlighted sentences to view evidence logs</span>
                </div>
                <div className="panel-body essay-render-container">
                  {result.sentences.map((sent) => {
                    const isSelected = selectedSentence?.id === sent.id;
                    const highlightClass = sent.is_flagged 
                      ? `sentence-highlight severity-${Math.min(9, Math.floor(sent.probability * 10))}` 
                      : 'sentence-natural';
                    const selectedClass = isSelected ? 'sentence-selected' : '';

                    return (
                      <span
                        key={sent.id}
                        className={`${highlightClass} ${selectedClass}`}
                        onClick={() => setSelectedSentence(sent)}
                      >
                        {sent.sentence}{' '}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Statistics & Evidence sidebar */}
              <div className="sidebar-panels">
                
                {/* Aggregate Summary Panel (NOT a single primary percentage) */}
                <div className="panel stats-panel">
                  <div className="panel-header">
                    <h3>Writing Profile</h3>
                  </div>
                  <div className="panel-body">
                    <div className="stat-row">
                      <span className="stat-label">Total Sentences</span>
                      <span className="stat-val">{result.overall_stats.total_sentences}</span>
                    </div>
                    <div className="stat-row">
                      <span className="stat-label">Flagged Predictable Sentences</span>
                      <span className="stat-val flagged">{result.overall_stats.flagged_sentences}</span>
                    </div>
                    
                    <div className="stat-divider"></div>
                    
                    <div className="rhythm-metric">
                      <div className="metric-header">
                        <h4>Sentence Rhythm (Burstiness)</h4>
                        <span className="metric-val">{result.overall_stats.sentence_length_variance > 25 ? 'High (Natural)' : 'Low (Robotic)'}</span>
                      </div>
                      <div className="progress-bar-container">
                        <div 
                          className={`progress-bar ${result.overall_stats.sentence_length_variance > 25 ? 'bg-success' : 'bg-warning'}`} 
                          style={{ width: `${Math.min(100, result.overall_stats.sentence_length_variance * 2)}%` }}
                        ></div>
                      </div>
                      <p className="metric-desc">
                        Humans write with irregular sentence lengths. AI generation tends to produce uniform sentence lengths (flat burstiness).
                      </p>
                    </div>

                    <div className="rhythm-metric">
                      <div className="metric-header">
                        <h4>Vocabulary Variance</h4>
                        <span className="metric-val">{result.overall_stats.average_perplexity > 100 ? 'Diverse' : 'Highly Repetitive'}</span>
                      </div>
                      <div className="progress-bar-container">
                        <div 
                          className={`progress-bar ${result.overall_stats.average_perplexity > 100 ? 'bg-success' : 'bg-warning'}`}
                          style={{ width: `${Math.min(100, result.overall_stats.average_perplexity / 2.5)}%` }}
                        ></div>
                      </div>
                      <p className="metric-desc">
                        Average text perplexity score. Lower values indicate highly predictable, cliché-dense writing.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Evidence breakdown for the selected sentence */}
                {selectedSentence && (
                  <div className="panel evidence-panel">
                    <div className="panel-header">
                      <h3>Audit Logs</h3>
                      <span className="sentence-id-badge">Sentence #{selectedSentence.id.replace('s-', '').replace('mock-', '')}</span>
                    </div>
                    <div className="panel-body">
                      {/* 1. Passage Text */}
                      <div className="evidence-section" style={{ marginBottom: '1.25rem' }}>
                        <h5 style={{ color: 'var(--primary)', marginBottom: '0.5rem', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Passage Text</h5>
                        <blockquote className="selected-sentence-text" style={{ fontStyle: 'italic', background: 'rgba(255,255,255,0.02)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', borderLeft: '3px solid var(--primary)' }}>
                          "{selectedSentence.sentence}"
                        </blockquote>
                      </div>

                      {/* 2. Flag Strength */}
                      <div className="confidence-indicator" style={{ marginBottom: '1.25rem' }}>
                        <span style={{ fontWeight: '600' }}>Flag Strength:</span>
                        <span className={`confidence-val ${selectedSentence.is_flagged ? 'flagged' : 'natural'}`} style={{ marginLeft: '0.5rem', fontWeight: 'bold' }}>
                          {(selectedSentence.probability * 100).toFixed(0)}% (Unusual relative to reference data)
                        </span>
                      </div>

                      {/* 4. Measured Signals */}
                      <div className="evidence-section" style={{ marginBottom: '1.25rem' }}>
                        <h5 style={{ color: 'var(--primary)', marginBottom: '0.5rem', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Measured Signals</h5>
                        <div className="evidence-metrics-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
                          <div className="metric-card" style={{ background: 'rgba(255,255,255,0.03)', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)' }}>
                            <span className="card-lbl" style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>Perplexity</span>
                            <span className="card-val" style={{ fontWeight: '600', fontSize: '1.1rem' }}>{selectedSentence.metrics.perplexity}</span>
                          </div>
                          <div className="metric-card" style={{ background: 'rgba(255,255,255,0.03)', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)' }}>
                            <span className="card-lbl" style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>Sentence Length</span>
                            <span className="card-val" style={{ fontWeight: '600', fontSize: '1.1rem' }}>{selectedSentence.metrics.sentence_length} words</span>
                          </div>
                          <div className="metric-card" style={{ background: 'rgba(255,255,255,0.03)', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)' }}>
                            <span className="card-lbl" style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>Lexical Diversity</span>
                            <span className="card-val" style={{ fontWeight: '600', fontSize: '1.1rem' }}>{(selectedSentence.metrics.vocabulary_score * 100).toFixed(0)}%</span>
                          </div>
                          <div className="metric-card" style={{ background: 'rgba(255,255,255,0.03)', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)' }}>
                            <span className="card-lbl" style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>Rhythm Deviation</span>
                            <span className="card-val" style={{ fontWeight: '600', fontSize: '1.1rem' }}>{selectedSentence.metrics.rhythm_deviation} words</span>
                          </div>
                        </div>
                        <div className="metric-explanation" style={{ marginTop: '0.75rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                          <strong>Feature Analysis:</strong> {selectedSentence.metrics.perplexity_explanation}
                        </div>
                      </div>

                      {/* 3, 5, 6. Evidence, Explanation, and Limitations */}
                      {selectedSentence.is_flagged && selectedSentence.evidence && (
                        <div className="evidence-explanation-box" style={{ background: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239, 68, 68, 0.15)', borderRadius: 'var(--radius-md)', padding: '1rem', marginTop: '1rem' }}>
                          <div className="evidence-title" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '1rem' }}>
                            <span className="alert-icon">⚠️</span>
                            <strong style={{ color: 'var(--danger)' }}>Flagged Signal: {selectedSentence.evidence.signal}</strong>
                          </div>
                          
                          <div className="evidence-section" style={{ marginBottom: '1rem' }}>
                            <h5 style={{ fontSize: '0.8rem', color: 'var(--text-main)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Concrete Evidence</h5>
                            <code style={{ whiteSpace: 'pre-wrap', display: 'block', background: 'rgba(0,0,0,0.2)', padding: '0.5rem', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem', fontFamily: 'monospace' }}>
                              {selectedSentence.evidence.evidence_text}
                            </code>
                          </div>

                          <div className="evidence-section" style={{ marginBottom: '1rem' }}>
                            <h5 style={{ fontSize: '0.8rem', color: 'var(--text-main)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Explanation</h5>
                            <p style={{ whiteSpace: 'pre-wrap', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                              {selectedSentence.evidence.explanation}
                            </p>
                          </div>

                          <div className="evidence-section">
                            <h5 style={{ fontSize: '0.8rem', color: 'var(--text-main)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Statistical Interpretation & Limitations</h5>
                            <p className="interpretation-text" style={{ whiteSpace: 'pre-wrap', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                              {selectedSentence.evidence.interpretation}
                            </p>
                          </div>
                        </div>
                      )}

                      {!selectedSentence.is_flagged && (
                        <div className="evidence-success-box" style={{ background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.15)', borderRadius: 'var(--radius-md)', padding: '1rem', marginTop: '1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                          <span className="success-icon" style={{ color: 'var(--success)', fontWeight: 'bold' }}>✓</span>
                          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                            No AI signatures found. The sentence contains normal structural variability and vocabulary richness.
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

              </div>
            </div>

            {/* ESL / Disclaimers Footer */}
            <footer className="analysis-disclaimer">
              <div className="disclaimer-grid">
                <div className="disclaimer-col">
                  <h4>Second-Language (ESL) Bias Statement</h4>
                  <p>
                    <strong>Important:</strong> Non-native English writers often exhibit writing characteristics (such as simpler structures and common vocabulary sets) that mimic the low-entropy structures generated by large language models. The detector reports two false-positive profiles:
                  </p>
                  <ul>
                    <li>Native Speakers False Positive Rate: ~12.2%</li>
                    <li>ESL Speakers False Positive Rate: ~21.1%</li>
                  </ul>
                  <p className="warning-note">
                    Do not use flags in this detector as absolute proof of AI usage. Always conduct an interview or review past writing samples for verification.
                  </p>
                </div>
                <div className="disclaimer-col">
                  <h4>Detector Limitations & Disclaimers</h4>
                  <p>
                    This tool runs statistical audits for patterns. A student polishing their human-written essay (using spelling tools, grammar corrections, or simple prompt rewrites) may produce isolated low-perplexity sentences that trigger flags. Honest accuracy in our benchmark admissions dataset is:
                  </p>
                  <ul>
                    <li>Balanced Test Sentence Accuracy: 83.3%</li>
                    <li>Validation Split Size: 2 admissions essays (1 AI, 1 Human)</li>
                  </ul>
                  <p>
                    <em>No data is stored or logged. Your essay content is checked locally in the session.</em>
                  </p>
                </div>
              </div>
            </footer>

          </div>
        )}
      </main>
    </div>
  );
};
