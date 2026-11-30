import React from 'react';
import { Check, Lock } from 'lucide-react';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import './certification.css';

export function ModuleListItem({ module, progress, onOpen }) {
  const isUnlocked = Boolean(progress?.unlocked);
  const isPassed = Boolean(progress?.assessmentPassed);
  const isContentDone = Boolean(progress?.contentCompleted);
  const score = progress?.bestScore;

  return (
    <div className={`module-row ${!isUnlocked ? 'module-row-locked' : ''}`}>
      <div className="module-row-left">
        <div
          className={`module-order-circle ${
            isPassed
              ? 'module-order-passed'
              : isUnlocked
              ? 'module-order-unlocked'
              : 'module-order-locked'
          }`}
        >
          {isPassed ? <Check size={15} /> : module.order}
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 13, color: isUnlocked ? '#000000' : '#6c757d' }}>
            {module.title}
          </div>
          <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
            {module.duration} · {module.topics.length} topics · {module.questions.length} assessment questions
          </div>
        </div>
      </div>

      <div className="module-row-right">
        {isPassed && (
          <Badge variant="primary">
            Passed{typeof score === 'number' ? ` · ${score}%` : ''}
          </Badge>
        )}
        {!isPassed && isUnlocked && isContentDone && (
          <Badge variant="success">Content Completed</Badge>
        )}
        {!isPassed && isUnlocked && !isContentDone && (
          <Badge variant="warning">In Progress</Badge>
        )}

        {isUnlocked ? (
          <Button
            variant={isPassed ? 'outline' : 'primary'}
            size="sm"
            onClick={onOpen}
          >
            {isPassed ? 'Review' : 'Continue'}
          </Button>
        ) : (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11, fontWeight: 600 }}>
            <Lock size={13} />
            Locked
          </span>
        )}
      </div>
    </div>
  );
}
