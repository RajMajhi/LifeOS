import React from 'react';
import { 
  Home, Calendar, Droplet, Activity, BookOpen, 
  CheckSquare, Smile, Compass, Book, BarChart3, User, Moon 
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ViewTab } from '../../types';

interface NavItem {
  id: ViewTab;
  label: string;
  icon: React.ElementType;
}

const mainNavItems: NavItem[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'timeline', label: 'Plan', icon: Calendar },
  { id: 'study', label: 'Study', icon: BookOpen },
  { id: 'grow', label: 'Grow', icon: Compass },
  { id: 'analytics', label: 'Progress', icon: BarChart3 },
];

const secondaryNavItems: NavItem[] = [
  { id: 'hydration', label: 'Water', icon: Droplet },
  { id: 'fitness', label: 'Exercise', icon: Activity },
  { id: 'tasks', label: 'Tasks', icon: CheckSquare },
  { id: 'habits', label: 'Habits', icon: Smile },
  { id: 'sleep', label: 'Sleep', icon: Moon },
  { id: 'journal', label: 'Journal', icon: Smile },
  { id: 'learn', label: 'Learn', icon: Book },
  { id: 'profile', label: 'Profile', icon: User },
];

export const Navigation: React.FC = () => {
  const { activeTab, setActiveTab } = useApp();

  return (
    <>
      {/* Desktop Sidebar (visible >= 768px) */}
      <aside className="desktop-sidebar">
        <div className="sidebar-logo">
          <div className="logo-icon">✨</div>
          <div className="logo-text">
            <h2>Life OS</h2>
            <span>Daily Companion</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-title">MAIN</div>
          {mainNavItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                className={`sidebar-link ${isActive ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="nav-section-title" style={{ marginTop: '16px' }}>TRACK & IMPROVE</div>
          {secondaryNavItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                className={`sidebar-link ${isActive ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Bottom Navigation (visible < 768px) */}
      <nav className="mobile-bottom-nav">
        {mainNavItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              className={`mobile-nav-btn ${isActive ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <Icon size={22} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <style>{`
        /* Desktop Sidebar Styles */
        .desktop-sidebar {
          display: none;
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          width: 240px;
          background: var(--bg-surface);
          border-right: 1px solid var(--border-color);
          padding: 24px 16px;
          flex-direction: column;
          z-index: 40;
          overflow-y: auto;
        }

        @media (min-width: 768px) {
          .desktop-sidebar {
            display: flex;
          }
        }

        .sidebar-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 8px 24px 8px;
          border-bottom: 1px solid var(--border-color);
          margin-bottom: 16px;
        }

        .logo-icon {
          width: 38px;
          height: 38px;
          border-radius: var(--radius-md);
          background: var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.3rem;
          color: #fff;
          box-shadow: 0 4px 12px var(--accent-glow);
        }

        .logo-text h2 {
          font-size: 1.15rem;
          font-weight: 800;
          color: var(--text-primary);
          line-height: 1.1;
        }

        .logo-text span {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .nav-section-title {
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: var(--text-muted);
          padding: 0 12px 6px 12px;
        }

        .sidebar-nav {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .sidebar-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 14px;
          border-radius: var(--radius-md);
          border: none;
          background: transparent;
          color: var(--text-secondary);
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all var(--transition-fast);
          text-align: left;
        }

        .sidebar-link:hover {
          background: var(--bg-secondary);
          color: var(--text-primary);
        }

        .sidebar-link.active {
          background: var(--accent-primary);
          color: #ffffff;
          box-shadow: 0 4px 12px var(--accent-glow);
        }

        /* Mobile Bottom Nav Styles */
        .mobile-bottom-nav {
          display: flex;
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          height: 65px;
          background: var(--glass-bg);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-top: 1px solid var(--glass-border);
          justify-content: space-around;
          align-items: center;
          z-index: 50;
          padding-bottom: env(safe-area-inset-bottom);
        }

        @media (min-width: 768px) {
          .mobile-bottom-nav {
            display: none;
          }
        }

        .mobile-nav-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 4px;
          background: transparent;
          border: none;
          color: var(--text-secondary);
          font-size: 0.72rem;
          font-weight: 600;
          cursor: pointer;
          padding: 6px 12px;
          border-radius: var(--radius-md);
          transition: color var(--transition-fast), transform var(--transition-fast);
        }

        .mobile-nav-btn.active {
          color: var(--accent-primary);
          font-weight: 700;
        }

        .mobile-nav-btn:active {
          transform: scale(0.92);
        }
      `}</style>
    </>
  );
};
