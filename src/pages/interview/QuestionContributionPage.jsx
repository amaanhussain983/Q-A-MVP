import React, { useState } from 'react';
import { CheckCircle2, Plus } from 'lucide-react';
import {
  CLIENT_ACCOUNTS,
  DIFFICULTIES,
  INTERVIEW_LEVELS,
  TECHNOLOGIES
} from '../../data/questions';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import '../../components/interview/interview.css';

function statusBadgeVariant(status) {
  if (status === 'Approved') return 'primary';
  if (status === 'Rejected') return 'danger';
  return 'warning';
}

export function QuestionContributionPage() {
  const { submissions, submitQuestion } = useApp();

  const [question, setQuestion] = useState('');
  const [technology, setTechnology] = useState(TECHNOLOGIES[2]); // Spring Boot
  const [account, setAccount] = useState(CLIENT_ACCOUNTS[1]); // MBRDI
  const [level, setLevel] = useState(INTERVIEW_LEVELS[3]); // L4
  const [difficulty, setDifficulty] = useState(DIFFICULTIES[1]); // Medium
  const [suggestedAnswer, setSuggestedAnswer] = useState('');
  const [tags, setTags] = useState('');
  const [error, setError] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (question.trim().length < 10) {
      setError('Please enter a clear interview question (at least 10 characters).');
      return;
    }

    const created = submitQuestion({
      question,
      technology,
      account,
      level,
      difficulty,
      suggestedAnswer,
      tags
    });

    setError('');
    setSubmittedNotice(created);
    setQuestion('');
    setSuggestedAnswer('');
    setTags('');
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Contribute a question</h1>
          <p className="page-subtitle">
            Share questions asked during recent client interviews. An admin reviews every submission before it joins the repository.
          </p>
        </div>
      </div>

      {submittedNotice && (
        <div className="alert alert-success" role="status">
          <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: 1 }} />
          <div>
            <strong>Submission received!</strong> "{submittedNotice.question}" is now marked{' '}
            <strong>Pending Approval</strong> in the Admin Review Queue.
          </div>
        </div>
      )}

      <Card style={{ marginBottom: 24 }}>
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="contrib-question">
              Question *
            </label>
            <input
              id="contrib-question"
              type="text"
              className="form-control"
              placeholder="Type the interview question asked by the client panel..."
              value={question}
              onChange={(e) => {
                setQuestion(e.target.value);
                setError('');
              }}
            />
            {error && <span className="form-error">{error}</span>}
          </div>

          <div className="contrib-grid-4">
            <div className="form-group">
              <label className="form-label" htmlFor="contrib-tech">
                Technology
              </label>
              <select
                id="contrib-tech"
                className="form-control"
                value={technology}
                onChange={(e) => setTechnology(e.target.value)}
              >
                {TECHNOLOGIES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="contrib-account">
                Account
              </label>
              <select
                id="contrib-account"
                className="form-control"
                value={account}
                onChange={(e) => setAccount(e.target.value)}
              >
                {CLIENT_ACCOUNTS.map((acc) => (
                  <option key={acc} value={acc}>
                    {acc}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="contrib-level">
                Interview Level
              </label>
              <select
                id="contrib-level"
                className="form-control"
                value={level}
                onChange={(e) => setLevel(e.target.value)}
              >
                {INTERVIEW_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="contrib-difficulty">
                Interview Difficulty Level
              </label>
              <select
                id="contrib-difficulty"
                className="form-control"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
              >
                {DIFFICULTIES.map((diff) => (
                  <option key={diff} value={diff}>
                    {diff}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="contrib-answer">
              Suggested answer (optional)
            </label>
            <textarea
              id="contrib-answer"
              className="form-control form-textarea"
              placeholder="Outline key points or the expected answer..."
              value={suggestedAnswer}
              onChange={(e) => setSuggestedAnswer(e.target.value)}
            />
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 12
            }}
          >
            <div className="form-group" style={{ flex: 1, minWidth: 240, marginBottom: 0 }}>
              <label className="form-label" htmlFor="contrib-tags">
                Tags
              </label>
              <input
                id="contrib-tags"
                type="text"
                className="form-control"
                placeholder="spring, rest, security"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
              />
            </div>

            <Button type="submit" variant="dark">
              Submit Question
            </Button>
          </div>

          <p style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 10 }}>
            An admin reviews every submission before it is published to the shared Question Repository.
          </p>
        </form>
      </Card>

      <div className="page-header" style={{ marginBottom: 12 }}>
        <h2 className="page-title" style={{ fontSize: 18 }}>
          My contributions
        </h2>
        <Button
          variant="dark"
          size="sm"
          onClick={() => document.getElementById('contrib-question')?.focus()}
        >
          <Plus size={13} />
          New
        </Button>
      </div>

      <Card compact>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Question</th>
                <th>Technology</th>
                <th>Account</th>
                <th>Level</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {submissions.map((sub) => (
                <tr key={sub.id}>
                  <td style={{ fontWeight: 600 }}>{sub.question}</td>
                  <td>{sub.technology}</td>
                  <td>{sub.account}</td>
                  <td>
                    {sub.level} · {sub.difficulty}
                  </td>
                  <td>
                    <Badge variant={statusBadgeVariant(sub.status)}>{sub.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 10 }}>
          Approved questions automatically join the shared Question Repository.
        </p>
      </Card>
    </div>
  );
}
