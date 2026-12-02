
import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

import { Navbar } from './Navbar';
import { AiAssistantModal } from '../common/AiAssistantModal';
import './layout.css';

function PageBackButton() {
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <div className="global-page-back">
      <button
        type="button"
        className="global-back-button"
        onClick={handleBack}
      >
        <ArrowLeft size={17} />
        <span>Back</span>
      </button>
    </div>
  );
}

export function AppLayout() {
  return (
    <div className="app-shell">
      <Navbar />

      <main className="app-main">
        <PageBackButton />
        <Outlet />
      </main>

      <AiAssistantModal />
    </div>
  );
}
