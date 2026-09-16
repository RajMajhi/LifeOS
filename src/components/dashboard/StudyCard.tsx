import React from 'react';
import { BookOpen, Play, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const StudyCard: React.FC = () => {
  const { studySessions, profile, subjects, setActiveTab } = useApp();
  const todayStr = new Date().toISOString().split('T')[0];

  const todayStudyMins = studySessions
    .filter(s => s.timestamp.startsWith(todayStr))
    .reduce((sum, s) => sum + s.durationMins, 0);

  const remaining = Math.max(0, profile.dailyStudyGoalMins - todayStudyMins);
  const pct = Math.min(100, Math.round((todayStudyMins / profile.dailyStudyGoalMins) * 100));

  return (
    <div className="glass-card study-card">
      <div className="card-header-row">
        <div className="header-title">
          <div className="icon-badge purple">
            <BookOpen size={18} />
          </div>
          <div>
            <h3>Study & Deep Work</h3>
            <span className="card-sub">{todayStudyMins}m studied today ({remaining}m remaining)</span>
          </div>
        </div>
        <button className="link-btn" onClick={() => setActiveTab('study')}>
          Subjects <ArrowRight size={14} />
        </button>
      </div>

      <div className="study-body">
        <div className="study-progress-bar">
          <div className="study-fill" style={{ width: `${pct}%` }} />
        </div>

        {/* Subjects Badges */}
        <div className="subjects-chips">
          {subjects.slice(0, 3).map(sub => (
            <span key={sub.id} className="subject-tag" style={{ borderLeftColor: sub.color }}>
              {sub.name}
            </span>
          ))}
        </div>

        <button className="btn btn-primary start-focus-btn" onClick={() => setActiveTab('study')}>
          <Play size={16} /> Start Focus Session (Pomodoro)
        </button>
      </div>

      <style>{`
        .study-card {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .icon-badge.purple {
          background: rgba(139, 92, 246, 0.15);
          color: #8b5cf6;
        }

        .study-body {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .study-progress-bar {
          height: 10px;
          background: var(--bg-secondary);
          border-radius: var(--radius-full);
          overflow: hidden;
          border: 1px solid var(--border-color);
        }

        .study-fill {
          height: 100%;
          background: linear-gradient(90deg, #8b5cf6, #ec4899);
          border-radius: var(--radius-full);
          transition: width 0.5s ease;
        }

        .subjects-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .subject-tag {
          font-size: 0.75rem;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: var(--radius-sm);
          background: var(--bg-secondary);
          border-left: 4px solid var(--accent-primary);
          color: var(--text-primary);
        }

        .start-focus-btn {
          width: 100%;
        }
      `}</style>
    </div>
  );
};
