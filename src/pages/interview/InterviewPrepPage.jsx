
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  ArrowRight,
  Plus,
  Search,
  Download,
  ChevronDown,
  FileSpreadsheet,
  FileText,
  File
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

export function InterviewPrepPage() {
  const { questions } = useApp();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [technology, setTechnology] = useState('All');
  const [account, setAccount] = useState('All');
  const [level, setLevel] = useState('All');

  // Download dropdown state
  const [downloadOpen, setDownloadOpen] = useState(false);
  const downloadRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        downloadRef.current &&
        !downloadRef.current.contains(event.target)
      ) {
        setDownloadOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setDownloadOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  // Filter questions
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

  // Export data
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
          <span className="interview-eyebrow">INTERVIEW PREP</span>

          <h1>Practice questions that matter.</h1>

          <p>
            Prepare for client interviews with questions shared by employees
            across different technologies and accounts.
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
            aria-label="Search questions"
          />
        </div>

        <div className="interview-filter-controls">

          <select
            value={technology}
            onChange={(e) => setTechnology(e.target.value)}
            aria-label="Filter by technology"
          >
            <option value="All">All Technologies</option>

            {TECHNOLOGIES.filter((v) => v !== 'All').map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>

          <select
            value={account}
            onChange={(e) => setAccount(e.target.value)}
            aria-label="Filter by account"
          >
            <option value="All">All Accounts</option>

            {CLIENT_ACCOUNTS.filter((v) => v !== 'All').map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>

          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            aria-label="Filter by designation"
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
            <h2>Interview Questions</h2>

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

            {/* Download Dropdown */}

            <div
              className="interview-download-dropdown"
              ref={downloadRef}
            >

              <button
                type="button"
                className="interview-download-main"
                onClick={() => setDownloadOpen((prev) => !prev)}
                aria-expanded={downloadOpen}
                aria-haspopup="true"
              >
                <Download size={16} />

                Download

                <ChevronDown
                  size={15}
                  className={
                    downloadOpen ? 'download-chevron-open' : ''
                  }
                />
              </button>

              {downloadOpen && (
                <div className="interview-download-menu">

                  <div className="download-menu-heading">
                    Choose a format
                  </div>

                  {/* Excel */}

                  <button
                    type="button"
                    className="download-option"
                    onClick={() => {
                      downloadExcel();
                      setDownloadOpen(false);
                    }}
                  >
                    <span className="download-option-icon excel-icon">
                      <FileSpreadsheet size={19} />
                    </span>

                    <span className="download-option-content">
                      <strong>Excel</strong>
                      <small>Editable spreadsheet</small>
                    </span>

                    <span className="download-extension">
                      .xlsx
                    </span>
                  </button>

                  {/* PDF */}

                  <button
                    type="button"
                    className="download-option"
                    onClick={() => {
                      downloadPDF();
                      setDownloadOpen(false);
                    }}
                  >
                    <span className="download-option-icon pdf-icon">
                      <FileText size={19} />
                    </span>

                    <span className="download-option-content">
                      <strong>PDF</strong>
                      <small>Print-ready document</small>
                    </span>

                    <span className="download-extension">
                      .pdf
                    </span>
                  </button>

                  {/* CSV */}

                  <button
                    type="button"
                    className="download-option"
                    onClick={() => {
                      downloadCSV();
                      setDownloadOpen(false);
                    }}
                  >
                    <span className="download-option-icon csv-icon">
                      <File size={19} />
                    </span>

                    <span className="download-option-content">
                      <strong>CSV</strong>
                      <small>Plain data, any tool</small>
                    </span>

                    <span className="download-extension">
                      .csv
                    </span>
                  </button>

                </div>
              )}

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

      <div className="interview-bottom-link">

        <button
          type="button"
          onClick={() => navigate('/interview/mock-test')}
        >
          Prepare with Mock Test & AI Analysis

          <ArrowRight size={16} />
        </button>

      </div>

    </div>
  );
}
