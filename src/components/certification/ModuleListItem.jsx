
import React from 'react';
import { Check, Lock, Clock, ArrowRight } from 'lucide-react';
import './certification.css';

export function ModuleListItem({ module, progress, onOpen }) {
  const isUnlocked = Boolean(progress?.unlocked);
  const isPassed = Boolean(progress?.assessmentPassed);

  const duration = module.duration || '45 min';
  const lessonCount = module.topics?.length || 0;

  return (
    <article
      className={`figma-module-card ${
        isPassed
          ? 'figma-module-completed'
          : !isUnlocked
          ? 'figma-module-locked'
          : 'figma-module-active'
      }`}
    >
      {/* Module status icon */}
      <div className="figma-module-icon">
        {isPassed ? (
          <Check size={22} />
        ) : !isUnlocked ? (
          <Lock size={20} />
        ) : (
          <span>{String(module.order).padStart(2, '0')}</span>
        )}
      </div>

      {/* Module information */}
      <div className="figma-module-content">

        <div className="figma-module-labels">
          <span
            className={`figma-module-status ${
              isPassed
                ? 'status-completed'
                : isUnlocked
                ? 'status-progress'
                : 'status-locked'
            }`}
          >
            {isPassed
              ? 'COMPLETED'
              : isUnlocked
              ? 'IN PROGRESS'
              : 'LOCKED'}
          </span>

          <span className="figma-module-number">
            MODULE {module.order}
          </span>
        </div>

        <h3>{module.title}</h3>

        <p className="figma-module-summary">
          {module.summary}
        </p>

        <div className="figma-module-meta">
          <span>
            <Clock size={15} />
            {duration}
          </span>

          <span>· {lessonCount} lessons</span>
        </div>

        {/* Completion checkbox */}
        <label className="figma-module-checkbox">
          <input
            type="checkbox"
            checked={isPassed}
            readOnly
            aria-label={`${module.title} completed`}
          />
          <span>Mark as completed</span>
        </label>

        {/* Progress indicator for active module */}
        {isUnlocked && !isPassed && (
          <div className="figma-module-progress">
            <div className="figma-module-progress-fill" />
          </div>
        )}

      </div>

      {/* Action button */}
      <div className="figma-module-action">

        {isPassed ? (
          <button
            type="button"
            className="figma-module-button button-outline"
            onClick={onOpen}
          >
            Review module
            <ArrowRight size={18} />
          </button>
        ) : isUnlocked ? (
          <button
            type="button"
            className="figma-module-button button-green"
            onClick={onOpen}
          >
            Continue
            <ArrowRight size={18} />
          </button>
        ) : (
          <button
            type="button"
            className="figma-module-button button-locked"
            disabled
          >
            Locked
            <Lock size={15} />
          </button>
        )}

      </div>
    </article>
  );
}
