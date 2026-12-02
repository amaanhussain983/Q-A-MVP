
import React, { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Download,
  Plus,
  Search,
  FileSpreadsheet,
  FileText
} from 'lucide-react';

import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

import {
  CLIENT_ACCOUNTS,
  INTERVIEW_LEVELS,
  TECHNOLOGIES
} from '../../data/questions';

import { useApp } from '../../context/AppContext';
import { Button } from '../../components/common/Button';
import { QuestionListItem } from '../../components/interview/QuestionListItem';
import '../../components/interview/interview.css';

export function QuestionRepositoryPage() {
  const { questions } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [technology, setTechnology] = useState(
    searchParams.get('technology') || 'All'
  );
  const [account, setAccount] = useState(
    searchParams.get('account') || 'All'
  );
  const [level, setLevel] = useState(
    searchParams.get('level') || 'All'
  );

  const filteredQuestions = useMemo(() => {
    const query = search.trim().toLowerCase();

    return questions.filter((q) => {
      if (technology !== 'All' && q.technology !== technology) return false;
      if (account !== 'All' && q.account !== account) return false;
      if (level !== 'All' && q.level !== level) return false;

      if (query) {
        const searchable = [
          q.question,
          q.suggestedAnswer,
          q.technology,
          q.account,
          q.level,
          ...(q.tags || [])
        ].filter(Boolean).join(' ').toLowerCase();

        if (!searchable.includes(query)) return false;
      }

      return true;
    });
  }, [questions, search, technology, account, level]);

  // Export headers and filtered question data
  const exportHeaders = [
    'Question',
    'Technology',
    'Account',
    'Designation',
    'Difficulty',
    'Suggested Answer'
  ];

  const exportRows = filteredQuestions.map((q) => [
    q.question,
    q.technology,
    q.account,
    q.designation || q.level,
    q.difficulty,
    q.suggestedAnswer
  ]);

  // Download CSV
  const downloadCSV = () => {
    const escapeCSV = (value) =>
      `"${String(value ?? '').replace(/"/g, '""')}"`;

    const csv = [exportHeaders, ...exportRows]
      .map((row) => row.map(escapeCSV).join(','))
      .join('\r\n');

    const blob = new Blob(['\uFEFF' + csv], {
      type: 'text/csv;charset=utf-8;'
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'interview-questions.csv';
    link.click();

    URL.revokeObjectURL(url);
  };

  // Download Excel
  const downloadExcel = () => {
    const worksheet = XLSX.utils.aoa_to_sheet([
      exportHeaders,
      ...exportRows
    ]);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      'Interview Questions'
    );

    XLSX.writeFile(workbook, 'interview-questions.xlsx');
  };

  // Download PDF
  const downloadPDF = () => {
    const doc = new jsPDF('landscape');

    doc.setFontSize(16);
    doc.text('Interview Question Repository', 14, 15);

    autoTable(doc, {
      head: [exportHeaders],
      body: exportRows,
      startY: 22,
      styles: {
        fontSize: 8,
        cellPadding: 3,
        overflow: 'linebreak'
      },
      headStyles: {
        fillColor: [134, 188, 37]
      }
    });

    doc.save('interview-questions.pdf');
  };

  // Clear filters
  const clearFilters = () => {
    setSearch('');
    setTechnology('All');
    setAccount('All');
    setLevel('All');
  };

  return (
    <div className="page-container interview-dashboard">

      <header className="interview-heading">
        <div>
          <span className="interview-eyebrow">QUESTION REPOSITORY</span>
          <h1>Explore interview questions.</h1>
          <p>
            Browse verified questions shared by employees across
            technologies, designations and client accounts.
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => navigate('/contribute')}
        >
          <Plus size={16} />
          Contribute Question
        </Button>
      </header>

      <section className="interview-filter-panel">

        <div className="interview-search">
          <Search size={18} />
          <input
            type="search"
            placeholder="Search questions or technologies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search repository"
          />
        </div>

        <div className="interview-filter-controls">

          <select
            value={technology}
            onChange={(e) => setTechnology(e.target.value)}
            aria-label="Filter technology"
          >
            <option value="All">All Technologies</option>
            {TECHNOLOGIES.filter((v) => v !== 'All').map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>

          <select
            value={account}
            onChange={(e) => setAccount(e.target.value)}
            aria-label="Filter account"
          >
            <option value="All">All Accounts</option>
            {CLIENT_ACCOUNTS.filter((v) => v !== 'All').map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>

          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            aria-label="Filter designation"
          >
            <option value="All">All Designations</option>
            {INTERVIEW_LEVELS.filter((v) => v !== 'All').map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>

        </div>
      </section>

      <section className="interview-results">

        <div className="interview-results-heading">
          <div>
            <h2>Question Repository</h2>
            <p>
              Showing {filteredQuestions.length} of {questions.length} questions
            </p>
          </div>

          <div className="interview-results-actions">

            <button
              type="button"
              className="interview-clear-button"
              onClick={clearFilters}
            >
              Clear filters
            </button>

            {/* CSV, Excel and PDF Download Options */}
            <div className="interview-download-options">

              <button
                type="button"
                className="interview-download-button"
                onClick={downloadCSV}
              >
                <Download size={15} />
                CSV
              </button>

              <button
                type="button"
                className="interview-download-button"
                onClick={downloadExcel}
              >
                <FileSpreadsheet size={15} />
                Excel
              </button>

              <button
                type="button"
                className="interview-download-button"
                onClick={downloadPDF}
              >
                <FileText size={15} />
                PDF
              </button>

            </div>
          </div>
        </div>

        {filteredQuestions.length > 0 ? (
          <div className="question-list">
            {filteredQuestions.map((item) => (
              <QuestionListItem
                key={item.id}
                item={item}
                onOpenDetail={() =>
                  navigate(`/interview/question/${item.id}`)
                }
              />
            ))}
          </div>
        ) : (
          <div className="interview-empty">
            <Search size={25} />
            <h3>No questions found</h3>
            <p>Try changing your search or filters.</p>
            <Button variant="outline" onClick={clearFilters}>
              Clear filters
            </Button>
          </div>
        )}

      </section>
    </div>
  );
}
