
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import {
  CLIENT_ACCOUNTS,
  INTERVIEW_LEVELS,
  TECHNOLOGIES
} from '../../data/questions';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/common/Button';
import '../../components/interview/interview.css';

export function QuestionContributionPage() {
  const { submitQuestion } = useApp();
  const navigate = useNavigate();

  const [question, setQuestion] = useState('');
  const [technology, setTechnology] = useState('Spring Boot');
  const [account, setAccount] = useState(CLIENT_ACCOUNTS[1]);
  const [level, setLevel] = useState(INTERVIEW_LEVELS[3]);
  const [suggestedAnswer, setSuggestedAnswer] = useState('');
  const [tags, setTags] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (question.trim().length < 10) {
      setError('Please enter a clear interview question (at least 10 characters).');
      return;
    }

    submitQuestion({
      question,
      technology,
      account,
      level,
      suggestedAnswer,
      tags
    });

    navigate('/contribute/my-contributions');
  };

  return (
    <div className="contribution-page">

      <div className="contribution-header">
        <div>
          <span className="contribution-eyebrow">CONTRIBUTE</span>
          <h1>Share a question.</h1>
          <p>Help colleagues prepare with questions from your experience.</p>
        </div>

        <Button
          variant="outline"
          onClick={() => navigate('/contribute/my-contributions')}
        >
          My contributions
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="contribution-form">

        {/* Question and Answer */}

        <section className="contribution-card">
          <h2>Question and answer</h2>
          <p className="contribution-description">
            Add enough detail to make this useful to someone seeing it for the first time.
          </p>

          <div className="form-group">
            <label className="form-label">
              Question <span className="required">*</span>
            </label>

            <textarea
              className="form-control form-textarea"
              placeholder="e.g. How would you design a highly available application on Azure?"
              value={question}
              onChange={(e) => {
                setQuestion(e.target.value);
                setError('');
              }}
              required
            />

            {error && <span className="form-error">{error}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">
              Suggested answer <span className="required">*</span>
            </label>

            <textarea
              className="form-control form-textarea"
              placeholder="Describe the key points a strong answer should include..."
              value={suggestedAnswer}
              onChange={(e) => setSuggestedAnswer(e.target.value)}
              required
            />
          </div>
        </section>

        {/* Classification */}

        <section className="contribution-card">
          <h2>Classification</h2>
          <p className="contribution-description">
            Help others find the question through filters.
          </p>

          <div className="contribution-classification-grid">

            <div className="form-group">
              <label className="form-label">
                Technology <span className="required">*</span>
              </label>

              <input
                className="form-control"
                list="technology-options"
                placeholder="e.g. Azure, React, Selenium"
                value={technology}
                onChange={(e) => setTechnology(e.target.value)}
                required
              />

              <datalist id="technology-options">
                {TECHNOLOGIES.map((tech) => (
                  <option key={tech} value={tech} />
                ))}
              </datalist>
            </div>

            <div className="form-group">
              <label className="form-label">
                Account <span className="required">*</span>
              </label>

              <select
                className="form-control"
                value={account}
                onChange={(e) => setAccount(e.target.value)}
                required
              >
                {CLIENT_ACCOUNTS.map((acc) => (
                  <option key={acc} value={acc}>{acc}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">
                Designation <span className="required">*</span>
              </label>

              <select
                className="form-control"
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                required
              >
                {INTERVIEW_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>{lvl}</option>
                ))}
              </select>
            </div>

            <div className="form-group contribution-tags">
              <label className="form-label">Tags</label>

              <input
                className="form-control"
                placeholder="Type tags separated by commas"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
              />
            </div>

          </div>
        </section>

        {/* Actions */}

        <div className="contribution-actions">
          <span>Submissions are reviewed before publishing.</span>

          <div>
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/interview')}
            >
              Cancel
            </Button>

            <Button type="submit" variant="primary">
              Submit for review
              <ArrowRight size={15} />
            </Button>
          </div>
        </div>

      </form>
    </div>
  );
}
