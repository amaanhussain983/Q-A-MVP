
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Lock,
  Sparkles,
  Play
} from 'lucide-react';

import { CERTIFICATIONS } from '../../data/certifications';
import { useApp } from '../../context/AppContext';
import '../../components/certification/certification.css';

const CONTENT_TABS = ['Video', 'PDF', 'Notes', 'Links'];

function getSavedLessons(certId, moduleId) {
  try {
    return JSON.parse(
      localStorage.getItem(`completed-lessons-${certId}-${moduleId}`) || '[]'
    );
  } catch {
    return [];
  }
}

export function ModuleDetailsPage() {
  const { certId, moduleId } = useParams();
  const navigate = useNavigate();

  const {
    certProgress,
    markModuleContentComplete,
    openAiAssistant,
    addRecentItem
  } = useApp();

  const cert =
    CERTIFICATIONS.find((c) => c.id === certId) || CERTIFICATIONS[0];

  const mod =
    cert.modules.find((m) => m.id === moduleId) || cert.modules[0];

  const topics = mod.topics || [];

  const [activeTopicId, setActiveTopicId] = useState(
    topics[0]?.id
  );

  const [activeTab, setActiveTab] = useState('Video');
  const [videoPlaying, setVideoPlaying] = useState(false);

  const [completedLessons, setCompletedLessons] = useState(
    () => getSavedLessons(cert.id, mod.id)
  );

  const modProgress = certProgress[cert.id]?.[mod.id] || {
    unlocked: mod.order === 1,
    contentCompleted: false
  };

  const activeIndex = Math.max(
    0,
    topics.findIndex((topic) => topic.id === activeTopicId)
  );

  const activeTopic = topics[activeIndex] || topics[0];

  const completedCount = completedLessons.length;

  const lessonProgress = topics.length
    ? Math.round((completedCount / topics.length) * 100)
    : 0;

  const isLessonCompleted = completedLessons.includes(activeTopic?.id);

  const isLastLesson = activeIndex === topics.length - 1;

  useEffect(() => {
    setActiveTopicId(topics[0]?.id);
    setActiveTab('Video');
    setVideoPlaying(false);
    setCompletedLessons(getSavedLessons(cert.id, mod.id));

    addRecentItem({
      id: `rec-${mod.id}`,
      type: 'module',
      title: `${cert.code} · Module ${mod.order}: ${mod.title}`,
      subtitle: mod.summary,
      path: `/certifications/${cert.id}/modules/${mod.id}`
    });

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cert.id, mod.id]);

  const handleSelectLesson = (topic) => {
    setActiveTopicId(topic.id);
    setActiveTab('Video');
    setVideoPlaying(false);
  };

  const toggleLessonCompletion = (topic) => {
    if (!topic) return;

    const nextCompleted = completedLessons.includes(topic.id)
      ? completedLessons.filter((id) => id !== topic.id)
      : [...completedLessons, topic.id];

    setCompletedLessons(nextCompleted);

    localStorage.setItem(
      `completed-lessons-${cert.id}-${mod.id}`,
      JSON.stringify(nextCompleted)
    );

    if (nextCompleted.length === topics.length && topics.length > 0) {
      markModuleContentComplete(cert.id, mod.id);
    }
  };

  const handleMarkComplete = () => {
    toggleLessonCompletion(activeTopic);
  };

  const handleNextLesson = () => {
    if (isLastLesson) {
      navigate(
        `/certifications/${cert.id}/modules/${mod.id}/assessment`
      );
      return;
    }

    const nextTopic = topics[activeIndex + 1];

    setActiveTopicId(nextTopic.id);
    setActiveTab('Video');
    setVideoPlaying(false);
  };

  const handleAskAI = () => {
    openAiAssistant({
      title: `${cert.code} · ${mod.title} · ${activeTopic?.title}`,
      topic: activeTopic?.title,
      mode: 'assessment'
    });
  };

  if (!modProgress.unlocked) {
    return (
      <div className="lesson-locked-page">
        <div className="lesson-locked-card">
          <Lock size={32} />
          <h1>Module {mod.order}: {mod.title} is locked</h1>
          <p>
            Pass the previous module assessment with at least
            {' '}{cert.passScore}% to unlock this module.
          </p>
          <button
            className="lesson-primary-button"
            onClick={() => navigate(`/certifications/${cert.id}`)}
          >
            Back to modules
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="lesson-page">

      {/* LEFT SIDEBAR */}
      <aside className="lesson-sidebar">

        <button
          className="lesson-back-button"
          onClick={() => navigate(`/certifications/${cert.id}`)}
        >
          <ArrowLeft size={18} />
          Back to modules
        </button>

        <div className="lesson-sidebar-module">
          <span>MODULE {mod.order}</span>
          <h2>{mod.title}</h2>
        </div>

        <div className="lesson-sidebar-progress">
          <div className="lesson-progress-info">
            <span>
              {completedCount} of {topics.length} lessons
            </span>
            <strong>{lessonProgress}%</strong>
          </div>

          <div className="lesson-progress-track">
            <div
              className="lesson-progress-fill"
              style={{ width: `${lessonProgress}%` }}
            />
          </div>
        </div>

        <div className="lesson-sidebar-list">
          {topics.map((topic, index) => {
            const completed = completedLessons.includes(topic.id);
            const active = activeTopic?.id === topic.id;

            return (
              <div
                key={topic.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  width: '100%'
                }}
              >
                <button
                  className={`lesson-sidebar-item ${
                    active ? 'lesson-sidebar-item-active' : ''
                  }`}
                  onClick={() => handleSelectLesson(topic)}
                  style={{
                    flex: 1,
                    minWidth: 0
                  }}
                >
                  <span
                    className={`lesson-sidebar-number ${
                      completed ? 'lesson-number-completed' : ''
                    }`}
                  >
                    {completed ? (
                      <Check size={15} />
                    ) : (
                      index + 1
                    )}
                  </span>

                  <span className="lesson-sidebar-item-content">
                    <strong>{topic.title}</strong>
                    <small>{topic.duration || 'Lesson'}</small>
                  </span>
                </button>

                {/* Lesson completion tick */}
                <button
                  type="button"
                  aria-label={
                    completed
                      ? `Mark ${topic.title} as incomplete`
                      : `Mark ${topic.title} as completed`
                  }
                  title={completed ? 'Completed' : 'Mark as completed'}
                  onClick={() => toggleLessonCompletion(topic)}
                  style={{
                    width: 30,
                    height: 30,
                    minWidth: 30,
                    borderRadius: '50%',
                    border: completed
                      ? '1px solid #86bc25'
                      : '1px solid #d1d5db',
                    background: completed ? '#86bc25' : '#e5e7eb',
                    color: completed ? '#ffffff' : '#6b7280',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    padding: 0
                  }}
                >
                  <Check size={15} strokeWidth={2.5} />
                </button>
              </div>
            );
          })}
        </div>
      </aside>

      {/* MAIN LESSON CONTENT */}
      <main className="lesson-main">

        <div className="lesson-main-inner">

          {/* LESSON HEADER */}
          <div className="lesson-header">

            <div className="lesson-heading-content">
              <span className="lesson-eyebrow">
                LESSON {activeIndex + 1} OF {topics.length}
              </span>

              <h1>{activeTopic?.title}</h1>
            </div>

            <div className="lesson-header-actions">

              <label className="lesson-complete-control">
                <input
                  type="checkbox"
                  checked={isLessonCompleted}
                  onChange={handleMarkComplete}
                />
                <span>Mark as completed</span>
              </label>

              {isLessonCompleted && (
                <span className="lesson-completed-badge">
                  COMPLETED
                </span>
              )}

              <button
                className="lesson-next-button"
                onClick={handleNextLesson}
              >
                {isLastLesson ? 'Take assessment' : 'Next lesson'}
                <ArrowRight size={18} />
              </button>

            </div>
          </div>

          {/* CONTENT TABS */}
          <div className="lesson-tabs" role="tablist">
            {CONTENT_TABS.map((tab) => (
              <button
                key={tab}
                role="tab"
                aria-selected={activeTab === tab}
                className={`lesson-tab ${
                  activeTab === tab ? 'lesson-tab-active' : ''
                }`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* VIDEO */}
          {activeTab === 'Video' && (
            <div className="lesson-video-section">

              <div className="lesson-video-player">
                <button
                  className="lesson-play-button"
                  onClick={() => setVideoPlaying(!videoPlaying)}
                  aria-label={videoPlaying ? 'Pause lesson' : 'Play lesson'}
                >
                  {videoPlaying ? (
                    <span className="lesson-pause-icon">Ⅱ</span>
                  ) : (
                    <Play size={25} fill="currentColor" />
                  )}
                </button>

                <span className="lesson-video-duration">
                  {activeTopic?.videoDuration || '08:24'}
                </span>
              </div>

              <div className="lesson-article">

                <h2>{activeTopic?.title}</h2>

                {activeTopic?.notes?.[0] && (
                  <p>{activeTopic.notes[0]}</p>
                )}

                {activeTopic?.keyPoints?.[0] && (
                  <div className="lesson-key-takeaway">
                    <strong>Key takeaway</strong>
                    <p>{activeTopic.keyPoints[0]}</p>
                  </div>
                )}

                {activeTopic?.notes?.length > 1 && (
                  <div className="lesson-extra-content">
                    <h2>Why this matters</h2>

                    {activeTopic.notes.slice(1).map((note, index) => (
                      <p key={index}>{note}</p>
                    ))}
                  </div>
                )}

                {activeTopic?.keyPoints?.length > 1 && (
                  <div className="lesson-extra-content">
                    <h2>Important points</h2>
                    <ul>
                      {activeTopic.keyPoints.slice(1).map((point, index) => (
                        <li key={index}>{point}</li>
                      ))}
                    </ul>
                  </div>
                )}

              </div>
            </div>
          )}

          {/* PDF */}
          {activeTab === 'PDF' && (
            <div className="lesson-resource-panel">
              <FileText size={28} />

              <h2>{activeTopic?.pdfTitle || 'Lesson PDF'}</h2>

              <p>
                {activeTopic?.pdfSummary ||
                  'Study the PDF material for this lesson.'}
              </p>

              <h3>Key study points</h3>

              <ul>
                {activeTopic?.keyPoints?.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
            </div>
          )}

          {/* NOTES */}
          {activeTab === 'Notes' && (
            <div className="lesson-article lesson-notes-panel">
              <h2>Study Notes</h2>

              {activeTopic?.notes?.map((note, index) => (
                <p key={index}>{note}</p>
              ))}

              <div className="lesson-key-takeaway">
                <strong>Key exam takeaways</strong>
                <ul>
                  {activeTopic?.keyPoints?.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* LINKS */}
          {activeTab === 'Links' && (
            <div className="lesson-resource-panel">
              <h2>Reference Links</h2>

              {activeTopic?.links?.length > 0 ? (
                activeTopic.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="lesson-reference-link"
                  >
                    {link.label}
                    <ExternalLink size={16} />
                  </a>
                ))
              ) : (
                <p>No reference links available for this lesson.</p>
              )}
            </div>
          )}

          {/* MODULE ASSESSMENT - BOTTOM */}
          <section className="lesson-assessment-card">

            <div className="lesson-assessment-info">
              <span>READY TO CHECK YOUR KNOWLEDGE?</span>

              <h2>Module assessment</h2>

              <p>
                {mod.questions?.length || 10} questions
                {' · '}
                {mod.assessmentDuration || 15} minutes
                {' · '}
                {cert.passScore}% to pass
              </p>
            </div>

            <button
              className="lesson-assessment-button"
              onClick={() =>
                navigate(
                  `/certifications/${cert.id}/modules/${mod.id}/assessment`
                )
              }
            >
              Take assessment
              <ArrowRight size={19} />
            </button>

          </section>

        </div>
      </main>

      {/* FLOATING ASK AI */}
      <button
        className="lesson-ai-floating-button"
        onClick={handleAskAI}
      >
      <Sparkles size={18} />        
       Ask AI
      </button>

    </div>
  );
}

function SparklesIcon() {
  return <Bot size={18} />;
}
