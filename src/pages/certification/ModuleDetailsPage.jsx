import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Bot, CheckCircle2, ChevronRight, ExternalLink, FileText, Lock, Play } from 'lucide-react';
import { CERTIFICATIONS } from '../../data/certifications';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import '../../components/certification/certification.css';

const CONTENT_TABS = ['Video', 'PDF', 'Notes', 'Links'];

export function ModuleDetailsPage() {
  const { certId, moduleId } = useParams();
  const navigate = useNavigate();
  const { certProgress, markModuleContentComplete, openAiAssistant, addRecentItem } = useApp();

  const cert = CERTIFICATIONS.find((c) => c.id === certId) || CERTIFICATIONS[0];
  const mod = cert.modules.find((m) => m.id === moduleId) || cert.modules[0];
  const modProgress = certProgress[cert.id]?.[mod.id] || { unlocked: mod.order === 1 };

  const [activeTopicId, setActiveTopicId] = useState(mod.topics[0]?.id);
  const [activeTab, setActiveTab] = useState('Video');
  const [videoPlaying, setVideoPlaying] = useState(false);

  useEffect(() => {
    setActiveTopicId(mod.topics[0]?.id);
    setVideoPlaying(false);
    addRecentItem({
      id: `rec-${mod.id}`,
      type: 'module',
      title: `${cert.code} · Module ${mod.order}: ${mod.title}`,
      subtitle: mod.summary,
      path: `/certifications/${cert.id}/modules/${mod.id}`
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cert.id, mod.id]);

  if (!modProgress.unlocked) {
    return (
      <div className="page-container">
        <div className="card" style={{ maxWidth: 520, margin: '24px auto', textAlign: 'center' }}>
          <Lock size={28} color="#777777" style={{ marginBottom: 8 }} />
          <h1 className="page-title" style={{ marginBottom: 8 }}>
            Module {mod.order}: {mod.title} is Locked
          </h1>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: 16 }}>
            Pass the previous module assessment with at least {cert.passScore}% to unlock this module.
          </p>
          <Button variant="dark" onClick={() => navigate(`/certifications/${cert.id}`)}>
            Back to {cert.code} Modules
          </Button>
        </div>
      </div>
    );
  }

  const activeTopic = mod.topics.find((t) => t.id === activeTopicId) || mod.topics[0];

  return (
    <div className="page-container">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/certifications" className="breadcrumb-link">
          Certifications
        </Link>
        <ChevronRight size={13} />
        <Link to={`/certifications/${cert.id}`} className="breadcrumb-link">
          {cert.code}
        </Link>
        <ChevronRight size={13} />
        <span>
          Module {mod.order}: {mod.title}
        </span>
      </nav>

      <div className="module-details-layout">
        <aside className="topic-sidebar" aria-label="Module topic sections">
          <div className="topic-sidebar-heading">Module {mod.order}</div>
          <div className="topic-nav-list">
            {mod.topics.map((topic) => (
              <button
                key={topic.id}
                type="button"
                className={`topic-nav-btn ${
                  activeTopic?.id === topic.id ? 'topic-nav-btn-active' : ''
                }`}
                onClick={() => {
                  setActiveTopicId(topic.id);
                  setVideoPlaying(false);
                }}
              >
                {topic.title}
              </button>
            ))}
          </div>
        </aside>

        <section className="card">
          <div className="page-header" style={{ marginBottom: 12 }}>
            <div>
              <h1 className="page-title">{mod.title}</h1>
              <p className="page-subtitle">
                Topic: <strong>{activeTopic?.title}</strong> · {activeTopic?.duration}
              </p>
            </div>
            {modProgress.contentCompleted && (
              <Badge variant="success">
                <CheckCircle2 size={12} />
                Marked Completed
              </Badge>
            )}
          </div>

          <div className="content-tab-row" role="tablist" aria-label="Learning material formats">
            {CONTENT_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                className={`chip ${activeTab === tab ? 'chip-active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === 'Video' && (
            <div>
              <div className="video-player-placeholder">
                <button
                  type="button"
                  className="play-circle-btn"
                  onClick={() => setVideoPlaying((p) => !p)}
                  aria-label={videoPlaying ? 'Pause lesson preview' : 'Play lesson preview'}
                >
                  <Play size={20} fill={videoPlaying ? '#86BC25' : 'none'} />
                </button>
                <div style={{ fontWeight: 700, fontSize: 13 }}>{activeTopic?.videoTitle}</div>
                <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
                  {videoPlaying
                    ? `Playing lesson preview (${activeTopic?.videoDuration}) — Review key takeaways below.`
                    : `Video lesson · Duration ${activeTopic?.videoDuration}`}
                </div>
              </div>
              <h2 className="section-title">Lesson Summary</h2>
              <ul style={{ paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
                {activeTopic?.notes.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'PDF' && (
            <div className="card" style={{ backgroundColor: 'var(--color-surface)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <FileText size={20} color="#86BC25" />
                <div>
                  <div style={{ fontWeight: 700 }}>{activeTopic?.pdfTitle}</div>
                  <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
                    {activeTopic?.pdfSummary}
                  </div>
                </div>
              </div>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: 12 }}>
                Preview mode: Key study highlights extracted from the module workbook:
              </p>
              <ul style={{ paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
                {activeTopic?.keyPoints.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'Notes' && (
            <div>
              <h2 className="section-title">Structured Study Notes</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
                {activeTopic?.notes.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
              <div className="alert alert-info" style={{ marginBottom: 0 }}>
                <div>
                  <strong>Key Exam Takeaways</strong>
                  <ul style={{ paddingLeft: 18, marginTop: 6 }}>
                    {activeTopic?.keyPoints.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Links' && (
            <div>
              <h2 className="section-title">Reference Links</h2>
              {activeTopic?.links && activeTopic.links.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {activeTopic.links.map((lnk) => (
                    <a
                      key={lnk.label}
                      href={lnk.url}
                      target="_blank"
                      rel="noreferrer"
                      className="recent-item"
                    >
                      <span style={{ fontWeight: 600 }}>{lnk.label}</span>
                      <ExternalLink size={14} color="#596069" />
                    </a>
                  ))}
                </div>
              ) : (
                <p style={{ color: 'var(--color-text-muted)' }}>
                  No external documentation links required for this topic. Review the Study Notes tab
                  before starting the assessment.
                </p>
              )}
            </div>
          )}

          <div className="module-action-bar">
            <Button
              variant="primary"
              onClick={() =>
                openAiAssistant({
                  title: `${cert.code} · ${mod.title} (${activeTopic?.title})`,
                  topic: activeTopic?.title,
                  mode: 'assessment'
                })
              }
            >
              <Bot size={15} />
              Ask AI
            </Button>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <Button
                variant="outline"
                onClick={() => markModuleContentComplete(cert.id, mod.id)}
                disabled={modProgress.contentCompleted}
              >
                <CheckCircle2 size={14} />
                {modProgress.contentCompleted ? 'Completed' : 'Mark as completed'}
              </Button>
              <Button
                variant="dark"
                onClick={() =>
                  navigate(`/certifications/${cert.id}/modules/${mod.id}/assessment`)
                }
              >
                Start Assessment
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
