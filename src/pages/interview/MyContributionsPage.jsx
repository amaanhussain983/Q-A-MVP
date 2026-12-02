
import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import './my-contributions.css';

function statusVariant(status) {
  if (status === 'Approved') return 'success';
  if (status === 'Rejected') return 'danger';
  return 'warning';
}

function submittedDate(date) {
  if (!date) return 'Submission date unavailable';

  const today = new Date().toISOString().slice(0, 10);
  const yesterday = new Date(Date.now() - 86400000)
    .toISOString().slice(0, 10);

  if (date === today) return 'Submitted today';
  if (date === yesterday) return 'Submitted yesterday';

  return `Submitted ${date}`;
}

export function MyContributionsPage() {
  const { submissions, user } = useApp();
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = useState(null);

  const mySubmissions = useMemo(() => {
    return submissions.filter(
      (item) => item.submittedBy === user?.name
    );
  }, [submissions, user]);

  const approved = mySubmissions.filter(
    (item) => item.status === 'Approved'
  ).length;

  const pending = mySubmissions.filter(
    (item) => item.status === 'Pending'
  ).length;

  const rejected = mySubmissions.filter(
    (item) => item.status === 'Rejected'
  ).length;

  return (
    <div className="my-contributions-page">

      <div className="my-contributions-header">
        <div>
          <span className="contribution-eyebrow">CONTRIBUTE</span>
          <h1>My contributions</h1>
          <p>Track the review status of questions you have shared.</p>
        </div>

        <Button
          variant="primary"
          onClick={() => navigate('/contribute')}
        >
          <Plus size={16} />
          New question
        </Button>
      </div>

      {/* Status summary */}

      <div className="contribution-stats">

        <div className="contribution-stat">
          <strong>{approved}</strong>
          <span>Approved</span>
        </div>

        <div className="contribution-stat">
          <strong>{pending}</strong>
          <span>Pending</span>
        </div>

        <div className="contribution-stat">
          <strong>{rejected}</strong>
          <span>Rejected</span>
        </div>

      </div>

      {/* Contributions table */}

      <div className="my-contributions-table">

        <table>
          <thead>
            <tr>
              <th>QUESTION</th>
              <th>STATUS</th>
              <th>FEEDBACK</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {mySubmissions.length === 0 ? (
              <tr>
                <td colSpan="4" className="contributions-empty">
                  You haven't submitted any questions yet.
                </td>
              </tr>
            ) : (
              mySubmissions.map((item) => (
                <React.Fragment key={item.id}>
                  <tr>
                    <td className="contribution-question-cell">
                      <strong>{item.question}</strong>
                      <span>
                        {submittedDate(item.submittedAt)}
                        {' · '}
                        {item.technology}
                      </span>
                    </td>

                    <td>
                      <Badge variant={statusVariant(item.status)}>
                        {item.status}
                      </Badge>
                    </td>

                    <td className="contribution-feedback">
                      {item.reviewNote || 'No feedback yet'}
                    </td>

                    <td>
                      <button
                        className="contribution-view-btn"
                        onClick={() =>
                          setSelectedId(
                            selectedId === item.id ? null : item.id
                          )
                        }
                      >
                        {selectedId === item.id ? 'Close' : 'View'}
                      </button>
                    </td>
                  </tr>

                  {selectedId === item.id && (
                    <tr className="contribution-detail-row">
                      <td colSpan="4">
                        <strong>Suggested answer</strong>
                        <p>{item.suggestedAnswer}</p>

                        <strong>Review feedback</strong>
                        <p>{item.reviewNote || 'No feedback yet.'}</p>

                        <strong>Classification</strong>
                        <p>
                          {item.technology} · {item.account} · {item.level}
                        </p>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))
            )}
          </tbody>
        </table>

      </div>

    </div>
  );
}
