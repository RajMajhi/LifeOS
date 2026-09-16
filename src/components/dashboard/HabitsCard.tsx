import React from 'react';
import { Smile, Check, ArrowRight, Flame } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const HabitsCard: React.FC = () => {
  const { habits, toggleHabit, setActiveTab } = useApp();
  const todayStr = new Date().toISOString().split('T')[0];

  const completedCount = habits.filter(h => h.completedDates.includes(todayStr)).length;
  const totalCount = habits.length;
  const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="glass-card habits-card">
      <div className="card-header-row">
        <div className="header-title">
          <div className="icon-badge green">
            <Smile size={18} />
          </div>
          <div>
            <h3>Habits Checklist</h3>
            <span className="card-sub">{completedCount}/{totalCount} completed today ({pct}%)</span>
          </div>
        </div>
        <button className="link-btn" onClick={() => setActiveTab('habits')}>
          Habit Matrix <ArrowRight size={14} />
        </button>
      </div>

      <div className="habits-body">
        <div className="habits-checklist">
          {habits.slice(0, 6).map(h => {
            const isDone = h.completedDates.includes(todayStr);
            return (
              <div 
                key={h.id} 
                className={`habit-check-item ${isDone ? 'done' : ''}`}
                onClick={() => toggleHabit(h.id)}
              >
                <div className={`habit-box ${isDone ? 'checked' : ''}`}>
                  {isDone && <Check size={14} />}
                </div>

                <span className="habit-title-text">{h.title}</span>

                <div className="habit-streak-badge" title={`${h.currentStreak} day streak`}>
                  <Flame size={13} className="flame-ic" />
                  <span>{h.currentStreak}d</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .habits-card {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .icon-badge.green {
          background: rgba(16, 185, 129, 0.15);
          color: #10b981;
        }

        .habits-checklist {
          display: grid;
          grid-template-columns: 1fr;
          gap: 8px;
        }

        @media (min-width: 640px) {
          .habits-checklist {
            grid-template-columns: 1fr 1fr;
          }
        }

        .habit-check-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border-radius: var(--radius-md);
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .habit-check-item:hover {
          background: var(--bg-tertiary);
        }

        .habit-check-item.done {
          background: rgba(16, 185, 129, 0.1);
          border-color: rgba(16, 185, 129, 0.3);
        }

        .habit-box {
          width: 22px;
          height: 22px;
          border-radius: 6px;
          border: 2px solid var(--border-color-hover);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          background: transparent;
          transition: all var(--transition-fast);
          flex-shrink: 0;
        }

        .habit-box.checked {
          background: #10b981;
          border-color: #10b981;
        }

        .habit-title-text {
          flex: 1;
          font-size: 0.86rem;
          font-weight: 600;
        }

        .habit-streak-badge {
          display: flex;
          align-items: center;
          gap: 2px;
          font-size: 0.72rem;
          font-weight: 700;
          color: #f97316;
          padding: 2px 6px;
          border-radius: var(--radius-full);
          background: rgba(249, 115, 22, 0.1);
        }
      `}</style>
    </div>
  );
};
