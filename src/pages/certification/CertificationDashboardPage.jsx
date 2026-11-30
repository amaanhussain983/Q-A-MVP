import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { CERTIFICATIONS } from '../../data/certifications';
import { useApp } from '../../context/AppContext';
import { CertificationCard } from '../../components/certification/CertificationCard';
import '../../components/certification/certification.css';

export function CertificationDashboardPage() {
  const { certProgress } = useApp();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const filtered = CERTIFICATIONS.filter((cert) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      cert.code.toLowerCase().includes(q) ||
      cert.title.toLowerCase().includes(q) ||
      cert.description.toLowerCase().includes(q)
    );
  });

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Certifications</h1>
          <p className="page-subtitle">
            Select a certification path to complete learning modules and unlock assessments sequentially.
          </p>
        </div>
      </div>

      <div className="cert-search-bar">
        <Search size={15} className="cert-search-icon" />
        <input
          type="search"
          className="form-control"
          placeholder="Search certifications (e.g., AZ-900, Azure, AWS)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search certifications"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="card">
          No certifications matched "{query}". Try searching for AZ-900 or Cloud.
        </div>
      ) : (
        <div className="grid-3">
          {filtered.map((cert) => {
            const modMap = certProgress[cert.id] || {};
            const completedCount = cert.modules.filter((m) => modMap[m.id]?.assessmentPassed).length;
            return (
              <CertificationCard
                key={cert.id}
                certification={cert}
                completedCount={completedCount}
                onOpen={() => navigate(`/certifications/${cert.id}`)}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
