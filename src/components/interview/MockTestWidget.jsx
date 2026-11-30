import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Bot, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { MOCK_TEST_BANK } from '../../data/mockTests';
import { TECHNOLOGIES } from '../../data/questions';
import { useApp } from '../../context/AppContext';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { CircularProgress } from '../common/CircularProgress';
import { ProgressBar } from '../common/ProgressBar';
import './interview.css';

export function MockTestWidget() {
  const { questions, recordMockTestResult } = useApp();
  const [selectedTech, setSelectedTech] = useState('All');
  const [phase, setPhase] = useState('setup'); // 'setup' | 'running' | 'analysis'
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [resultSummary, setResultSummary] = useState(null);

  const testQuestions = useMemo(() => {
    if (selectedTech === 'All') return MOCK_TEST_BANK;
    const filtered = MOCK_TEST_BANK.filter((q) => q.technology === selectedTech);
    return filtered.length > 0 ? filtered : MOCK_TEST_BANK;
  }, [selectedTech]);

  const startTest = () => {
    setAnswers({});
    setCurrentIdx(0);
    setResultSummary(null);
    setPhase('running');
  };

  const finishTest = () => {
    let correct = 0;
    const weakAreasMap = {};

    const breakdown = testQuestions.map((q) => {
      const chosen = answers[q.id];
      const isCorrect = chosen === q.correctIndex;
      if (isCorrect) {
        correct += 1;
      } else {
        weakAreasMap[q.weakArea] = (weakAreasMap[q.weakArea] || 0) + 1;
      }
      return { ...q, chosen, isCorrect };
    });

    const score = Math.round((correct / testQuestions.length) * 100);
    const weakAreas = Object.keys(weakAreasMap);

    const summary = {
      id: `mock-${Date.now()}`,
      technology: selectedTech,
      score,
      correct,
      total: testQuestions.length,
      weakAreas,
      breakdown,
      aiReview:
        score >= 80
          ? 'Strong interview readiness. Your responses show solid command of cloud and backend architecture fundamentals. Focus on explaining production trade-offs concisely.'
          : score >= 60
          ? 'Good foundation, with a few conceptual gaps highlighted under Weak Areas. Review the suggested explanations and practice 2–3 similar repository questions before your client panel.'
          : 'Needs focused revision. Prioritize the weak areas identified below and use the Ask AI study coach to walk through real-world scenarios step by step.'
    };

    setResultSummary(summary);
    recordMockTestResult({
      id: summary.id,
      technology: selectedTech,
      score,
      date: new Date().toLocaleDateString()
    });
    setPhase('analysis');
  };

  if (phase === 'setup') {
    return (
      <div className="card">
        <h2 className="section-title">Take Interview Mock Test</h2>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: 14 }}>
          Simulate a client technical screening and receive instant Score Analysis, Weak Areas,
          simulated AI Review, and recommended practice questions.
        </p>

        <div className="form-group" style={{ maxWidth: 320 }}>
          <label className="form-label" htmlFor="mock-tech-select">
            Focus Technology
          </label>
          <select
            id="mock-tech-select"
            className="form-control"
            value={selectedTech}
            onChange={(e) => setSelectedTech(e.target.value)}
          >
            <option value="All">All Domains ({MOCK_TEST_BANK.length} questions)</option>
            {TECHNOLOGIES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <Button variant="primary" onClick={startTest}>
          Start Mock Test ({testQuestions.length} Questions)
        </Button>
      </div>
    );
  }

  if (phase === 'running') {
    const q = testQuestions[currentIdx];
    const progressPct = Math.round(((currentIdx + 1) / testQuestions.length) * 100);

    return (
      <div className="card">
        <div className="assessment-meta-row">
          <span>
            Mock Test · Question {currentIdx + 1} of {testQuestions.length}
          </span>
          <Badge variant="neutral">
            {q.technology} · {q.level}
          </Badge>
        </div>
        <ProgressBar value={progressPct} ariaLabel="Mock test progress" />

        <div style={{ marginTop: 18 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>{q.question}</h3>
          <div className="option-list">
            {q.options.map((opt, idx) => {
              const selected = answers[q.id] === idx;
              return (
                <label
                  key={idx}
                  className={`option-card ${selected ? 'option-card-selected' : ''}`}
                >
                  <input
                    type="radio"
                    name={`mock-${q.id}`}
                    checked={selected}
                    onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                  />
                  <span>{opt}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
          <Button
            variant="outline"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
          >
            Previous
          </Button>
          {currentIdx < testQuestions.length - 1 ? (
            <Button variant="dark" onClick={() => setCurrentIdx((i) => i + 1)}>
              Next
            </Button>
          ) : (
            <Button variant="primary" onClick={finishTest}>
              Submit & Analyze Score
            </Button>
          )}
        </div>
      </div>
    );
  }

  const practiceSuggestions = questions
    .filter((q) => selectedTech === 'All' || q.technology === selectedTech)
    .slice(0, 3);

  return (
    <div className="mock-analysis-grid">
      <div className="card result-summary-card">
        <h2 className="section-title" style={{ marginBottom: 4 }}>
          Score Analysis
        </h2>
        <CircularProgress value={resultSummary.score} passed={resultSummary.score >= 70} />
        <div style={{ fontWeight: 700, fontSize: 14 }}>
          {resultSummary.correct} of {resultSummary.total} Correct
        </div>
        <Badge variant={resultSummary.score >= 70 ? 'success' : 'warning'}>
          {resultSummary.score >= 70 ? 'Interview Ready' : 'Needs Practice'}
        </Badge>
        <Button variant="outline" block onClick={startTest}>
          <RotateCcw size={14} />
          Retake Mock Test
        </Button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <Bot size={16} color="#86BC25" />
            <h2 className="section-title" style={{ marginBottom: 0 }}>
              AI Review (Simulated)
            </h2>
          </div>
          <p>{resultSummary.aiReview}</p>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <AlertTriangle size={16} color="#8a5a00" />
            <h2 className="section-title" style={{ marginBottom: 0 }}>
              Weak Areas
            </h2>
          </div>
          {resultSummary.weakAreas.length === 0 ? (
            <p style={{ color: 'var(--color-success-text)' }}>
              No weak areas detected in this mock test — great consistency across all domains!
            </p>
          ) : (
            <div className="chip-group">
              {resultSummary.weakAreas.map((area) => (
                <Badge key={area} variant="warning">
                  {area}
                </Badge>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h2 className="section-title">Practice Similar Questions</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {practiceSuggestions.map((pq) => (
              <Link key={pq.id} to={`/interview/question/${pq.id}`} className="similar-link-item">
                <span>{pq.question}</span>
                <Badge variant="neutral">{pq.level} · {pq.account}</Badge>
              </Link>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="section-title">Question Breakdown</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {resultSummary.breakdown.map((b, idx) => (
              <div
                key={b.id}
                style={{
                  padding: 10,
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-default)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                  {b.isCorrect ? (
                    <CheckCircle2 size={14} color="#3d6b0b" />
                  ) : (
                    <XCircle size={14} color="#b42318" />
                  )}
                  <strong>Q{idx + 1}: {b.question}</strong>
                </div>
                <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
                  Correct answer: <strong>{b.options[b.correctIndex]}</strong> — {b.explanation}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
