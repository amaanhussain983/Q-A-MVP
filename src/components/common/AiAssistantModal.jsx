import React, { useEffect, useState } from 'react';
import { Bot, Send, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SIMULATED_AI_PROMPTS, generateSimulatedAiResponse } from '../../data/mockTests';
import { Button } from './Button';
import './common.css';

export function AiAssistantModal() {
  const { aiModal, closeAiAssistant } = useApp();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (aiModal.isOpen) {
      setMessages([
        {
          id: 'welcome',
          sender: 'assistant',
          text: generateSimulatedAiResponse({
            prompt: '',
            contextTitle: aiModal.title,
            contextTopic: aiModal.topic,
            mode: aiModal.mode
          })
        }
      ]);
      setInput('');
    }
  }, [aiModal.isOpen, aiModal.title, aiModal.topic, aiModal.mode]);

  if (!aiModal.isOpen) return null;

  const handleAsk = (text) => {
    const query = text.trim();
    if (!query) return;

    const reply = generateSimulatedAiResponse({
      prompt: query,
      contextTitle: aiModal.title,
      contextTopic: aiModal.topic,
      mode: aiModal.mode
    });

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: query },
      { id: `a-${Date.now() + 1}`, sender: 'assistant', text: reply }
    ]);
    setInput('');
  };

  return (
    <div
      className="ai-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-assistant-title"
      onClick={closeAiAssistant}
    >
      <div className="ai-modal" onClick={(e) => e.stopPropagation()}>
        <div className="ai-modal-header">
          <div className="ai-modal-title" id="ai-assistant-title">
            <Bot size={18} color="#86BC25" />
            <span>Ask AI Study Assistant</span>
          </div>
          <button
            type="button"
            className="ai-modal-close"
            onClick={closeAiAssistant}
            aria-label="Close AI Assistant"
          >
            <X size={18} />
          </button>
        </div>

        {(aiModal.title || aiModal.topic) && (
          <div className="ai-modal-context">
            Topic: <strong>{aiModal.title || aiModal.topic}</strong>
          </div>
        )}

        <div className="ai-modal-body">
          {messages.map((msg) => (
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

        <div className="ai-prompt-chips">
          {SIMULATED_AI_PROMPTS.map((chip) => (
            <button
              key={chip}
              type="button"
              className="chip"
              onClick={() => handleAsk(chip)}
            >
              {chip}
            </button>
          ))}
        </div>

        <form
          className="ai-modal-footer"
          onSubmit={(e) => {
            e.preventDefault();
            handleAsk(input);
          }}
        >
          <input
            type="text"
            className="form-control"
            placeholder="Ask a follow-up question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="Ask AI follow-up question"
          />
          <Button type="submit" variant="primary" size="sm">
            <Send size={14} />
            Send
          </Button>
        </form>

        <div className="ai-disclaimer">
          Simulated AI assistant for frontend demonstration using predefined sample responses.
        </div>
      </div>
    </div>
  );
}
