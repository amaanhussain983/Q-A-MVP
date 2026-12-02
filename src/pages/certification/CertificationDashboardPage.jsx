
import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { CERTIFICATIONS } from '../../data/certifications';
import { useApp } from '../../context/AppContext';
import { CertificationCard } from '../../components/certification/CertificationCard';
import '../../components/certification/certification.css';

export function CertificationDashboardPage() {
  const { certProgress } = useApp();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');

  // Search certifications
  const filteredCertifications = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) return CERTIFICATIONS;

    return CERTIFICATIONS.filter((cert) =>
      [
        cert.title,
        cert.code,
        cert.category,
        cert.description
      ]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(query))
    );
  }, [searchTerm]);

  // Calculate completed modules
  const getCompletedCount = (cert) => {
    const moduleProgress = certProgress[cert.id] || {};

    return cert.modules.filter(
      (module) => moduleProgress[module.id]?.assessmentPassed === true
    ).length;
  };

  // Navigate to certification modules
  const handleOpenCertification = (cert) => {
    navigate(`/certifications/${cert.id}`);
  };

  return (
    <div className="page-container cert-dashboard">

      {/* Dashboard Heading */}
      <section className="cert-dashboard-heading">
        <span className="cert-eyebrow">
          CERTIFICATIONS
        </span>

        <h1>
          Build skills. Earn credentials.
        </h1>

        <p>
          Choose a certification path and learn at your own pace.
        </p>
      </section>

      {/* Search Toolbar */}
      <section className="cert-toolbar">

        <div className="cert-search-wrapper">
          <Search size={19} />

          <input
            type="search"
            placeholder="Search certifications"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search certifications"
          />
        </div>

        <span className="cert-path-count">
          {filteredCertifications.length}{' '}
          certification path
          {filteredCertifications.length !== 1 ? 's' : ''}
        </span>

      </section>

      {/* Certification Cards */}
      {filteredCertifications.length > 0 ? (
        <section className="cert-dashboard-grid">

          {filteredCertifications.map((cert) => (
            <CertificationCard
              key={cert.id}
              certification={cert}
              completedCount={getCompletedCount(cert)}
              onOpen={() => handleOpenCertification(cert)}
            />
          ))}

        </section>
      ) : (
        <div className="cert-empty">
          <h3>No certifications found</h3>

          <p>
            Try searching with a different certification name or code.
          </p>
        </div>
      )}

    </div>
  );
}
