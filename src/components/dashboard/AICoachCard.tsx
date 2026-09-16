import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { generateAICoachInsights } from '../../utils/aiCoach';
import { ViewTab } from '../../types';

export const AICoachCard: React.FC = () => {
  const { profile, habits, hydrationLogs, workouts, studySessions, sleepLogs, tasks, setActiveTab } = useApp();

  const insights = generateAICoachInsights(
    profile, habits, hydrationLogs, workouts, studySessions, sleepLogs, tasks
  );

  const topInsight = insights.length > 0 ? insights[0] : null;
  if (!topInsight) return null;

  return (
    <div className="glass-card coach-card">
      <div className="coach-badge">
        <Sparkles size={16} /> AI Personal Coach
      </div>

      <div className="coach-content">
        <h4>{topInsight.title}</h4>
        <p>{topInsight.message}</p>
      </div>

      {topInsight.actionText && topInsight.actionTab && (
        <button 
          className="btn btn-primary btn-sm coach-action-btn"
          onClick={() => setActiveTab(topInsight.actionTab as ViewTab)}
        >
          {topInsight.actionText} <ArrowRight size={14} />
        </button>
      )}

      <style>{`
        .coach-card {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          background: linear-gradient(135deg, var(--glass-bg), rgba(99, 102, 241, 0.15));
          border: 1px solid rgba(99, 102, 241, 0.3);
        }

        .coach-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          font-weight: 800;
          color: var(--accent-primary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .coach-content h4 {
          font-size: 1.05rem;
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: 4px;
        }

        .coach-content p {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.45;
        }

        .coach-action-btn {
          align-self: flex-start;
        }
      `}</style>
    </div>
  );
};
