
import React, { useState } from 'react';
import {
  NavLink,
  useLocation,
  useNavigate
} from 'react-router-dom';
import {
  LayoutDashboard,
  Award,
  MessageSquare,
  PlusCircle,
  ClipboardCheck,
  Settings,
  LogOut,
  Menu,
  X,
  ShieldCheck,
  ChevronDown
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function Navbar() {
  const { user, logout, switchRole, submissions = [] } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isAdminMode =
    user?.role === 'admin' || location.pathname.startsWith('/admin');

  const pendingCount = submissions.filter(
    (item) => item.status === 'Pending'
  ).length;

  const employeeLinks = [
    { label: 'Home', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Certifications', path: '/certifications', icon: Award },
    { label: 'Interview Prep', path: '/interview', icon: MessageSquare },
    { label: 'Contribute', path: '/contribute', icon: PlusCircle }
  ];

  const adminLinks = [
    {
      label: 'Review Submissions',
      path: '/admin/review',
      icon: ClipboardCheck,
      count: pendingCount
    },
    {
      label: 'Content Management',
      path: '/admin/content',
      icon: Settings
    }
  ];

  const links = isAdminMode ? adminLinks : employeeLinks;

  const handleLogout = () => {
    setMobileOpen(false);
    logout();
    navigate('/login');
  };

  const handleRoleSwitch = () => {
    const nextRole = isAdminMode ? 'employee' : 'admin';
    switchRole(nextRole);
    setMobileOpen(false);
    navigate(nextRole === 'admin' ? '/admin/review' : '/dashboard');
  };

  const closeMobile = () => setMobileOpen(false);

  const initials =
    user?.initials ||
    (user?.name || 'Employee')
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

  return (
    <>
      <button
        className="mobile-menu-btn"
        type="button"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
      >
        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {mobileOpen && (
        <button
          className="sidebar-backdrop"
          type="button"
          aria-label="Close navigation"
          onClick={closeMobile}
        />
      )}

      <aside className={`app-sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-brand">
          <NavLink to="/dashboard" className="sidebar-brand-link" onClick={closeMobile}>
            <span className="brand-name">Deloitte<span>.</span></span>
            <span className="brand-subtitle">Learning</span>
          </NavLink>
        </div>

        <div className="sidebar-section-label">
          {isAdminMode ? 'ADMIN WORKSPACE' : 'LEARNING'}
        </div>

        <nav className="sidebar-navigation">
          {links.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/dashboard' || item.path === '/interview'}
                onClick={closeMobile}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? 'active' : ''}`
                }
              >
                <Icon size={19} strokeWidth={1.8} />
                <span>{item.label}</span>

                {item.count > 0 && (
                  <span className="sidebar-count">{item.count}</span>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <button
            className="sidebar-role-switch"
            type="button"
            onClick={handleRoleSwitch}
          >
            <ShieldCheck size={18} />
            <span>Switch to {isAdminMode ? 'Employee' : 'Admin'}</span>
            <ChevronDown size={15} />
          </button>

          <div className="sidebar-profile">
            <div className="profile-avatar">{initials}</div>

            <div className="profile-details">
              <span className="profile-name">{user?.name || 'Employee'}</span>
              <span className="profile-role">
                {isAdminMode ? 'Administrator' : 'Employee'}
              </span>
            </div>

            <button
              type="button"
              className="profile-logout"
              onClick={handleLogout}
              title="Logout"
              aria-label="Logout"
            >
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
