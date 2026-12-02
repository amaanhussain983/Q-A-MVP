
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Clock,
  FilePlus2,
  Sparkles,
  Users
} from 'lucide-react';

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

  let activeCertsCount = 0;
  let modulesPassedCount = 0;
  const scores = [];
  let continueTarget = null;

  CERTIFICATIONS.forEach((cert) => {
    const modMap = certProgress[cert.id] || {};

    const completedCount = cert.modules.filter(
      (module) => modMap[module.id]?.assessmentPassed
    ).length;

    modulesPassedCount += completedCount;

    if (completedCount > 0 || cert.id === 'az-900') {
      activeCertsCount += 1;
    }

    cert.modules.forEach((module) => {
      if (typeof modMap[module.id]?.bestScore === 'number') {
        scores.push(modMap[module.id].bestScore);
      }
    });

    if (!continueTarget) {
      const nextUnlocked = cert.modules.find(
        (module) =>
          modMap[module.id]?.unlocked &&
          !modMap[module.id]?.assessmentPassed
      );

      if (nextUnlocked) {
        continueTarget = {
          cert,
          module: nextUnlocked,
          percent: Math.round(
            (completedCount / cert.modules.length) * 100
          )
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
      ? Math.round(
          scores.reduce((sum, score) => sum + score, 0) / scores.length
        )
      : 78;

  const userContributionsCount = submissions.length;

  const currentDate = new Intl.DateTimeFormat('en-IN', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  }).format(new Date());

  const firstName = user?.name?.split(' ')[0] || 'there';

  const stats = [
    {
      label: 'Certifications in progress',
      value: activeCertsCount,
      note: 'Your active learning paths',
      icon: Award
    },
    {
      label: 'Modules passed',
      value: modulesPassedCount,
      note: 'Successfully completed modules',
      icon: BookOpen
    },
    {
      label: 'Average score',
      value: `${averageScore}%`,
      note: `Across ${scores.length} scored modules`,
      icon: Sparkles
    },
    {
      label: 'Contributions',
      value: userContributionsCount,
      note: 'Questions submitted',
      icon: Users
    }
  ];

  return (
    <div className="page-container dashboard-page">
      {/* Welcome header */}
      <section className="dashboard-welcome">
        <div className="dashboard-welcome-content">
          <div className="dashboard-date">{currentDate}</div>

          <h1 className="dashboard-greeting">
            Good morning, {firstName}.
          </h1>

          <p className="dashboard-welcome-subtitle">
            Pick up where you left off or start something new.
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => navigate('/interview/mock-test')}
        >
          <Sparkles size={16} />
          Start a mock test
        </Button>
      </section>

      {/* Four learning statistics */}
      <section className="dashboard-stats" aria-label="Learning statistics">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="dashboard-stat" key={stat.label}>
              <div className="dashboard-stat-label">{stat.label}</div>
              <div className="dashboard-stat-value">{stat.value}</div>
              <div className="dashboard-stat-note">{stat.note}</div>
            </div>
          );
        })}
      </section>

      {/* Continue learning */}
      <section className="dashboard-section dashboard-continue-section">
        <div className="dashboard-section-heading">
          <div>
            <h2>Continue learning</h2>
            <p>Your active certification path</p>
          </div>

          <Link to="/certifications" className="dashboard-text-link">
            View all certifications <ArrowRight size={17} />
          </Link>
        </div>

        <Card className="continue-card">
          <div className="continue-cert-icon">
            {continueTarget.cert.code?.split('-')[0] || 'AZ'}
          </div>

          <div className="continue-card-details">
            <span className="continue-provider">
              Microsoft Azure
            </span>

            <h3>{continueTarget.cert.title}</h3>

            <p>
              Module {continueTarget.module.order} of{' '}
              {continueTarget.cert.modules.length}: {continueTarget.module.title}
            </p>

            <div className="continue-progress-row">
              <div className="continue-card-progress">
                <ProgressBar
                  value={continueTarget.percent}
                  ariaLabel="Active certification progress"
                />
              </div>

              <span className="continue-progress-label">
                {continueTarget.percent}%
              </span>
            </div>
          </div>

          <Button
            variant="primary"
            onClick={() =>
              navigate(
                `/certifications/${continueTarget.cert.id}/modules/${continueTarget.module.id}`
              )
            }
          >
            Resume module <ArrowRight size={16} />
          </Button>
        </Card>
      </section>

      {/* Preparation cards */}
      <section className="dashboard-section">
        <h2 className="dashboard-section-title">
          What would you like to prepare for?
        </h2>

        <div className="dashboard-hero-cards">
          <Card className="dashboard-feature-card dashboard-feature-dark">
            <div className="dashboard-feature-icon">
              <BookOpen size={21} />
            </div>

            <div className="dashboard-feature-eyebrow">
              CERTIFICATION PREP
            </div>

            <h3>Build knowledge. Earn credentials.</h3>

            <p>
              Structured learning paths and realistic assessments.
            </p>

            <button
              type="button"
              className="dashboard-feature-link dashboard-feature-link-light"
              onClick={() => navigate('/certifications')}
            >
              Explore certifications <ArrowRight size={18} />
            </button>
          </Card>

          <Card className="dashboard-feature-card dashboard-feature-light">
            <div className="dashboard-feature-icon">
              <Users size={21} />
            </div>

            <div className="dashboard-feature-eyebrow">
              INTERVIEW PREP
            </div>

            <h3>Practice the questions that matter.</h3>

            <p>
              Real questions from teams, accounts, and interviews.
            </p>

            <button
              type="button"
              className="dashboard-feature-link"
              onClick={() => navigate('/interview')}
            >
              Browse questions <ArrowRight size={18} />
            </button>
          </Card>
        </div>
      </section>

      {/* Quick navigation */}
      <section className="dashboard-section">
        <h2 className="dashboard-section-title">Quick navigation</h2>

        <div className="quick-nav-grid">
          <button
            type="button"
            className="quick-nav-link"
            onClick={() => navigate('/certifications/az-900')}
          >
            AZ-900 modules
          </button>

          <button
            type="button"
            className="quick-nav-link"
            onClick={() => navigate('/interview/repository')}
          >
            Question repository
          </button>

          <button
            type="button"
            className="quick-nav-link"
            onClick={() => navigate('/interview/mock-test')}
          >
            Mock test and AI review
          </button>

          <button
            type="button"
            className="quick-nav-link"
            onClick={() => navigate('/contribute')}
          >
            <FilePlus2 size={15} />
            Contribute a question
          </button>
        </div>
      </section>

      {/* Recently accessed */}
      <section className="dashboard-section dashboard-recent-section">
        <h2 className="dashboard-section-title">Recently accessed</h2>

        <div className="recent-list">
          {recentItems.length > 0 ? (
            recentItems.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className="recent-item"
              >
                <div className="recent-item-content">
                  <h3>{item.title}</h3>
                  <p>{item.subtitle}</p>
                </div>

                <div className="recent-item-meta">
                  <span className="recent-item-time">
                    <Clock size={13} />
                    {item.updatedAt}
                  </span>

                  <ArrowRight size={17} />
                </div>
              </Link>
            ))
          ) : (
            <div className="dashboard-empty-recent">
              No recently accessed content yet. Open a certification module
              or interview question to see it here.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
