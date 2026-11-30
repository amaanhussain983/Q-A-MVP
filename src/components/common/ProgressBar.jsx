import React from 'react';
import './common.css';

export function ProgressBar({ value = 0, label, rightLabel, ariaLabel = 'Progress' }) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));

  return (
    <div>
      {(label || rightLabel) && (
        <div className="progress-header">
          <span>{label}</span>
          <span>{rightLabel}</span>
        </div>
      )}
      <div
        className="progress-track"
        role="progressbar"
        aria-label={ariaLabel}
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="progress-fill" style={{ width: `${clamped}%` }} />
      </div>
    </div>
  );
}
