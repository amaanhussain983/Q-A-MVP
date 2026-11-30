import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Bot, CheckCircle2, ChevronRight, Lock, RotateCcw, XCircle } from 'lucide-react';
import { CERTIFICATIONS } from '../../data/certifications';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { CircularProgress } from '../../components/common/CircularProgress';
import '../../components/certification/certification.css';

export function AssessmentResultPage() {
  const { certId, moduleId } = useParams();
  const navigate = useNavigate();
  const { certProgress, openAiAssistant } = useApp();

  const cert = CERTIFICATIONS.find((c) => c.id === certId) || CERTIFICATIONS[0];
  const mod = cert.modules.find((m) => m.id === moduleId) || cert.modules[0];
  const modProgress = certProgress[cert.id]?.[mod.id];
  const attempt = modProgress?.lastAttempt;

  if (!attempt) {
    return (
      <div className="page-container">
        <div className="card" style={{ maxWidth: 520, margin: '24px auto', textAlign: 'center' }}>
          <h1 className="page-title" style={{ marginBottom: 8 }}>
            No Assessment Attempt Yet
          </h1>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: 16 }}>
            Complete the assessment for Module {mod.order}: {mod.title} to see your score and answer explanations.
          </p>
          <Button
            variant="primary"
            onClick={() => navigate(`/certifications/${cert.id}/modules/${mod.id}/assessment`)}
          >
            Start Assessment
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to={`/certifications/${cert.id}`} className="breadcrumb-link">
          {cert.code}
        </Link>
        <ChevronRight size={13} />
        <Link
          to={`/certifications/${cert.id}/modules/${mod.id}`}
          className="breadcrumb-link"
        >
          Module {mod.order}: {mod.title}
        </Link>
        <ChevronRight size={13} />
        <span>Result</span>
      </nav>

      <div className="page-header">
        <h1 className="page-title">Module {mod.order} · Result</h1>
        <Button variant="outline" size="sm" onClick={() => navigate(`/certifications/${cert.id}`)}>
          Back to Module List
        </Button>
      </div>

      <div className="result-layout">
        <aside className="card result-summary-card">
          <CircularProgress value={attempt.score} passed={attempt.passed} />

          <div>
            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: attempt.passed ? 'var(--color-success-text)' : 'var(--color-danger-text)'
              }}
            >
              {attempt.passed ? 'Passed' : 'Failed · Needs Review'}
            </div>
            <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 4 }}>
              {attempt.correctCount} of {attempt.total} correct (Pass mark: {cert.passScore}%)
            </div>
          </div>

          {attempt.passed ? (
            <div className="alert alert-success" style={{ marginBottom: 0, width: '100%', textAlign: 'left' }}>
              <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>
                {attempt.nextModuleTitle
                  ? `Module ${mod.order + 1} (${attempt.nextModuleTitle}) unlocked!`
                  : 'All modules in this certification are now completed!'}
              </span>
            </div>
          ) : (
            <div className="alert alert-warning" style={{ marginBottom: 0, width: '100%', textAlign: 'left' }}>
              <Lock size={16} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>
                Score {cert.passScore}% or higher to unlock the next module. Next module remains locked.
              </span>
            </div>
          )}

          {attempt.passed && attempt.nextModuleId && (
            <Button
              variant="dark"
              block
              onClick={() =>
                navigate(`/certifications/${cert.id}/modules/${attempt.nextModuleId}`)
              }
            >
              Next module
            </Button>
          )}

          {!attempt.passed && (
            <Button
              variant="primary"
              block
              onClick={() =>
                openAiAssistant({
                  title: `${cert.code} · Module ${mod.order}: ${mod.title}`,
                  topic: mod.title,
                  mode: 'assessment'
                })
              }
            >
              <Bot size={14} />
              Ask AI Agent for Help
            </Button>
          )}

          <Button
            variant="outline"
            block
            onClick={() => navigate(`/certifications/${cert.id}/modules/${mod.id}/assessment`)}
          >
            <RotateCcw size={14} />
            Retry assessment
          </Button>
        </aside>

        <section>
          <h2 className="section-title">Review answers</h2>
          <div className="review-answer-list">
            {attempt.breakdown.map((item) => (
              <div key={item.id} className="review-answer-item">
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    marginBottom: 8
                  }}
                >
                  <Badge variant={item.isCorrect ? 'success' : 'danger'}>
                    {item.isCorrect ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                    Q{item.number} · {item.isCorrect ? 'Correct' : 'Incorrect'}
                  </Badge>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      openAiAssistant({
                        title: item.question,
                        topic: mod.title,
                        mode: 'assessment'
                      })
                    }
                  >
                    <Bot size={13} />
                    Explain with AI
                  </Button>
                </div>

                <div style={{ fontWeight: 700, marginBottom: 6 }}>{item.question}</div>

                <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginBottom: 4 }}>
                  Your answer:{' '}
                  <strong style={{ color: item.isCorrect ? 'var(--color-success-text)' : 'var(--color-danger-text)' }}>
                    {typeof item.userAnswerIndex === 'number'
                      ? item.options[item.userAnswerIndex]
                      : 'Not answered'}
                  </strong>
                </div>

                {!item.isCorrect && (
                  <div style={{ fontSize: 11, color: 'var(--color-success-text)', marginBottom: 6 }}>
                    Correct answer: <strong>{item.options[item.correctIndex]}</strong>
                  </div>
                )}

                <div
                  style={{
                    marginTop: 8,
                    padding: '8px 10px',
                    backgroundColor: 'var(--color-surface)',
                    borderRadius: 'var(--radius-default)',
                    fontSize: 11
                  }}
                >
                  <strong>Explanation:</strong> {item.explanation}
                </div>
              </div>
            ))}
          </div>

          {!attempt.passed && (
            <div className="alert alert-info" style={{ marginTop: 14 }}>
              Below {cert.passScore}%? Review each explanation above, ask the AI assistant, then retake the quiz.
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
