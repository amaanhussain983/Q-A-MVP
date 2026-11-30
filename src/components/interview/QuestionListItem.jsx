import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import './interview.css';

function difficultyVariant(difficulty) {
  if (difficulty === 'Easy') return 'success';
  if (difficulty === 'Hard') return 'danger';
  return 'warning';
}

export function QuestionListItem({ item, onOpenDetail }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="question-item-card">
      <div className="question-item-top">
        <div
          className="question-item-title"
          role="button"
          tabIndex={0}
          onClick={onOpenDetail}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') onOpenDetail();
          }}
        >
          {item.question}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Badge variant={difficultyVariant(item.difficulty)}>{item.difficulty}</Badge>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
          >
            {expanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            {expanded ? 'Hide Answer' : 'Quick Answer'}
          </Button>
          <Button variant="dark" size="sm" onClick={onOpenDetail}>
            <Sparkles size={12} />
            Details & AI
          </Button>
        </div>
      </div>

      <div className="question-item-meta">
        <Badge variant="neutral">{item.level}</Badge>
        <Badge variant="neutral">{item.technology}</Badge>
        <Badge variant="neutral">{item.account}</Badge>
        {item.tags?.slice(0, 3).map((tag) => (
          <span key={tag} style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
            #{tag}
          </span>
        ))}
      </div>

      {expanded && (
        <div className="question-preview-box">
          <div style={{ fontWeight: 700, fontSize: 11, marginBottom: 4 }}>Suggested Answer</div>
          <p style={{ color: 'var(--color-text)' }}>{item.suggestedAnswer}</p>
        </div>
      )}
    </div>
  );
}
