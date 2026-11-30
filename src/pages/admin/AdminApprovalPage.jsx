import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Check, CheckCircle2, ChevronRight, X, XCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { ReviewChecklist } from '../../components/admin/ReviewChecklist';
import '../../components/admin/admin.css';

export function AdminApprovalPage() {
  const { submissionId } = useParams();
  const navigate = useNavigate();
  const { submissions, approveSubmission, rejectSubmission } = useApp();

  const submission = submissions.find((s) => s.id === submissionId);
  const [rejectReason, setRejectReason] = useState('');
  const [checks, setChecks] = useState({
    relevance: true,
    completeness: true,
    notDuplicate: true,
    accuracy: true,
    classification: true
  });

  if (!submission) {
    return (
      <div className="page-container">
        <Card style={{ maxWidth: 520, margin: '24px auto', textAlign: 'center' }}>
          <h1 className="page-title" style={{ marginBottom: 8 }}>
            Submission Not Found
          </h1>
          <Button variant="dark" onClick={() => navigate('/admin/review')}>
            Back to Review Queue
          </Button>
        </Card>
      </div>
    );
  }

  const handleToggleCheck = (key) => {
    setChecks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="page-container">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/admin/review" className="breadcrumb-link">
          Review queue
        </Link>
        <ChevronRight size={13} />
        <span>Submission Details</span>
      </nav>

      <div className="page-header">
        <div>
          <h1 className="page-title">Question Review & Approval</h1>
          <p className="page-subtitle">
            Verify quality criteria before approving into the Question Bank Repository or rejecting.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => navigate('/admin/review')}>
          Back to Queue
        </Button>
      </div>

      {submission.status === 'Approved' && (
        <div className="alert alert-success">
          <CheckCircle2 size={16} />
          <div>
            <strong>Approved:</strong> This question is now live in the Employee Question Repository.
          </div>
        </div>
      )}

      {submission.status === 'Rejected' && (
        <div className="alert alert-warning">
          <XCircle size={16} />
          <div>
            <strong>Rejected:</strong> This question has been discarded from the Question Repository.
            {submission.reviewNote ? ` Note: ${submission.reviewNote}` : ''}
          </div>
        </div>
      )}

      <div className="review-split-layout">
        <Card>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
            <Badge
              variant={
                submission.status === 'Approved'
                  ? 'primary'
                  : submission.status === 'Rejected'
                  ? 'danger'
                  : 'warning'
              }
            >
              {submission.status}
            </Badge>
            <Badge variant="neutral">{submission.technology}</Badge>
            <Badge variant="neutral">{submission.account}</Badge>
            <Badge variant="neutral">{submission.level}</Badge>
            <Badge variant="neutral">{submission.difficulty}</Badge>
          </div>

          <h2 className="page-title" style={{ fontSize: 18, marginBottom: 8 }}>
            {submission.question}
          </h2>

          <p style={{ fontSize: 11, color: 'var(--color-text-muted)', marginBottom: 16 }}>
            Submitted by <strong>{submission.submittedBy}</strong> on {submission.submittedAt}
          </p>

          <div
            style={{
              padding: 12,
              backgroundColor: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-default)',
              marginBottom: 12
            }}
          >
            <div style={{ fontWeight: 700, fontSize: 11, marginBottom: 4 }}>Suggested Answer</div>
            <p>{submission.suggestedAnswer}</p>
          </div>

          {submission.tags && submission.tags.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {submission.tags.map((tag) => (
                <Badge key={tag} variant="neutral">
                  #{tag}
                </Badge>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <h2 className="section-title">Reviewer Verification Checklist</h2>
          <ReviewChecklist checks={checks} onToggle={handleToggleCheck} />

          {submission.status === 'Pending' ? (
            <>
              <div className="form-group">
                <label className="form-label" htmlFor="reject-reason">
                  Reviewer note (optional, used if rejecting)
                </label>
                <input
                  id="reject-reason"
                  type="text"
                  className="form-control"
                  placeholder="e.g., Duplicate question or missing context"
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                />
              </div>

              <div className="admin-action-row">
                <Button variant="primary" onClick={() => approveSubmission(submission.id)}>
                  <Check size={14} />
                  Approve
                </Button>
                <Button
                  variant="danger-outline"
                  onClick={() =>
                    rejectSubmission(
                      submission.id,
                      rejectReason.trim() || 'Discarded by admin reviewer.'
                    )
                  }
                >
                  <X size={14} />
                  Reject
                </Button>
              </div>
            </>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <Button variant="dark" onClick={() => navigate('/admin/review')}>
                Return to Review Queue
              </Button>
              {submission.status === 'Approved' && (
                <Button variant="outline" onClick={() => navigate('/interview/repository')}>
                  View in Repository
                </Button>
              )}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
