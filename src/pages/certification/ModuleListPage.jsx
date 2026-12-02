
import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Lock } from 'lucide-react';

import { CERTIFICATIONS } from '../../data/certifications';
import { useApp } from '../../context/AppContext';
import { ModuleListItem } from '../../components/certification/ModuleListItem';
import '../../components/certification/certification.css';
export function ModuleListPage() {
  const { certId } = useParams();
  const navigate = useNavigate();

  const { certProgress } = useApp();

  const cert =
    CERTIFICATIONS.find((c) => c.id === certId) || CERTIFICATIONS[0];

  const modMap = certProgress[cert.id] || {};

  const completedCount = cert.modules.filter(
    (module) => modMap[module.id]?.assessmentPassed
  ).length;

  const totalModules = cert.modules.length;

  const percent = totalModules
    ? Math.round((completedCount / totalModules) * 100)
    : 0;

  const abbreviation = cert.code.split('-')[0].slice(0, 2);

  const provider =
    cert.provider ||
    (cert.id.startsWith('az-') ? 'MICROSOFT' : 'CERTIFICATION');

  return (
    <div className="module-dashboard">

      {/* Back navigation */}
      <Link to="/certifications" className="module-back-link">
        <ArrowLeft size={19} />
        All certifications
      </Link>

      {/* Certification banner */}
      <section className="module-cert-banner">

        <div className="module-cert-identity">
          <div className="module-cert-icon">
            {abbreviation}
          </div>

          <div className="module-cert-details">
            <span className="module-cert-provider">
              {provider} · {cert.code}
            </span>

            <h1>{cert.title}</h1>

            <p>{cert.description}</p>
          </div>
        </div>

        <div className="module-cert-progress">
          <strong>{percent}%</strong>
          <span>Path progress</span>

          <div className="module-cert-progress-track">
            <div
              className="module-cert-progress-fill"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

      </section>

      {/* Module heading */}
      <section className="module-learning-section">

        <div className="module-learning-heading">
          <div>
            <h2>Learning modules</h2>
            <p>
              Complete each module and score {cert.passScore}% or higher to unlock the next.
            </p>
          </div>

          <span className="module-completed-count">
            {completedCount} of {totalModules} completed
          </span>
        </div>

        {/* Module cards */}
        <div className="module-cards-list">

          {cert.modules.map((module) => (
            <ModuleListItem
              key={module.id}
              module={module}
              progress={modMap[module.id]}
              onOpen={() =>
                navigate(
                  `/certifications/${cert.id}/modules/${module.id}`
                )
              }
            />
          ))}

        </div>

      </section>

    </div>
  );
}
