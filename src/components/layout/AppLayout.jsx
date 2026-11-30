import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { AiAssistantModal } from '../common/AiAssistantModal';
import './layout.css';

export function AppLayout() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        <Outlet />
      </main>
      <AiAssistantModal />
    </div>
  );
}
