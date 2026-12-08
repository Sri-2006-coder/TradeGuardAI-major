import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  LayoutDashboard,
  SearchCheck,
  History,
  BookOpen,
  LogOut,
  Sun,
  Moon,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ConfirmationModal } from './ConfirmationModal';

export function Navbar({ theme, onToggleTheme }) {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'IN';

  const handleConfirmLogout = () => {
    setLogoutModalOpen(false);
    setMenuOpen(false);
    logout();
    navigate('/login');
  };

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          <Link to={isAuthenticated ? '/dashboard' : '/'} className="brand" onClick={() => setMenuOpen(false)}>
            <span className="brand-icon" aria-hidden="true">
              <ShieldCheck size={20} />
            </span>
            <span>TradeGuard AI</span>
          </Link>

          {isAuthenticated ? (
            <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
              <NavLink
                to="/dashboard"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                <LayoutDashboard size={16} />
                Dashboard
              </NavLink>
              <NavLink
                to="/analyze"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                <SearchCheck size={16} />
                Analyze Opportunity
              </NavLink>
              <NavLink
                to="/history"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                <History size={16} />
                Saved History
              </NavLink>
              <NavLink
                to="/guide"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                <BookOpen size={16} />
                How It Works
              </NavLink>
            </nav>
          ) : (
            <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Public navigation">
              <NavLink
                to="/"
                end
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                Overview
              </NavLink>
              <NavLink
                to="/guide"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                How It Works
              </NavLink>
            </nav>
          )}

          <div className="nav-actions">
            <button
              type="button"
              className="btn-icon"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            {isAuthenticated ? (
              <>
                <div className="user-pill" title={user?.email}>
                  <span className="user-avatar">{initials}</span>
                  <span>{user?.name}</span>
                </div>
                <button
                  type="button"
                  className="btn btn-danger-outline"
                  style={{ padding: '7px 12px', fontSize: '0.84rem' }}
                  onClick={() => setLogoutModalOpen(true)}
                >
                  <LogOut size={15} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost" style={{ padding: '8px 14px' }}>
                  Sign In
                </Link>
                <Link to="/register" className="btn btn-primary" style={{ padding: '8px 14px' }}>
                  Create Account
                </Link>
              </>
            )}

            <button
              type="button"
              className="btn-icon mobile-menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <ConfirmationModal
        open={logoutModalOpen}
        title="Sign out of TradeGuard AI?"
        message="You will be signed out of your current session. Your saved assessments remain stored safely for your next login."
        confirmLabel="Yes, Logout"
        cancelLabel="Stay Signed In"
        danger
        onConfirm={handleConfirmLogout}
        onClose={() => setLogoutModalOpen(false)}
      />
    </>
  );
}
