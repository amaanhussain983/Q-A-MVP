import React from 'react';

export function Card({ children, compact = false, interactive = false, className = '', ...props }) {
  const classes = [
    'card',
    compact ? 'card-compact' : '',
    interactive ? 'card-interactive' : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
}
