import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ChevronRight, Plus, RotateCcw, Search, Sparkles } from 'lucide-react';
import { CLIENT_ACCOUNTS, INTERVIEW_LEVELS, TECHNOLOGIES } from '../../data/questions';
import { useApp } from '../../context/AppContext';
import { FilterChipGroup } from '../../components/interview/FilterChipGroup';
import { QuestionListItem } from '../../components/interview/QuestionListItem';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import '../../components/interview/interview.css';

export function QuestionRepositoryPage() {
  const { questions } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [level, setLevel] = useState(searchParams.get('level') || 'All');
  const [technology, setTechnology] = useState(searchParams.get('technology') || 'All');
  const [account, setAccount] = useState(searchParams.get('account') || 'All');
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');

  const filteredQuestions = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return questions.filter((q) => {
      if (level !== 'All' && q.level !== level) return false;
      if (technology !== 'All' && q.technology !== technology) return false;
      if (account !== 'All' && q.account !== account) return false;
      if (query) {
        const matchText =
          q.question.toLowerCase().includes(query) ||
          q.suggestedAnswer.toLowerCase().includes(query) ||
          (q.tags || []).some((t) => t.toLowerCase().includes(query));
        if (!matchText) return false;
      }
      return true;
    });
  }, [questions, level, technology, account, searchTerm]);

  const handleReset = () => {
    setLevel('All');
    setTechnology('All');
    setAccount('All');
    setSearchTerm('');
  };

  return (
    <div className="page-container">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/interview" className="breadcrumb-link">
          Interview Prep
        </Link>
        <ChevronRight size={13} />
        <span>Question Repository</span>
      </nav>

      <div className="page-header">
        <div>
          <h1 className="page-title">Question Repository</h1>
          <p className="page-subtitle">
            Filter previously asked client interview questions and inspect suggested answers or AI explanations.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="outline" size="sm" onClick={() => navigate('/interview/mock-test')}>
            <Sparkles size={14} />
            Take Mock Test
          </Button>
          <Button variant="primary" size="sm" onClick={() => navigate('/contribute')}>
            <Plus size={14} />
            Contribute Question
          </Button>
        </div>
      </div>

      <Card style={{ marginBottom: 18 }}>
        <div className="filter-section">
          <FilterChipGroup
            label="Level"
            options={INTERVIEW_LEVELS}
            selected={level}
            onSelect={setLevel}
          />
          <FilterChipGroup
            label="Technology"
            options={TECHNOLOGIES}
            selected={technology}
            onSelect={setTechnology}
          />
          <FilterChipGroup
            label="Account"
            options={CLIENT_ACCOUNTS}
            selected={account}
            onSelect={setAccount}
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <div className="cert-search-bar" style={{ flex: 1, minWidth: 220, marginBottom: 0 }}>
            <Search size={14} className="cert-search-icon" />
            <input
              type="search"
              className="form-control"
              placeholder="Search questions, answers, or tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search interview questions"
            />
          </div>
          <Button variant="outline" size="sm" onClick={handleReset}>
            <RotateCcw size={13} />
            Reset Filters
          </Button>
        </div>
      </Card>

      <div style={{ fontWeight: 700, marginBottom: 10 }}>
        {filteredQuestions.length} question{filteredQuestions.length === 1 ? '' : 's'}
      </div>

      {filteredQuestions.length === 0 ? (
        <Card>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: 10 }}>
            No questions match the selected filters.
          </p>
          <Button variant="outline" size="sm" onClick={handleReset}>
            Clear all filters
          </Button>
        </Card>
      ) : (
        <div className="question-list">
          {filteredQuestions.map((item) => (
            <QuestionListItem
              key={item.id}
              item={item}
              onOpenDetail={() => navigate(`/interview/question/${item.id}`)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
