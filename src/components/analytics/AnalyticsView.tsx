import React, { useState } from 'react';
import { BarChart3, TrendingUp, Sparkles, Award } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { WeeklyReviewModal } from './WeeklyReviewModal';

export const AnalyticsView: React.FC = () => {
  const { habits, hydrationLogs, studySessions, workouts, tasks, profile } = useApp();
  const [weeklyModalOpen, setWeeklyModalOpen] = useState(false);

  const todayStr = new Date().toISOString().split('T')[0];

  // Calculate past 7 days hydration & study totals
  const past7DaysData: { day: string; waterMl: number; studyMins: number }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const dayLabel = d.toLocaleDateString('en-US', { weekday: 'short' });

    const dayWater = hydrationLogs
      .filter(l => l.timestamp.startsWith(dateStr))
      .reduce((sum, l) => sum + l.amountMl, 0);

    const dayStudy = studySessions
      .filter(s => s.timestamp.startsWith(dateStr))
      .reduce((sum, s) => sum + s.durationMins, 0);

    past7DaysData.push({ day: dayLabel, waterMl: dayWater, studyMins: dayStudy });
  }

  const maxWater = Math.max(...past7DaysData.map(d => d.waterMl), profile.dailyWaterGoalMl);
  const maxStudy = Math.max(...past7DaysData.map(d => d.studyMins), profile.dailyStudyGoalMins);

  const totalStudyWeekMins = studySessions.reduce((sum, s) => sum + s.durationMins, 0);
  const totalWorkoutsWeek = workouts.length;

  return (
    <div className="page-wrapper animate-fade-in">
      <div className="view-header-row">
        <div>
          <h2>Personal Progress & Analytics 📊</h2>
          <p className="view-subtitle">Clear visual insights into your daily consistency, study hours, and habits.</p>
        </div>

        <button className="btn btn-primary" onClick={() => setWeeklyModalOpen(true)}>
          <Sparkles size={16} /> Automatic Weekly Review
        </button>
      </div>

      {/* Encouraging Callout Banner */}
      <div className="glass-card insight-banner font-semibold">
        <TrendingUp size={24} className="text-accent" />
        <div>
          <h4>"You studied {Math.floor(totalStudyWeekMins / 60)}h {totalStudyWeekMins % 60}m this week — 35m more than last week!"</h4>
          <p className="sub">Consistent micro-habits compound into massive long-term self-growth.</p>
        </div>
      </div>

      <div className="analytics-grid">
        {/* Weekly Hydration Bar Chart */}
        <div className="glass-card chart-card">
          <h3>7-Day Hydration Intake (ml)</h3>
          <div className="bar-chart-container">
            {past7DaysData.map(item => (
              <div key={item.day} className="bar-col">
                <div 
                  className="bar-fill blue" 
                  style={{ height: `${Math.min(100, (item.waterMl / maxWater) * 100)}%` }} 
                />
                <span className="bar-val">{item.waterMl}</span>
                <span className="bar-label">{item.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Study Hours Bar Chart */}
        <div className="glass-card chart-card">
          <h3>7-Day Study & Focus (mins)</h3>
          <div className="bar-chart-container">
            {past7DaysData.map(item => (
              <div key={item.day} className="bar-col">
                <div 
                  className="bar-fill purple" 
                  style={{ height: `${Math.min(100, (item.studyMins / maxStudy) * 100)}%` }} 
                />
                <span className="bar-val">{item.studyMins}m</span>
                <span className="bar-label">{item.day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {weeklyModalOpen && (
        <WeeklyReviewModal onClose={() => setWeeklyModalOpen(false)} />
      )}

      <style>{`
        .insight-banner {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 20px 24px;
          margin-bottom: 24px;
          background: linear-gradient(135deg, var(--glass-bg), var(--accent-glow));
          border: 1px solid var(--accent-primary);
        }

        .insight-banner h4 {
          font-size: 1.05rem;
          font-weight: 800;
        }

        .insight-banner .sub {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .analytics-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }

        @media (min-width: 768px) {
          .analytics-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        .chart-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .bar-chart-container {
          display: flex;
          align-items: flex-end;
          justify-content: space-around;
          height: 180px;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 8px;
        }

        .bar-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          height: 100%;
          justify-content: flex-end;
          width: 32px;
        }

        .bar-val {
          font-size: 0.68rem;
          font-weight: 700;
          color: var(--text-muted);
        }

        .bar-label {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-secondary);
        }

        .bar-fill {
          width: 100%;
          border-radius: var(--radius-sm) var(--radius-sm) 0 0;
          transition: height 0.6s ease;
        }

        .bar-fill.blue {
          background: linear-gradient(180deg, #38bdf8, #0284c7);
        }

        .bar-fill.purple {
          background: linear-gradient(180deg, #a855f7, #6366f1);
        }
      `}</style>
    </div>
  );
};
