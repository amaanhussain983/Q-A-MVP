import React from 'react';

export function FilterChipGroup({ label, options, selected, onSelect, includeAll = true }) {
  const items = includeAll ? ['All', ...options] : options;

  return (
    <div className="filter-row">
      <span className="filter-label">{label}</span>
      <div className="chip-group" role="group" aria-label={label}>
        {items.map((opt) => {
          const isActive = selected === opt;
          return (
            <button
              key={opt}
              type="button"
              className={`chip ${isActive ? 'chip-active' : ''}`}
              aria-pressed={isActive}
              onClick={() => onSelect(opt)}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
