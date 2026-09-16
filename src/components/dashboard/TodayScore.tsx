import React from 'react';
import { Award, Zap } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const TodayScore: React.FC = () => {
  const { habits, hydrationLogs, profile, studySessions, tasks } = useApp();
  const todayStr = new Date().toISOString().split('T')[0];

  // Calculate Habit %
  const totalHabits = habits.length;
  const completedHabits = habits.filter(h => h.completedDates.includes(todayStr)).length;
  const habitPct = totalHabits > 0 ? (completedHabits / totalHabits) * 100 : 0;

  // Calculate Hydration %
  const todayWater = hydrationLogs
    .filter(l => l.timestamp.startsWith(todayStr))
    .reduce((sum, l) => sum + l.amountMl, 0);
  const waterPct = Math.min(100, (todayWater / profile.dailyWaterGoalMl) * 100);

  // Calculate Study %
  const todayStudyMins = studySessions
    .filter(s => s.timestamp.startsWith(todayStr))
    .reduce((sum, s) => sum + s.durationMins, 0);
  const studyPct = Math.min(100, (todayStudyMins / profile.dailyStudyGoalMins) * 100);

  // Calculate Tasks %
  const todayTasks = tasks.filter(t => t.dueDate === todayStr || !t.dueDate);
  const completedTasks = todayTasks.filter(t => t.completed).length;
  const taskPct = todayTasks.length > 0 ? (completedTasks / todayTasks.length) * 100 : 100;

  // Overall Daily Completion Score
  const overallScore = Math.round((habitPct * 0.35) + (waterPct * 0.2) + (studyPct * 0.25) + (taskPct * 0.2));

  return (
    <div className="glass-card today-score-card">
      <div className="score-left">
        <div className="score-badge">
          <Zap size={16} /> Today's Balance
        </div>
        <h2>Your day is {overallScore}% complete</h2>
        <p className="score-subtext">
          {overallScore >= 80 ? '🌟 Outstanding momentum! You are crushing your goals.' :
           overallScore >= 50 ? '💪 Great balance! Keep taking simple steps forward.' :
           '🌱 Fresh start! Pick one simple task to build momentum.'}
        </p>

        <div className="mini-metrics">
          <div className="metric-chip">
            <span className="chip-label">Habits</span>
            <span className="chip-val">{completedHabits}/{totalHabits}</span>
          </div>
          <div className="metric-chip">
            <span className="chip-label">Water</span>
            <span className="chip-val">{Math.round(waterPct)}%</span>
          </div>
          <div className="metric-chip">
            <span className="chip-label">Study</span>
            <span className="chip-val">{todayStudyMins}m</span>
          </div>
          <div className="metric-chip">
            <span className="chip-label">Tasks</span>
            <span className="chip-val">{completedTasks}/{todayTasks.length}</span>
          </div>
        </div>
      </div>

      <div className="score-ring-wrap">
        <svg className="score-ring" viewBox="0 0 100 100">
          <circle className="ring-bg" cx="50" cy="50" r="40" />
          <circle 
            className="ring-fill" 
            cx="50" 
            cy="50" 
            r="40" 
            style={{
              strokeDasharray: 251.2,
              strokeDashoffset: 251.2 - (251.2 * overallScore) / 100
            }}
          />
        </svg>
        <div className="ring-label">
          <span className="ring-val">{overallScore}%</span>
          <span className="ring-title">DONE</span>
        </div>
      </div>

      <style>{`
        .today-score-card {
          padding: 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          background: linear-gradient(135deg, var(--glass-bg), var(--accent-glow));
          border: 1px solid var(--accent-primary);
        }

        .score-left {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .score-badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 0.75rem;
          font-weight: 800;
          color: var(--accent-primary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .score-left h2 {
          font-size: 1.4rem;
          font-weight: 800;
          color: var(--text-primary);
          line-height: 1.2;
        }

        .score-subtext {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .mini-metrics {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 8px;
        }

        .metric-chip {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px;
          border-radius: var(--radius-full);
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          font-size: 0.78rem;
        }

        .chip-label {
          color: var(--text-muted);
          font-weight: 600;
        }

        .chip-val {
          color: var(--text-primary);
          font-weight: 700;
        }

        .score-ring-wrap {
          position: relative;
          width: 96px;
          height: 96px;
          flex-shrink: 0;
        }

        .score-ring {
          width: 100%;
          height: 100%;
          transform: rotate(-90deg);
        }

        .ring-bg {
          fill: none;
          stroke: var(--bg-tertiary);
          stroke-width: 8;
        }

        .ring-fill {
          fill: none;
          stroke: var(--accent-primary);
          stroke-width: 8;
          stroke-linecap: round;
          transition: stroke-dashoffset 0.8s ease;
        }

        .ring-label {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .ring-val {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--text-primary);
          line-height: 1;
        }

        .ring-title {
          font-size: 0.65rem;
          font-weight: 700;
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
};
