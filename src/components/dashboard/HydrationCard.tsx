import React from 'react';
import { Droplet, Plus, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const HydrationCard: React.FC = () => {
  const { hydrationLogs, profile, addHydration, setActiveTab } = useApp();
  const todayStr = new Date().toISOString().split('T')[0];

  const todayWater = hydrationLogs
    .filter(l => l.timestamp.startsWith(todayStr))
    .reduce((sum, l) => sum + l.amountMl, 0);

  const pct = Math.min(100, Math.round((todayWater / profile.dailyWaterGoalMl) * 100));

  return (
    <div className="glass-card hydration-card">
      <div className="card-header-row">
        <div className="header-title">
          <div className="icon-badge blue">
            <Droplet size={18} />
          </div>
          <div>
            <h3>Hydration</h3>
            <span className="card-sub">{todayWater} / {profile.dailyWaterGoalMl} ml</span>
          </div>
        </div>
        <button className="link-btn" onClick={() => setActiveTab('hydration')}>
          Stats <ArrowRight size={14} />
        </button>
      </div>

      {/* Progress & Quick Buttons */}
      <div className="hydration-body">
        <div className="fluid-bar-container">
          <div className="fluid-fill" style={{ width: `${pct}%` }} />
          <span className="fluid-text">{pct}% Goal</span>
        </div>

        <div className="quick-water-buttons">
          <button className="btn btn-secondary btn-sm" onClick={() => addHydration(250)}>
            <Plus size={14} /> 250ml
          </button>
          <button className="btn btn-secondary btn-sm" onClick={() => addHydration(500)}>
            <Plus size={14} /> 500ml
          </button>
        </div>
      </div>

      <style>{`
        .hydration-card {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .card-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .header-title {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .icon-badge {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .icon-badge.blue {
          background: rgba(59, 130, 246, 0.15);
          color: #3b82f6;
        }

        .header-title h3 {
          font-size: 1.05rem;
          font-weight: 700;
        }

        .card-sub {
          font-size: 0.78rem;
          color: var(--text-secondary);
        }

        .hydration-body {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .fluid-bar-container {
          position: relative;
          height: 24px;
          background: var(--bg-secondary);
          border-radius: var(--radius-full);
          overflow: hidden;
          border: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .fluid-fill {
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          background: linear-gradient(90deg, #3b82f6, #06b6d4);
          border-radius: var(--radius-full);
          transition: width 0.5s ease;
        }

        .fluid-text {
          position: relative;
          z-index: 2;
          font-size: 0.75rem;
          font-weight: 800;
          color: #ffffff;
          text-shadow: 0 1px 2px rgba(0,0,0,0.5);
        }

        .quick-water-buttons {
          display: flex;
          gap: 8px;
        }

        .quick-water-buttons button {
          flex: 1;
          font-size: 0.8rem;
        }
      `}</style>
    </div>
  );
};
