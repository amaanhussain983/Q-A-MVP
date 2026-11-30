import React, { useState } from 'react';
import { Plus, Upload } from 'lucide-react';
import { CERTIFICATIONS } from '../../data/certifications';
import { useApp } from '../../context/AppContext';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import '../../components/admin/admin.css';

const CONTENT_SECTIONS = ['Certifications', 'Modules', 'Assessments', 'Repository'];

export function AdminContentPage() {
  const { questions } = useApp();
  const [activeSection, setActiveSection] = useState('Modules');
  const [selectedFile, setSelectedFile] = useState('');
  const [az900Modules, setAz900Modules] = useState(
    CERTIFICATIONS[0].modules.map((m, i) => ({
      ...m,
      publishStatus: i < 2 ? 'Published' : 'Draft'
    }))
  );

  const toggleStatus = (id) => {
    setAz900Modules((prev) =>
      prev.map((m) =>
        m.id === id
          ? { ...m, publishStatus: m.publishStatus === 'Published' ? 'Draft' : 'Published' }
          : m
      )
    );
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Content management</h1>
          <p className="page-subtitle">
            Manage certification tracks, AZ-900 module publishing status, and study materials.
          </p>
        </div>
        <Button variant="primary" size="sm" onClick={() => setActiveSection('Modules')}>
          <Plus size={14} />
          Add module
        </Button>
      </div>

      <div className="chip-group" style={{ marginBottom: 18 }}>
        {CONTENT_SECTIONS.map((sec) => (
          <button
            key={sec}
            type="button"
            className={`chip ${activeSection === sec ? 'chip-active' : ''}`}
            onClick={() => setActiveSection(sec)}
          >
            {sec}
          </button>
        ))}
      </div>

      {activeSection === 'Modules' && (
        <div className="review-split-layout">
          <Card>
            <h2 className="section-title">AZ-900 modules</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {az900Modules.map((mod) => (
                <div
                  key={mod.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    padding: '10px 12px',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-default)'
                  }}
                >
                  <span style={{ fontWeight: 600 }}>{mod.title}</span>
                  <button
                    type="button"
                    style={{ background: 'transparent', border: 'none', padding: 0 }}
                    onClick={() => toggleStatus(mod.id)}
                    title="Click to toggle Published/Draft"
                  >
                    <Badge variant={mod.publishStatus === 'Published' ? 'primary' : 'neutral'}>
                      {mod.publishStatus}
                    </Badge>
                  </button>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="section-title">Upload content</h2>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 14 }}>
              PDF · PPT · Video · Links · Study notes
            </p>
            <div className="content-upload-box">
              <Upload size={22} color="#596069" style={{ marginBottom: 8 }} />
              <div style={{ marginBottom: 12, fontSize: 11, color: 'var(--color-text-muted)' }}>
                {selectedFile
                  ? `Selected for preview: ${selectedFile}`
                  : 'Choose a local study document to attach to the active module'}
              </div>
              <label className="btn btn-outline btn-sm" style={{ cursor: 'pointer' }}>
                Choose files
                <input
                  type="file"
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) setSelectedFile(file.name);
                  }}
                />
              </label>
            </div>
          </Card>
        </div>
      )}

      {activeSection === 'Certifications' && (
        <Card>
          <h2 className="section-title">Active Certifications ({CERTIFICATIONS.length})</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {CERTIFICATIONS.map((c) => (
              <div key={c.id} className="recent-item">
                <div>
                  <strong>{c.code}</strong> · {c.title}
                </div>
                <Badge variant="primary">{c.modules.length} modules</Badge>
              </div>
            ))}
          </div>
        </Card>
      )}

      {activeSection === 'Assessments' && (
        <Card>
          <h2 className="section-title">AZ-900 Module Assessments</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {CERTIFICATIONS[0].modules.map((m) => (
              <div key={m.id} className="recent-item">
                <span>
                  Module {m.order}: {m.title}
                </span>
                <Badge variant="neutral">{m.questions.length} MCQs · 70% pass mark</Badge>
              </div>
            ))}
          </div>
        </Card>
      )}

      {activeSection === 'Repository' && (
        <Card>
          <h2 className="section-title">Published Repository Questions ({questions.length})</h2>
          <p style={{ color: 'var(--color-text-muted)' }}>
            All approved employee submissions automatically appear in the employee Question Repository.
          </p>
        </Card>
      )}
    </div>
  );
}
