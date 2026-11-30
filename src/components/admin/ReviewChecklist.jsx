import React from 'react';
import './admin.css';

const CHECKLIST_CRITERIA = [
  { id: 'relevance', label: 'Relevance' },
  { id: 'completeness', label: 'Completeness' },
  { id: 'notDuplicate', label: 'Not a duplicate' },
  { id: 'accuracy', label: 'Accuracy' },
  { id: 'classification', label: 'Correct classification' }
];

export function ReviewChecklist({ checks, onToggle }) {
  return (
    <div className="checklist-box" role="group" aria-label="Reviewer quality checklist">
      {CHECKLIST_CRITERIA.map((item) => (
        <label key={item.id} className="checklist-item">
          <input
            type="checkbox"
            checked={Boolean(checks[item.id])}
            onChange={() => onToggle(item.id)}
          />
          <span>{item.label}</span>
        </label>
      ))}
    </div>
  );
}
