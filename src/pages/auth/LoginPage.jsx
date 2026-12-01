import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Eye,
  EyeOff,
  Lock,
  Sparkles,
  Users
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import './auth.css';

function BrandWordmark() {
  return (
    <div className="figma-wordmark">
      <span className="figma-wordmark-brand">Deloitte</span>
      <span className="figma-wordmark-dot" aria-hidden="true">
        .
      </span>
      <span className="figma-wordmark-sub">Learning</span>
    </div>
  );
}

function MicrosoftLogo() {
  return (
    <div className="figma-ms-logo" aria-hidden="true">
      <span style={{ backgroundColor: '#f25022' }} />
      <span style={{ backgroundColor: '#7fba00' }} />
      <span style={{ backgroundColor: '#00a4ef' }} />
      <span style={{ backgroundColor: '#ffb900' }} />
    </div>
  );
}

export function LoginPage() {
  const { login } = useApp();
  const navigate = useNavigate();

  // 'landing' | 'signin' | 'signup'
  const [view, setView] = useState('landing');
  const [showEmailForm, setShowEmailForm] = useState(false);

  const [name, setName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('employee');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const openAuthView = (targetView) => {
    setErrors({});
    setShowEmailForm(targetView === 'signup');
    setView(targetView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMicrosoftContinue = (targetRole = 'employee') => {
    login({
      identifier:
        targetRole === 'admin' ? 'reviewer.admin@deloitte.com' : 'john.doe@deloitte.com',
      name: targetRole === 'admin' ? 'Review Admin' : 'John Doe',
      role: targetRole
    });
    navigate(targetRole === 'admin' ? '/admin/review' : '/dashboard');
  };

  const validateAuthForm = (isSignup) => {
    const nextErrors = {};
    if (isSignup && name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!identifier.trim()) {
      nextErrors.identifier = 'Deloitte email or username is required.';
    } else if (
      identifier.includes('@') &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier.trim())
    ) {
      nextErrors.identifier = 'Please enter a valid email address.';
    }
    if (!password) {
      nextErrors.password = 'Password is required.';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }
    if (isSignup && confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const isSignup = view === 'signup';
    if (!validateAuthForm(isSignup)) return;
    login({ identifier, name, role });
    navigate(role === 'admin' ? '/admin/review' : '/dashboard');
  };

  if (view === 'landing') {
    return (
      <div className="figma-landing">
        <header className="landing-nav">
          <BrandWordmark />
          <button
            type="button"
            className="landing-signin-btn"
            onClick={() => openAuthView('signin')}
          >
            Sign in
          </button>
        </header>

        <section className="figma-hero">
          <div className="figma-hero-inner">
            <span className="figma-hero-badge">INTERNAL LEARNING PLATFORM</span>
            <h1 className="figma-hero-title">
              Prepare smarter for certifications and client interviews<span>.</span>
            </h1>
            <p className="figma-hero-subtitle">
              Build confidence with curated learning paths, realistic assessments, and knowledge
              shared by Deloitte practitioners.
            </p>
            <button
              type="button"
              className="figma-btn-primary"
              onClick={() => openAuthView('signin')}
            >
              <span>Sign in with Microsoft</span>
              <ArrowRight size={15} />
            </button>
            <small className="figma-hero-caption">Available to Deloitte employees only</small>
          </div>

          <div className="figma-hero-visual" aria-hidden="true">
            <div className="figma-hero-glow" />

            <div className="figma-score-ring">
              <div className="figma-score-ring-inner">
                <span className="figma-score-value">82%</span>
                <span className="figma-score-label">Assessment score</span>
              </div>
            </div>

            <div className="figma-float-card figma-float-card-a">
              <Check size={18} color="#86bc25" strokeWidth={2.5} />
              <div>
                <div className="figma-float-title">Module passed</div>
                <div className="figma-float-sub">Cloud Concepts</div>
              </div>
            </div>

            <div className="figma-float-card figma-float-card-b">
              <BookOpen size={18} color="#86bc25" strokeWidth={2} />
              <div>
                <div className="figma-float-title">240+ questions</div>
                <div className="figma-float-sub">From real interviews</div>
              </div>
            </div>
          </div>
        </section>

        <section className="figma-section">
          <div className="figma-section-inner">
            <span className="figma-eyebrow">WHY USE QUESTION BANK</span>
            <h2 className="figma-section-heading">One place to prepare with purpose</h2>

            <div className="figma-feature-grid">
              <article className="figma-feature-card">
                <div className="figma-icon-box">
                  <BookOpen size={22} />
                </div>
                <h3>Certification ready</h3>
                <p>
                  Follow structured paths, learn by module, and validate your knowledge with timed
                  assessments.
                </p>
              </article>

              <article className="figma-feature-card">
                <div className="figma-icon-box">
                  <Users size={22} />
                </div>
                <h3>Interview confident</h3>
                <p>
                  Practice questions contributed by teams across accounts, domains, and experience
                  levels.
                </p>
              </article>

              <article className="figma-feature-card">
                <div className="figma-icon-box">
                  <Sparkles size={22} />
                </div>
                <h3>AI-assisted learning</h3>
                <p>
                  Get clear explanations, explore concepts, and understand why an answer is right.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="figma-section-how">
          <div className="figma-section-inner">
            <span className="figma-eyebrow">HOW IT WORKS</span>
            <h2 className="figma-section-heading">From learning to confidence</h2>

            <div className="figma-steps-grid">
              <div className="figma-step">
                <span className="figma-step-num">01</span>
                <div className="figma-step-line" aria-hidden="true" />
                <h3>Choose your goal</h3>
                <p>Pick a certification or interview track.</p>
              </div>

              <div className="figma-step">
                <span className="figma-step-num">02</span>
                <div className="figma-step-line" aria-hidden="true" />
                <h3>Learn at your pace</h3>
                <p>Use videos, PDFs, notes, and resources.</p>
              </div>

              <div className="figma-step">
                <span className="figma-step-num">03</span>
                <div className="figma-step-line" aria-hidden="true" />
                <h3>Test your knowledge</h3>
                <p>Complete realistic timed assessments.</p>
              </div>

              <div className="figma-step">
                <span className="figma-step-num">04</span>
                <div className="figma-step-line" aria-hidden="true" />
                <h3>Track your progress</h3>
                <p>See strengths and keep improving.</p>
              </div>
            </div>
          </div>
        </section>

        <footer className="figma-footer">
          <BrandWordmark />
          <span>Internal use only · © 2025 Deloitte Touche Tohmatsu Limited</span>
        </footer>
      </div>
    );
  }

  const isSignup = view === 'signup';

  return (
    <div className="figma-login-page">
      <section className="figma-login-brand">
        <div className="figma-login-wordmark">
          <BrandWordmark />
        </div>

        <h1 className="figma-login-headline">
          Your next opportunity
          <br />
          starts with preparation<span>.</span>
        </h1>
        <p className="figma-login-sub">
          One secure place to prepare for certifications and client conversations.
        </p>
      </section>

      <section className="figma-login-panel">
        <button
          type="button"
          className="figma-back-link"
          onClick={() => openAuthView('landing')}
        >
          <ArrowLeft size={15} />
          <span>Back</span>
        </button>

        <div className="figma-login-card">
          <MicrosoftLogo />

          <h2>{isSignup ? 'Create account' : 'Sign in'}</h2>
          <p className="figma-login-card-sub">
            {isSignup
              ? 'Register with your Deloitte Microsoft account details.'
              : 'Use your Deloitte Microsoft account to continue.'}
          </p>

          {!isSignup && !showEmailForm && (
            <>
              <button
                type="button"
                className="figma-btn-primary figma-btn-primary-full figma-login-cta"
                onClick={() => handleMicrosoftContinue('employee')}
              >
                <span>Continue with Microsoft</span>
                <ArrowRight size={15} />
              </button>

              <div className="figma-security-note">
                <Lock size={17} color="#555555" style={{ flexShrink: 0, marginTop: 1 }} />
                <div>
                  <b>Secure enterprise sign-in</b>
                  <small>Authentication is managed through Microsoft Entra ID.</small>
                </div>
              </div>

              <small className="figma-legal-text">
                By continuing, you agree to Deloitte&apos;s acceptable use policy.
              </small>

              <div className="figma-auth-switch-links">
                <button
                  type="button"
                  className="figma-text-link"
                  onClick={() => openAuthView('signup')}
                >
                  New user? Create an employee account (Sign up)
                </button>
                <button
                  type="button"
                  className="figma-text-link"
                  onClick={() => {
                    setErrors({});
                    setShowEmailForm(true);
                  }}
                >
                  Sign in with email or username
                </button>
                <button
                  type="button"
                  className="figma-text-link"
                  onClick={() => handleMicrosoftContinue('admin')}
                >
                  Sign in as Admin Reviewer
                </button>
              </div>
            </>
          )}

          {(isSignup || showEmailForm) && (
            <>
              <form className="figma-signup-form" onSubmit={handleFormSubmit} noValidate>
                {isSignup && (
                  <div className="form-group">
                    <label className="form-label" htmlFor="auth-name">
                      Full Name
                    </label>
                    <input
                      id="auth-name"
                      type="text"
                      className="form-control"
                      placeholder="e.g. John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>
                )}

                <div className="form-group">
                  <label className="form-label" htmlFor="auth-identifier">
                    Deloitte Email or Username
                  </label>
                  <input
                    id="auth-identifier"
                    type="text"
                    className="form-control"
                    placeholder="john.doe@deloitte.com"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                  />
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

                {isSignup && (
                  <div className="form-group">
                    <label className="form-label" htmlFor="auth-confirm-password">
                      Confirm Password
                    </label>
                    <input
                      id="auth-confirm-password"
                      type={showPassword ? 'text' : 'password'}
                      className="form-control"
                      placeholder="Re-enter password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                    {errors.confirmPassword && (
                      <span className="form-error">{errors.confirmPassword}</span>
                    )}
                  </div>
                )}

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
                    <option value="employee">Employee (Learning &amp; Interview Prep)</option>
                    <option value="admin">Admin Reviewer (Question Queue &amp; Content)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="figma-btn-primary figma-btn-primary-full figma-login-cta"
                >
                  <span>{isSignup ? 'Create account' : 'Sign in'}</span>
                  <ArrowRight size={15} />
                </button>
              </form>

              <div className="figma-security-note">
                <Lock size={17} color="#555555" style={{ flexShrink: 0, marginTop: 1 }} />
                <div>
                  <b>Secure enterprise sign-in</b>
                  <small>Authentication is managed through Microsoft Entra ID.</small>
                </div>
              </div>

              <small className="figma-legal-text">
                By continuing, you agree to Deloitte&apos;s acceptable use policy.
              </small>

              <div className="figma-auth-switch-links">
                {isSignup ? (
                  <button
                    type="button"
                    className="figma-text-link"
                    onClick={() => openAuthView('signin')}
                  >
                    Already have an account? Back to Microsoft Sign in
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      className="figma-text-link"
                      onClick={() => {
                        setErrors({});
                        setShowEmailForm(false);
                      }}
                    >
                      Use Microsoft SSO instead
                    </button>
                    <button
                      type="button"
                      className="figma-text-link"
                      onClick={() => openAuthView('signup')}
                    >
                      New user? Create an employee account (Sign up)
                    </button>
                  </>
                )}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
