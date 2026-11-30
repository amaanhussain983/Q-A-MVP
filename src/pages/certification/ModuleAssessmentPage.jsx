import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ChevronRight, Clock } from 'lucide-react';
import { CERTIFICATIONS } from '../../data/certifications';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/common/Button';
import { ProgressBar } from '../../components/common/ProgressBar';
import '../../components/certification/certification.css';

export function ModuleAssessmentPage() {
  const { certId, moduleId } = useParams();
  const navigate = useNavigate();
  const { submitModuleAssessment } = useApp();

  const cert = CERTIFICATIONS.find((c) => c.id === certId) || CERTIFICATIONS[0];
  const mod = cert.modules.find((m) => m.id === moduleId) || cert.modules[0];
  const questions = mod.questions;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(questions.length * 90);
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    setCurrentIndex(0);
    setAnswers({});
    setSecondsLeft(questions.length * 90);
  }, [cert.id, mod.id, questions.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const currentQuestion = questions[currentIndex];
  const isLast = currentIndex === questions.length - 1;
  const answeredCount = Object.keys(answers).length;
  const progressPct = Math.round(((currentIndex + 1) / questions.length) * 100);

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const handleSelectOption = (optionIndex) => {
    setValidationError('');
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex
    }));
  };

  const handleSubmit = () => {
    if (answeredCount < questions.length) {
      setValidationError(
        `Please answer all questions before submitting (${answeredCount} of ${questions.length} answered).`
      );
      return;
    }
    submitModuleAssessment(cert.id, mod.id, answers);
    navigate(`/certifications/${cert.id}/modules/${mod.id}/result`);
  };

  return (
    <div className="page-container">
      <div className="assessment-shell">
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
          <span>Assessment</span>
        </nav>

        <div className="card">
          <div className="assessment-meta-row">
            <span>
              Module {mod.order} · Question {currentIndex + 1} of {questions.length}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--color-text-muted)' }}>
              <Clock size={14} />
              {formatTime(secondsLeft)}
            </span>
          </div>

          <ProgressBar
            value={progressPct}
            ariaLabel={`Question ${currentIndex + 1} of ${questions.length}`}
          />

          <div style={{ marginTop: 20 }}>
            <h1 className="page-title" style={{ fontSize: 17, marginBottom: 6 }}>
              {currentQuestion.question}
            </h1>
            <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>Select one</span>

            <div className="option-list" role="radiogroup" aria-label={currentQuestion.question}>
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = answers[currentQuestion.id] === idx;
                return (
                  <label
                    key={idx}
                    className={`option-card ${isSelected ? 'option-card-selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name={`question-${currentQuestion.id}`}
                      checked={isSelected}
                      onChange={() => handleSelectOption(idx)}
                    />
                    <span>{opt}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {validationError && (
            <div className="alert alert-warning" style={{ marginBottom: 14 }}>
              {validationError}
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
            <Button
              variant="outline"
              disabled={currentIndex === 0}
              onClick={() => {
                setValidationError('');
                setCurrentIndex((i) => Math.max(0, i - 1));
              }}
            >
              Previous
            </Button>

            <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
              {answeredCount}/{questions.length} answered
            </div>

            {!isLast ? (
              <Button
                variant="dark"
                onClick={() => {
                  setValidationError('');
                  setCurrentIndex((i) => Math.min(questions.length - 1, i + 1));
                }}
              >
                Next
              </Button>
            ) : (
              <Button variant="primary" onClick={handleSubmit}>
                Submit Assessment
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
