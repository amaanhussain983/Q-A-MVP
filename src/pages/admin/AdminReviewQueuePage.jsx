import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ExternalLink, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { ReviewChecklist } from '../../components/admin/ReviewChecklist';
import '../../components/admin/admin.css';

function statusVariant(status) {
  if (status === 'Approved') return 'primary';
  if (status === 'Rejected') return 'danger';
  return 'warning';
}

export function AdminReviewQueuePage() {
  const { submissions, approveSubmission, rejectSubmission } = useApp();
  const navigate = useNavigate();

  const [filterStatus, setFilterStatus] = useState('Pending');
  const [selectedId, setSelectedId] = useState(null);
  const [statusFeedback, setStatusFeedback] = useState('');
  const [checks, setChecks] = useState({
    relevance: true,
    completeness: true,
    notDuplicate: true,
    accuracy: true,
    classification: true
  });

  const filteredSubmissions = useMemo(() => {
    if (filterStatus === 'All') return submissions;
    return submissions.filter((s) => s.status === filterStatus);
  }, [submissions, filterStatus]);

  useEffect(() => {
    if (filteredSubmissions.length === 0) {
      setSelectedId(null);
      return;
    }
    const stillExists = filteredSubmissions.some((s) => s.id === selectedId);
    if (!stillExists) {
      setSelectedId(filteredSubmissions[0].id);
    }
  }, [filteredSubmissions, selectedId]);

  const selected = filteredSubmissions.find((s) => s.id === selectedId) || null;
  const pendingCount = submissions.filter((s) => s.status === 'Pending').length;

  const handleToggleCheck = (key) => {
    setChecks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleApprove = (id) => {
    approveSubmission(id);
    setStatusFeedback('Question approved and added to the shared Question Repository.');
  };

  const handleReject = (id) => {
    rejectSubmission(id);
    setStatusFeedback('Question rejected and excluded from the Question Repository.');
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Review queue</h1>
          <p className="page-subtitle">
            Review employee-submitted client interview questions before publishing them to the repository.
          </p>
        </div>
        <div className="chip-group" role="group" aria-label="Filter submissions by status">
          {['Pending', 'Approved', 'Rejected', 'All'].map((st) => (
            <button
              key={st}
              type="button"
              className={`chip ${filterStatus === st ? 'chip-active' : ''}`}
              onClick={() => {
                setFilterStatus(st);
                setStatusFeedback('');
              }}
            >
              {st}
              {st === 'Pending' ? ` (${pendingCount})` : ''}
            </button>
          ))}
        </div>
      </div>

      {statusFeedback && (
        <div className="alert alert-success" role="status">
          {statusFeedback}
        </div>
      )}

      {filteredSubmissions.length === 0 ? (
        <Card>
          <p style={{ color: 'var(--color-text-muted)' }}>
            No {filterStatus.toLowerCase()} submissions right now.
          </p>
        </Card>
      ) : (
        <div className="review-split-layout">
          <div className="review-queue-list">
            {filteredSubmissions.map((sub) => (
              <button
                key={sub.id}
                type="button"
                className={`review-queue-card ${
                  selected?.id === sub.id ? 'review-queue-card-active' : ''
                }`}
                onClick={() => {
                  setSelectedId(sub.id);
                  setStatusFeedback('');
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                  <div style={{ fontWeight: 700, color: 'var(--color-header-text)' }}>
                    {sub.question}
                  </div>
                  <Badge variant={statusVariant(sub.status)}>{sub.status}</Badge>
                </div>
                <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 6 }}>
                  {sub.level} · {sub.account} · {sub.technology} · {sub.difficulty}
                </div>
              </button>
            ))}
          </div>

          {selected && (
            <Card>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: 10,
                  marginBottom: 8
                }}
              >
                <Badge variant={statusVariant(selected.status)}>{selected.status}</Badge>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate(`/admin/review/${selected.id}`)}
                >
                  <ExternalLink size={12} />
                  Full Detail View
                </Button>
              </div>

              <h2 className="page-title" style={{ fontSize: 16, marginBottom: 4 }}>
                {selected.question}
              </h2>
              <p style={{ fontSize: 11, color: 'var(--color-text-muted)', marginBottom: 12 }}>
                Submitted by {selected.submittedBy} · {selected.submittedAt} · {selected.technology} ·{' '}
                {selected.account} · {selected.level} ({selected.difficulty})
              </p>

              <div
                style={{
                  padding: '10px 12px',
                  backgroundColor: 'var(--color-surface)',
                  borderRadius: 'var(--radius-default)',
                  border: '1px solid var(--color-border)',
                  marginBottom: 14
                }}
              >
                <div style={{ fontWeight: 700, fontSize: 11, marginBottom: 4 }}>
                  Submitted Suggested Answer
                </div>
                <p>{selected.suggestedAnswer}</p>
              </div>

              <ReviewChecklist checks={checks} onToggle={handleToggleCheck} />

              {selected.status === 'Pending' ? (
                <div className="admin-action-row">
                  <Button variant="primary" onClick={() => handleApprove(selected.id)}>
                    <Check size={14} />
                    Approve
                  </Button>
                  <Button variant="outline" onClick={() => handleReject(selected.id)}>
                    <X size={14} />
                    Reject
                  </Button>
                </div>
              ) : (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
                    Reviewed {selected.reviewedAt || 'recently'}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate(`/admin/review/${selected.id}`)}
                  >
                    Inspect Decision
                  </Button>
                </div>
              )}
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
