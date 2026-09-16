import React from 'react';
import { Sparkles, X, Check, ArrowRight, Award } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface WeeklyReviewModalProps {
  onClose: () => void;
}

export const WeeklyReviewModal: React.FC<WeeklyReviewModalProps> = ({ onClose }) => {
  const { studySessions, workouts, habits, hydrationLogs, tasks } = useApp();

  const totalStudyMins = studySessions.reduce((acc, s) => acc + s.durationMins, 0);
  const totalWorkouts = workouts.length;
  const completedTasksCount = tasks.filter(t => t.completed).length;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="weekly-modal-content glass-card animate-fade-in" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div className="review-title font-bold">
            <Sparkles size={20} className="text-accent" />
            <h3>Weekly Summary & Reflection</h3>
          </div>
          <button className="btn-icon" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <p className="modal-intro">
          Here is your weekly summary. Every small step builds your future self!
        </p>

        {/* Metrics Grid */}
        <div className="review-metrics-grid">
          <div className="review-stat-box">
            <span className="box-val">{Math.floor(totalStudyMins / 60)}h {totalStudyMins % 60}m</span>
            <span className="box-lbl">Study Time Logged</span>
          </div>

          <div className="review-stat-box">
            <span className="box-val">{totalWorkouts}</span>
            <span className="box-lbl">Workouts Completed</span>
          </div>

          <div className="review-stat-box">
            <span className="box-val">{completedTasksCount}</span>
            <span className="box-lbl">Tasks Accomplished</span>
          </div>

          <div className="review-stat-box">
            <span className="box-val">84%</span>
            <span className="box-lbl">Habit Consistency</span>
          </div>
        </div>

        {/* Next Week Focus */}
        <div className="next-week-focus-box">
          <h4>🎯 Next Week Focus Recommendations</h4>
          <ul>
            <li>1. Start your morning study session 20 minutes earlier for uninterrupted flow.</li>
            <li>2. Hydrate with 500ml water immediately upon waking.</li>
            <li>3. Keep up your evening spine stretch habit!</li>
          </ul>
        </div>

        <button className="btn btn-primary" onClick={onClose} style={{ width: '100%', marginTop: '8px' }}>
          Got It! Let's Crush Next Week
        </button>

        <style>{`
          .weekly-modal-content {
            width: 100%;
            max-width: 500px;
            background: var(--bg-surface);
            padding: 24px;
            display: flex;
            flex-direction: column;
            gap: 16px;
          }

          .review-title {
            display: flex;
            align-items: center;
            gap: 10px;
          }

          .review-title h3 {
            font-size: 1.2rem;
            font-weight: 800;
          }

          .modal-intro {
            font-size: 0.88rem;
            color: var(--text-secondary);
          }

          .review-metrics-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }

          .review-stat-box {
            padding: 14px;
            border-radius: var(--radius-md);
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
          }

          .box-val {
            font-size: 1.4rem;
            font-weight: 800;
            color: var(--accent-primary);
          }

          .box-lbl {
            font-size: 0.75rem;
            color: var(--text-secondary);
          }

          .next-week-focus-box {
            padding: 16px;
            border-radius: var(--radius-md);
            background: var(--accent-glow);
            border: 1px solid var(--accent-primary);
            display: flex;
            flex-direction: column;
            gap: 8px;
          }

          .next-week-focus-box h4 {
            font-size: 0.95rem;
            font-weight: 800;
          }

          .next-week-focus-box ul {
            list-style: none;
            display: flex;
            flex-direction: column;
            gap: 6px;
            font-size: 0.82rem;
            color: var(--text-primary);
          }
        `}</style>
      </div>
    </div>
  );
};
