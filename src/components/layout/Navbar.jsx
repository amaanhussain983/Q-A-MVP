import React, { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, Menu, ShieldCheck, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import './layout.css';

export function Navbar() {
  const { user, logout, switchRole, submissions } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const pendingCount = submissions.filter((s) => s.status === 'Pending').length;
  const isAdminMode = user?.role === 'admin' || location.pathname.startsWith('/admin');

  const employeeLinks = [
    { to: '/dashboard', label: 'Home' },
    { to: '/certifications', label: 'Certifications' },
    { to: '/interview', label: 'Interview Prep' },
    { to: '/contribute', label: 'Contribute' }
  ];

  const adminLinks = [
    { to: '/admin/review', label: 'Review queue', badge: pendingCount },
    { to: '/admin/content', label: 'Content' }
  ];

  const activeLinks = isAdminMode ? adminLinks : employeeLinks;

  const handleRoleChange = (nextRole) => {
    switchRole(nextRole);
    setMobileOpen(false);
    if (nextRole === 'admin') {
      navigate('/admin/review');
    } else {
      navigate('/dashboard');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="top-navbar">
      <div className="navbar-inner">
        <div style={{ display: 'flex', alignItems: 'center', height: '100%', gap: '20px' }}>
          <Link to={isAdminMode ? '/admin/review' : '/dashboard'} className="brand-link">
            <span>Deloitte</span>
            <span className="brand-dot" aria-hidden="true" />
            <span className="brand-sub">Internal Question Bank</span>
          </Link>

          <nav className="nav-links" aria-label="Primary Navigation">
            {activeLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'nav-link-active' : ''}`
                }
              >
                <span>{item.label}</span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="nav-badge-count">{item.badge}</span>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="nav-actions">
          <div className="role-switcher" role="group" aria-label="View Mode">
            <button
              type="button"
              className={`role-btn ${!isAdminMode ? 'role-btn-active' : ''}`}
              onClick={() => handleRoleChange('employee')}
            >
              Employee
            </button>
            <button
              type="button"
              className={`role-btn ${isAdminMode ? 'role-btn-active' : ''}`}
              onClick={() => handleRoleChange('admin')}
            >
              <ShieldCheck size={11} style={{ marginRight: 3, verticalAlign: '-1px' }} />
              Admin
            </button>
          </div>

          <div className="user-chip">
            <div className="user-avatar" title={`${user?.name || 'Employee'} (${user?.email || ''})`}>
              {user?.initials || 'JD'}
            </div>
            <button
              type="button"
              className="logout-btn"
              onClick={handleLogout}
              aria-label="Sign out"
              title="Sign out"
            >
              <LogOut size={13} />
            </button>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="mobile-drawer" aria-label="Mobile Navigation">
          {activeLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `mobile-nav-link ${isActive ? 'mobile-nav-link-active' : ''}`
              }
            >
              <span>{item.label}</span>
              {typeof item.badge === 'number' && item.badge > 0 && (
                <span className="nav-badge-count">{item.badge}</span>
              )}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
