import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Search, Sparkles } from 'lucide-react';
import { CLIENT_ACCOUNTS, INTERVIEW_LEVELS, TECHNOLOGIES } from '../../data/questions';
import { useApp } from '../../context/AppContext';
import { FilterChipGroup } from '../../components/interview/FilterChipGroup';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import '../../components/interview/interview.css';

export function InterviewPrepPage() {
  const { questions } = useApp();
  const navigate = useNavigate();

  const [level, setLevel] = useState('L4');
  const [technology, setTechnology] = useState('Spring Boot');
  const [account, setAccount] = useState('MBRDI');
  const [keyword, setKeyword] = useState('');

  const matchingCount = useMemo(() => {
    return questions.filter((q) => {
      if (level !== 'All' && q.level !== level) return false;
      if (technology !== 'All' && q.technology !== technology) return false;
      if (account !== 'All' && q.account !== account) return false;
      if (keyword.trim() && !q.question.toLowerCase().includes(keyword.trim().toLowerCase())) {
        return false;
      }
      return true;
    }).length;
  }, [questions, level, technology, account, keyword]);

  const handleContinue = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (level !== 'All') params.set('level', level);
    if (technology !== 'All') params.set('technology', technology);
    if (account !== 'All') params.set('account', account);
    if (keyword.trim()) params.set('q', keyword.trim());
    navigate(`/interview/repository?${params.toString()}`);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Interview Prep</h1>
          <p className="page-subtitle">
            Choose your target interview level, technology domain, and client account to browse verified questions.
          </p>
        </div>
        <Button variant="outline" onClick={() => navigate('/interview/mock-test')}>
          <Sparkles size={14} />
          Mock Test & AI Analysis
        </Button>
      </div>

      <div className="grid-2" style={{ gridTemplateColumns: '1.5fr 1fr', alignItems: 'start' }}>
        <Card>
          <form onSubmit={handleContinue}>
            <div className="filter-section">
              <FilterChipGroup
                label="Level"
                options={INTERVIEW_LEVELS}
                selected={level}
                onSelect={setLevel}
              />

              <FilterChipGroup
                label="Technology / Domain"
                options={TECHNOLOGIES}
                selected={technology}
                onSelect={setTechnology}
              />

              <FilterChipGroup
                label="Client Account"
                options={CLIENT_ACCOUNTS}
                selected={account}
                onSelect={setAccount}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="prep-keyword">
                Keyword (optional)
              </label>
              <div className="cert-search-bar" style={{ marginBottom: 0 }}>
                <Search size={14} className="cert-search-icon" />
                <input
                  id="prep-keyword"
                  type="search"
                  className="form-control"
                  placeholder="e.g., Spring Boot, Kubernetes, REST, Terraform..."
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
              <span style={{ fontSize: 12, fontWeight: 600 }}>
                {matchingCount} matching question{matchingCount === 1 ? '' : 's'} found
              </span>
              <div style={{ display: 'flex', gap: 8 }}>
                <Button
                  variant="outline"
                  onClick={() => {
                    setLevel('All');
                    setTechnology('All');
                    setAccount('All');
                    setKeyword('');
                  }}
                >
                  View All ({questions.length})
                </Button>
                <Button type="submit" variant="primary">
                  Search / Continue
                  <ArrowRight size={14} />
                </Button>
              </div>
            </div>
          </form>
        </Card>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Card>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <BookOpen size={17} color="#86BC25" />
              <h2 className="section-title" style={{ marginBottom: 0 }}>
                Question Repository
              </h2>
            </div>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 14 }}>
              Browse all {questions.length} peer-contributed and admin-approved questions across Sony, MBRDI, Caterpillar, and Unilever.
            </p>
            <Button variant="dark" block onClick={() => navigate('/interview/repository')}>
              Browse Full Repository
            </Button>
          </Card>

          <Card>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <Sparkles size={17} color="#86BC25" />
              <h2 className="section-title" style={{ marginBottom: 0 }}>
                Take Mock Test & AI Review
              </h2>
            </div>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 14 }}>
              Test your readiness with scenario MCQs, get instant score analysis, spot weak areas, and practice similar questions.
            </p>
            <Button variant="outline" block onClick={() => navigate('/interview/mock-test')}>
              Start Mock Test
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
