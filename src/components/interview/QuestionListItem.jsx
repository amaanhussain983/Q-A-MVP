
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Badge } from '../common/Badge';
import './interview.css';

export function QuestionListItem({ item, onOpenDetail }) {
  const designation = item.designation || item.level || 'Not specified';

  return (
    <button
      type="button"
      className="interview-question-row"
      onClick={onOpenDetail}
      aria-label={`Open question: ${item.question}`}
    >
      <div className="interview-question-main">

        <div className="interview-question-badges">
          <Badge variant="neutral">{item.technology}</Badge>
          <Badge variant="neutral">{designation}</Badge>
        </div>

        <h3>{item.question}</h3>

        <div className="interview-question-meta">
          <span>{item.account}</span>
          {item.difficulty && (
            <>
              <span className="interview-meta-dot">·</span>
              <span>{item.difficulty}</span>
            </>
          )}
          {(item.tags || []).slice(0, 3).map((tag) => (
            <span key={tag} className="interview-question-tag">
              #{tag}
            </span>
          ))}
        </div>

      </div>

      <span className="interview-question-arrow">
        <ArrowUpRight size={19} />
      </span>
    </button>
  );
}
