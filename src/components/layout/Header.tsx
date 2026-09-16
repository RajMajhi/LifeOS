import React, { useState } from 'react';
import { Sun, Moon, Bell, Plus, Flame, Award } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import { NotificationCenter } from '../notifications/NotificationCenter';

export const Header: React.FC = () => {
  const { profile, setQuickAddOpen, habits } = useApp();
  const { isDark, setThemeMode } = useTheme();
  const [notificationsOpen, setNotificationsOpen] = useState<boolean>(false);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const todayDateStr = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });

  // Calculate current streak from top habits
  const topStreak = Math.max(...habits.map(h => h.currentStreak), 0);

  return (
    <header className="app-header">
      <div className="header-left">
        <div className="greeting-text">
          <h1>{getGreeting()}, {profile.name} 👋</h1>
          <span className="date-subtext">{todayDateStr}</span>
        </div>
      </div>

      <div className="header-right">
        {/* Level & XP Pill */}
        <div className="level-pill" title={`${profile.xp} XP total. ${100 - (profile.xp % 100)} XP to next level`}>
          <Award size={16} className="level-icon" />
          <span>Lvl {profile.level}</span>
        </div>

        {/* Streak Flame Pill */}
        <div className="streak-pill" title={`${topStreak} day top habit streak!`}>
          <Flame size={16} className="flame-icon" />
          <span>{topStreak}d</span>
        </div>

        {/* Quick Add Button */}
        <button 
          className="btn btn-primary quick-add-btn" 
          onClick={() => setQuickAddOpen(true)}
          title="Quick Log"
        >
          <Plus size={18} />
          <span className="btn-label">Quick Log</span>
        </button>

        {/* Notifications Icon */}
        <button 
          className="btn-icon" 
          onClick={() => setNotificationsOpen(true)}
          title="Notifications"
        >
          <Bell size={18} />
        </button>

        {/* Theme Toggle */}
        <button 
          className="btn-icon" 
          onClick={() => setThemeMode(isDark ? 'light' : 'dark')}
          title="Toggle Theme"
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>

      {notificationsOpen && (
        <NotificationCenter onClose={() => setNotificationsOpen(false)} />
      )}

      <style>{`
        .app-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          background: var(--glass-bg);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--glass-border);
          position: sticky;
          top: 0;
          z-index: 30;
        }

        .header-left .greeting-text h1 {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--text-primary);
          line-height: 1.2;
        }

        .header-left .date-subtext {
          font-size: 0.8rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .header-right {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .level-pill, .streak-pill {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 6px 12px;
          border-radius: var(--radius-full);
          font-size: 0.8rem;
          font-weight: 700;
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
        }

        .level-pill {
          color: var(--accent-primary);
        }
        .level-icon {
          color: var(--accent-primary);
        }

        .streak-pill {
          color: #f97316;
        }
        .flame-icon {
          color: #f97316;
        }

        .quick-add-btn .btn-label {
          display: none;
        }

        @media (min-width: 640px) {
          .quick-add-btn .btn-label {
            display: inline;
          }
          .header-left .greeting-text h1 {
            font-size: 1.4rem;
          }
        }
      `}</style>
    </header>
  );
};
