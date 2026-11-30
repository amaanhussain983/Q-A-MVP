import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, Bot, ChevronRight, Send, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SIMULATED_AI_PROMPTS, generateSimulatedAiResponse } from '../../data/mockTests';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { MockTestWidget } from '../../components/interview/MockTestWidget';
import '../../components/interview/interview.css';

export function AiMockTestPage({ mode = 'question' }) {
  const { questionId } = useParams();
  const navigate = useNavigate();
  const { questions, openAiAssistant, addRecentItem } = useApp();

  const activeQuestion =
    questions.find((q) => q.id === questionId) || questions[0];

  const [activeTab, setActiveTab] = useState(
    mode === 'mock-test' ? 'Mock Test' : 'Suggested answer'
  );
  const [aiInput, setAiInput] = useState('');
  const [chatMessages, setChatMessages] = useState([]);

  useEffect(() => {
    setActiveTab(mode === 'mock-test' ? 'Mock Test' : 'Suggested answer');
  }, [mode]);

  useEffect(() => {
    if (mode !== 'mock-test' && activeQuestion) {
      addRecentItem({
        id: `rec-${activeQuestion.id}`,
        type: 'question',
        title: activeQuestion.question,
        subtitle: `${activeQuestion.level} · ${activeQuestion.technology} · ${activeQuestion.account}`,
        path: `/interview/question/${activeQuestion.id}`
      });

      setChatMessages([
        {
          id: 'init',
          sender: 'assistant',
          text: generateSimulatedAiResponse({
            prompt: '',
            contextTitle: activeQuestion.question,
            contextTopic: activeQuestion.technology
          })
        }
      ]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeQuestion?.id, mode]);

  const similarList = activeQuestion
    ? questions
        .filter(
          (q) =>
            q.id !== activeQuestion.id &&
            (activeQuestion.similarIds?.includes(q.id) ||
              q.technology === activeQuestion.technology)
        )
        .slice(0, 3)
    : [];

  const handleAskInline = (queryText) => {
    const trimmed = queryText.trim();
    if (!trimmed) return;
    const reply = generateSimulatedAiResponse({
      prompt: trimmed,
      contextTitle: activeQuestion?.question,
      contextTopic: activeQuestion?.technology
    });
    setChatMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed },
      { id: `a-${Date.now() + 1}`, sender: 'assistant', text: reply }
    ]);
    setAiInput('');
  };

  if (mode === 'mock-test' || activeTab === 'Mock Test') {
    return (
      <div className="page-container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/interview" className="breadcrumb-link">
            Interview Prep
          </Link>
          <ChevronRight size={13} />
          <span>AI Assistance & Mock Test</span>
        </nav>

        <div className="page-header">
          <div>
            <h1 className="page-title">Mock Test & AI Score Analysis</h1>
            <p className="page-subtitle">
              Practice client interview questions, review weak areas, and receive simulated AI feedback.
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={() => navigate('/interview/repository')}>
            Back to Question Repository
          </Button>
        </div>

        <MockTestWidget />
      </div>
    );
  }

  return (
    <div className="page-container">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/interview" className="breadcrumb-link">
          Interview Prep
        </Link>
        <ChevronRight size={13} />
        <Link to="/interview/repository" className="breadcrumb-link">
          {activeQuestion.level} · {activeQuestion.technology} · {activeQuestion.account}
        </Link>
      </nav>

      <div className="page-header">
        <div>
          <h1 className="page-title">{activeQuestion.question}</h1>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
            <Badge variant="neutral">{activeQuestion.technology}</Badge>
            <Badge variant="neutral">{activeQuestion.account}</Badge>
            <Badge variant="neutral">{activeQuestion.level}</Badge>
            <Badge
              variant={
                activeQuestion.difficulty === 'Easy'
                  ? 'success'
                  : activeQuestion.difficulty === 'Hard'
                  ? 'danger'
                  : 'warning'
              }
            >
              {activeQuestion.difficulty}
            </Badge>
          </div>
        </div>
        <Button variant="dark" size="sm" onClick={() => navigate('/interview/mock-test')}>
          <Sparkles size={14} />
          Take Mock Test
        </Button>
      </div>

      <div className="question-detail-grid">
        <Card>
          <div className="detail-tabs" role="tablist">
            {['Suggested answer', 'AI explanation', 'Similar questions', 'Ask AI agent'].map(
              (tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  className={`detail-tab-btn ${
                    activeTab === tab ? 'detail-tab-btn-active' : ''
                  }`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              )
            )}
          </div>

          {activeTab === 'Suggested answer' && (
            <div>
              <p style={{ lineHeight: 1.6 }}>{activeQuestion.suggestedAnswer}</p>
            </div>
          )}

          {activeTab === 'AI explanation' && (
            <div>
              <div className="alert alert-info" style={{ marginBottom: 12 }}>
                <Bot size={16} color="#86BC25" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  Simulated AI Breakdown — tailored for {activeQuestion.account} ({activeQuestion.level})
                </span>
              </div>
              <p style={{ lineHeight: 1.6 }}>{activeQuestion.aiExplanation}</p>
            </div>
          )}

          {activeTab === 'Similar questions' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {similarList.length === 0 ? (
                <p style={{ color: 'var(--color-text-muted)' }}>
                  No additional similar questions found in this category yet.
                </p>
              ) : (
                similarList.map((sq) => (
                  <Link
                    key={sq.id}
                    to={`/interview/question/${sq.id}`}
                    className="similar-link-item"
                  >
                    <span>{sq.question}</span>
                    <ArrowRight size={13} />
                  </Link>
                ))
              )}
            </div>
          )}

          {activeTab === 'Ask AI agent' && (
            <div className="inline-ai-chat">
              <div className="inline-ai-messages">
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`ai-message ${
                      msg.sender === 'user' ? 'ai-message-user' : 'ai-message-assistant'
                    }`}
                  >
                    {msg.text}
                  </div>
                ))}
              </div>

              <div className="chip-group">
                {SIMULATED_AI_PROMPTS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    className="chip"
                    onClick={() => handleAskInline(chip)}
                  >
                    {chip}
                  </button>
                ))}
              </div>

              <form
                style={{ display: 'flex', gap: 8 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAskInline(aiInput);
                }}
              >
                <input
                  type="text"
                  className="form-control"
                  placeholder="Ask the simulated AI study assistant..."
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  aria-label="Ask AI agent"
                />
                <Button type="submit" variant="primary" size="sm">
                  <Send size={13} />
                  Ask
                </Button>
              </form>
              <span style={{ fontSize: 10, color: 'var(--color-text-muted)' }}>
                Simulated AI responses using predefined sample templates. No external AI API connected.
              </span>
            </div>
          )}
        </Card>

        <aside style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Card>
            <h2 className="section-title">Similar questions</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
              {similarList.map((sq) => (
                <Link
                  key={sq.id}
                  to={`/interview/question/${sq.id}`}
                  className="similar-link-item"
                >
                  <span>{sq.question}</span>
                  <ArrowRight size={13} />
                </Link>
              ))}
            </div>
            <Button
              variant="primary"
              block
              onClick={() =>
                openAiAssistant({
                  title: activeQuestion.question,
                  topic: activeQuestion.technology
                })
              }
            >
              <Bot size={14} />
              Ask AI
            </Button>
          </Card>

          <Card compact>
            <h2 className="section-title" style={{ marginBottom: 6 }}>
              Test Your Readiness
            </h2>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 10 }}>
              Launch a timed mock quiz and get instant weak-area diagnostics.
            </p>
            <Button variant="outline" block onClick={() => navigate('/interview/mock-test')}>
              Open Mock Test
            </Button>
          </Card>
        </aside>
      </div>
    </div>
  );
}
