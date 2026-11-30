import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ChevronRight, RotateCcw } from 'lucide-react';
import { CERTIFICATIONS } from '../../data/certifications';
import { useApp } from '../../context/AppContext';
import { ProgressBar } from '../../components/common/ProgressBar';
import { Button } from '../../components/common/Button';
import { ModuleListItem } from '../../components/certification/ModuleListItem';
import '../../components/certification/certification.css';

export function ModuleListPage() {
  const { certId } = useParams();
  const navigate = useNavigate();
  const { certProgress, resetCertificationProgress } = useApp();

  const cert = CERTIFICATIONS.find((c) => c.id === certId) || CERTIFICATIONS[0];
  const modMap = certProgress[cert.id] || {};
  const completedCount = cert.modules.filter((m) => modMap[m.id]?.assessmentPassed).length;
  const percent = Math.round((completedCount / cert.modules.length) * 100);

  return (
    <div className="page-container">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/certifications" className="breadcrumb-link">
          Certifications
        </Link>
        <ChevronRight size={13} />
        <span>{cert.code}</span>
      </nav>

      <div className="page-header">
        <div>
          <h1 className="page-title">
            {cert.code} · {cert.title}
          </h1>
          <p className="page-subtitle">
            Pass {cert.passScore}% or above on each module assessment to unlock the next module.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => resetCertificationProgress(cert.id)}
          title="Reset modules back to Module 1 for testing"
        >
          <RotateCcw size={13} />
          Reset Progress
        </Button>
      </div>

      <div className="card">
        <ProgressBar
          value={percent}
          label={`${percent}% overall progress`}
          rightLabel={`${completedCount} of ${cert.modules.length} modules completed`}
          ariaLabel={`${cert.code} module completion`}
        />

        <div className="module-list">
          {cert.modules.map((mod) => (
            <ModuleListItem
              key={mod.id}
              module={mod}
              progress={modMap[mod.id]}
              onOpen={() => navigate(`/certifications/${cert.id}/modules/${mod.id}`)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
