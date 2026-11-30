import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Award, BookOpen, Clock, FilePlus2, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CERTIFICATIONS } from '../../data/certifications';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { ProgressBar } from '../../components/common/ProgressBar';
import { Badge } from '../../components/common/Badge';
import './dashboard.css';

export function EmployeeDashboardPage() {
  const { user, certProgress, submissions, recentItems } = useApp();
  const navigate = useNavigate();

  // Compute learning metrics dynamically from state
  let activeCertsCount = 0;
  const scores = [];
  let continueTarget = null;

  CERTIFICATIONS.forEach((cert) => {
    const modMap = certProgress[cert.id] || {};
    const completedCount = cert.modules.filter((m) => modMap[m.id]?.assessmentPassed).length;
    if (completedCount > 0 || cert.id === 'az-900') {
      activeCertsCount += 1;
    }

    cert.modules.forEach((m) => {
      if (typeof modMap[m.id]?.bestScore === 'number') {
        scores.push(modMap[m.id].bestScore);
      }
    });

    if (!continueTarget) {
      const nextUnlocked = cert.modules.find(
        (m) => modMap[m.id]?.unlocked && !modMap[m.id]?.assessmentPassed
      );
      if (nextUnlocked) {
        const pct = Math.round((completedCount / cert.modules.length) * 100);
        continueTarget = {
          cert,
          module: nextUnlocked,
          percent: pct
        };
      }
    }
  });

  if (!continueTarget) {
    const firstCert = CERTIFICATIONS[0];
    continueTarget = {
      cert: firstCert,
      module: firstCert.modules[0],
      percent: 100
    };
  }

  const averageScore =
    scores.length > 0
      ? Math.round(scores.reduce((sum, s) => sum + s, 0) / scores.length)
      : 78;

  const userContributionsCount = submissions.length;

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Welcome back, {user?.name || 'John Doe'}</h1>
          <p className="page-subtitle">
            Continue your certification track or prepare for upcoming client interviews.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => navigate('/interview/mock-test')}>
          <Sparkles size={14} />
          Launch Mock Test
        </Button>
      </div>

      {/* Primary Two Cards */}
      <div className="dashboard-hero-cards">
        <Card className="dashboard-feature-card">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <Award size={18} color="#86BC25" />
              <h2 className="dashboard-feature-title" style={{ marginBottom: 0 }}>
                Certification Prep
              </h2>
            </div>
            <p style={{ color: 'var(--color-text-muted)' }}>
              Structured learning modules, topic notes, and module assessments with sequential unlocking.
            </p>
          </div>
          <div>
            <Button variant="dark" onClick={() => navigate('/certifications')}>
              Browse certifications
            </Button>
          </div>
        </Card>

        <Card className="dashboard-feature-card">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <BookOpen size={18} color="#86BC25" />
              <h2 className="dashboard-feature-title" style={{ marginBottom: 0 }}>
                Interview Prep
              </h2>
            </div>
            <p style={{ color: 'var(--color-text-muted)' }}>
              Past client interview questions filtered by level, technology domain, and client account.
            </p>
          </div>
          <div>
            <Button variant="dark" onClick={() => navigate('/interview')}>
              Find questions
            </Button>
          </div>
        </Card>
      </div>

      {/* Continue Learning */}
      <h2 className="section-title">Continue learning</h2>
      <Card className="continue-card">
        <div className="continue-card-progress">
          <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 8 }}>
            {continueTarget.cert.code} · Module {continueTarget.module.order}:{' '}
            {continueTarget.module.title}
          </div>
          <ProgressBar
            value={continueTarget.percent}
            rightLabel={`${continueTarget.percent}%`}
            ariaLabel="Active certification progress"
          />
        </div>
        <Button
          variant="primary"
          onClick={() =>
            navigate(
              `/certifications/${continueTarget.cert.id}/modules/${continueTarget.module.id}`
            )
          }
        >
          Resume
          <ArrowRight size={14} />
        </Button>
      </Card>

      {/* Learning Progress Summary */}
      <h2 className="section-title">Learning progress summary</h2>
      <div className="stats-grid">
        <Card compact>
          <div className="stat-card-value">{activeCertsCount}</div>
          <div className="stat-card-label">Certifications in progress</div>
        </Card>
        <Card compact>
          <div className="stat-card-value">{averageScore}%</div>
          <div className="stat-card-label">Average assessment score</div>
        </Card>
        <Card compact>
          <div className="stat-card-value">{userContributionsCount}</div>
          <div className="stat-card-label">Question contributions tracked</div>
        </Card>
      </div>

      {/* Quick Navigation */}
      <h2 className="section-title">Quick navigation</h2>
      <div className="quick-nav-grid">
        <Button variant="outline" size="sm" onClick={() => navigate('/certifications/az-900')}>
          AZ-900 Modules
        </Button>
        <Button variant="outline" size="sm" onClick={() => navigate('/interview/repository')}>
          Question Repository
        </Button>
        <Button variant="outline" size="sm" onClick={() => navigate('/interview/mock-test')}>
          Mock Test & AI Review
        </Button>
        <Button variant="outline" size="sm" onClick={() => navigate('/contribute')}>
          <FilePlus2 size={14} />
          Contribute a Question
        </Button>
      </div>

      {/* Recently Accessed Content */}
      <h2 className="section-title">Recently accessed content</h2>
      <div className="recent-list">
        {recentItems.map((item) => (
          <Link key={item.id} to={item.path} className="recent-item">
            <div>
              <div style={{ fontWeight: 700, color: 'var(--color-header-text)' }}>{item.title}</div>
              <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{item.subtitle}</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Badge variant="neutral">
                <Clock size={11} />
                {item.updatedAt}
              </Badge>
              <ArrowRight size={14} color="#596069" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
