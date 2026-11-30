import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, ShieldCheck, User } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { ProgressBar } from '../../components/common/ProgressBar';
import './auth.css';

export function LoginPage() {
  const { login } = useApp();
  const navigate = useNavigate();

  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [name, setName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('employee');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};
    if (mode === 'signup' && name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!identifier.trim()) {
      nextErrors.identifier = 'Email or username is required.';
    } else if (identifier.includes('@') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier.trim())) {
      nextErrors.identifier = 'Please enter a valid email address.';
    }
    if (!password) {
      nextErrors.password = 'Password is required.';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    login({ identifier, name, role });
    navigate(role === 'admin' ? '/admin/review' : '/dashboard');
  };

  const handleQuickDemo = (demoRole) => {
    login({
      identifier: demoRole === 'admin' ? 'reviewer.admin@deloitte.com' : 'john.doe@deloitte.com',
      name: demoRole === 'admin' ? 'Review Admin' : 'John Doe',
      role: demoRole
    });
    navigate(demoRole === 'admin' ? '/admin/review' : '/dashboard');
  };

  return (
    <div className="auth-page">
      <header className="auth-topbar">
        <div className="auth-topbar-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 16 }}>
            <span>Deloitte</span>
            <span className="brand-dot" aria-hidden="true" />
            <span className="brand-sub">Internal Question Bank</span>
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={() => document.getElementById('auth-identifier')?.focus()}
          >
            Sign in
          </Button>
        </div>
      </header>

      <section className="auth-hero-banner">
        <div className="auth-hero-inner">
          <div>
            <h1 className="auth-hero-title">
              Prepare smarter for certifications and <span>client interviews.</span>
            </h1>
            <p className="auth-hero-sub">
              One place for structured certification modules, filtered past client interview
              questions, simulated AI study guidance, and peer question contributions.
            </p>
          </div>
          <div className="auth-preview-stack" aria-hidden="true">
            <div className="auth-preview-card">
              <div style={{ fontWeight: 700, marginBottom: 6 }}>AZ-900 · Module 2</div>
              <ProgressBar value={25} rightLabel="25% complete" />
            </div>
            <div className="auth-preview-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <div>
                <div style={{ fontSize: 10, color: '#596069' }}>L4 · Spring Boot · MBRDI</div>
                <div style={{ fontWeight: 700 }}>Explain auto-configuration</div>
              </div>
              <span className="badge badge-primary">AI explanation</span>
            </div>
          </div>
        </div>
      </section>

      <div className="auth-stepper" aria-label="How it works">
        <div className="auth-step-item">
          <span className="auth-step-num">1</span>
          <span>Sign in</span>
        </div>
        <div className="auth-step-item">
          <span className="auth-step-num">2</span>
          <span>Choose a path</span>
        </div>
        <div className="auth-step-item">
          <span className="auth-step-num">3</span>
          <span>Practice and learn</span>
        </div>
        <div className="auth-step-item">
          <span className="auth-step-num">4</span>
          <span>Contribute</span>
        </div>
      </div>

      <main className="auth-main">
        <div className="auth-split-card">
          <div className="auth-brand-panel">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 18, fontWeight: 700 }}>
                <span>Deloitte</span>
                <span className="brand-dot" aria-hidden="true" />
              </div>
              <div className="auth-brand-heading">
                Internal Question
                <span>Bank</span>
              </div>
              <p className="auth-brand-copy">
                Certifications and client interviews, in one place.
              </p>
            </div>
            <div className="auth-brand-meta">
              Internal use only · Secured by Microsoft Entra ID (Demo Auth)
            </div>
          </div>

          <div className="auth-form-panel">
            <div className="auth-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                className={`auth-tab ${mode === 'login' ? 'auth-tab-active' : ''}`}
                onClick={() => {
                  setMode('login');
                  setErrors({});
                }}
              >
                Sign In
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'signup'}
                className={`auth-tab ${mode === 'signup' ? 'auth-tab-active' : ''}`}
                onClick={() => {
                  setMode('signup');
                  setErrors({});
                }}
              >
                Sign Up
              </button>
            </div>

            <h2 className="page-title" style={{ marginBottom: 4 }}>
              {mode === 'login' ? 'Sign in' : 'Create employee account'}
            </h2>
            <p className="page-subtitle" style={{ marginBottom: 16 }}>
              {mode === 'login'
                ? 'Use your Deloitte email or username to continue.'
                : 'Register with your corporate email to track prep progress.'}
            </p>

            <form onSubmit={handleSubmit} noValidate>
              {mode === 'signup' && (
                <div className="form-group">
                  <label className="form-label" htmlFor="auth-name">
                    Full Name
                  </label>
                  <div className="password-input-wrap">
                    <input
                      id="auth-name"
                      type="text"
                      className="form-control"
                      placeholder="e.g. John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                    <User
                      size={14}
                      style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', color: '#8c959f' }}
                    />
                  </div>
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>
              )}

              <div className="form-group">
                <label className="form-label" htmlFor="auth-identifier">
                  Email or Username
                </label>
                <div className="password-input-wrap">
                  <input
                    id="auth-identifier"
                    type="text"
                    className="form-control"
                    placeholder="john.doe@deloitte.com or jdoe"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                  />
                  <Mail
                    size={14}
                    style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', color: '#8c959f' }}
                  />
                </div>
                {errors.identifier && <span className="form-error">{errors.identifier}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="auth-password">
                  Password
                </label>
                <div className="password-input-wrap">
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    className="form-control"
                    placeholder="Minimum 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="password-toggle-btn"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {errors.password && <span className="form-error">{errors.password}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="auth-role">
                  Access Role
                </label>
                <select
                  id="auth-role"
                  className="form-control"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="employee">Employee (Learning & Interview Prep)</option>
                  <option value="admin">Admin Reviewer (Question Queue & Content)</option>
                </select>
              </div>

              <Button type="submit" variant="dark" block>
                <Lock size={14} />
                {mode === 'login' ? 'Login' : 'Create Account'}
              </Button>
            </form>

            <div className="auth-divider">or quick demo access</div>

            <div className="demo-login-row">
              <Button variant="primary" size="sm" onClick={() => handleQuickDemo('employee')}>
                Demo Employee (JD)
              </Button>
              <Button variant="outline" size="sm" onClick={() => handleQuickDemo('admin')}>
                <ShieldCheck size={14} />
                Demo Admin Reviewer
              </Button>
            </div>
          </div>
        </div>
      </main>

      <section className="auth-pillars">
        <div className="grid-3">
          <Card compact>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
              <span className="auth-step-num" style={{ width: 10, height: 10 }} />
              <strong>Certification Prep</strong>
            </div>
            <p style={{ color: 'var(--color-text-muted)' }}>
              Structured modules, assessments and progress tracking. Pass 70% to unlock the next module.
            </p>
          </Card>
          <Card compact>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
              <span className="auth-step-num" style={{ width: 10, height: 10 }} />
              <strong>Interview Prep</strong>
            </div>
            <p style={{ color: 'var(--color-text-muted)' }}>
              Filter past client questions by level (L1–L4), technology domain, and client account.
            </p>
          </Card>
          <Card compact>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
              <span className="auth-step-num" style={{ width: 10, height: 10 }} />
              <strong>Ask AI</strong>
            </div>
            <p style={{ color: 'var(--color-text-muted)' }}>
              Simulated AI explanations, suggested answers, mock tests, and targeted practice questions.
            </p>
          </Card>
        </div>
      </section>
    </div>
  );
}
