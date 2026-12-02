
import React from 'react';
import { ArrowRight } from 'lucide-react';

import { Card } from '../common/Card';
import { Button } from '../common/Button';

import './certification.css';

const PROVIDERS = {
  'az-900': 'Microsoft',
  'az-104': 'Microsoft',
  'aws-clf': 'Amazon Web Services'
};

export function CertificationCard({
  certification,
  completedCount,
  onOpen
}) {
  // Total modules
  const totalModules = certification.modules.length;

  // Calculate progress percentage
  const percent = totalModules > 0
    ? Math.round((completedCount / totalModules) * 100)
    : 0;

  // Check certification status
  const hasStarted = completedCount > 0;

  const isCompleted =
    totalModules > 0 && completedCount === totalModules;

  // Get provider name
  const provider =
    PROVIDERS[certification.id] ||
    certification.provider ||
    'CERTIFICATION';

  // Get certification abbreviation
  const abbreviation =
    certification.code.split('-')[0].slice(0, 2);

  return (
    <Card className="cert-path-card">

      {/* Card Banner */}
      <div className="cert-card-banner">

        <div className="cert-card-abbreviation">
          {abbreviation}
        </div>

        <span className="cert-provider">
          {provider}
        </span>

      </div>

      {/* Card Content */}
      <div className="cert-card-content">

        <span className="cert-card-code">
          {certification.code}
        </span>

        <h2 className="cert-card-title">
          {certification.title}
        </h2>

        <p className="cert-card-meta">
          {totalModules} modules · {certification.level || 'Beginner'}
        </p>

        {/* Completion Status */}
        <label className="cert-completed-checkbox">

          <input
            type="checkbox"
            checked={isCompleted}
            readOnly
            aria-label="Certification completed"
          />

          <span>Mark as completed</span>

        </label>

        {/* Progress */}
        <div className="cert-card-progress">

          <div
            className="cert-progress-track"
            role="progressbar"
            aria-label={`${certification.title} progress`}
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
          >

            <div
              className="cert-progress-fill"
              style={{ width: `${percent}%` }}
            />

          </div>

          <span className="cert-progress-percent">
            {percent}%
          </span>

        </div>

        {/* Navigation */}
        <Button
          variant="outline"
          block
          onClick={onOpen}
          className="cert-path-button"
        >
          {hasStarted ? 'Continue path' : 'Start path'}

          <ArrowRight size={17} />

        </Button>

      </div>

    </Card>
  );
}
