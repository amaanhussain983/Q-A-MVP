import React from 'react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { ProgressBar } from '../common/ProgressBar';
import './certification.css';

export function CertificationCard({ certification, completedCount, onOpen }) {
  const totalModules = certification.modules.length;
  const percent = totalModules > 0 ? Math.round((completedCount / totalModules) * 100) : 0;
  const hasStarted = completedCount > 0;

  return (
    <Card className="cert-card" interactive>
      <div>
        <Badge variant="dark">{certification.category}</Badge>
        <h2 className="cert-code">{certification.code}</h2>
        <div className="cert-name">{certification.title}</div>
        <div className="cert-meta">{totalModules} modules · Pass threshold {certification.passScore}%</div>
        <p style={{ color: 'var(--color-text-muted)', marginTop: 8 }}>{certification.description}</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <ProgressBar
          value={percent}
          rightLabel={`${percent}% complete`}
          ariaLabel={`${certification.code} completion`}
        />
        <Button variant={hasStarted ? 'dark' : 'outline'} block onClick={onOpen}>
          {hasStarted ? 'Continue' : 'Start'}
        </Button>
      </div>
    </Card>
  );
}
