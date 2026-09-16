import React, { useState } from 'react';
import { Droplet, Plus, Flame, Award, History } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const HydrationTracker: React.FC = () => {
  const { hydrationLogs, profile, addHydration, updateProfile } = useApp();
  const [customMl, setCustomMl] = useState<string>('');

  const todayStr = new Date().toISOString().split('T')[0];

  const todayWater = hydrationLogs
    .filter(l => l.timestamp.startsWith(todayStr))
    .reduce((sum, l) => sum + l.amountMl, 0);

  const pct = Math.min(100, Math.round((todayWater / profile.dailyWaterGoalMl) * 100));

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const val = Number(customMl);
    if (val > 0) {
      addHydration(val);
      setCustomMl('');
    }
  };

  return (
    <div className="page-wrapper animate-fade-in">
      <div className="view-header-row">
        <div>
          <h2>Hydration Tracker 💧</h2>
          <p className="view-subtitle">Track your daily water intake to maintain cognitive energy & vitality.</p>
        </div>
      </div>

      <div className="hydration-grid">
        {/* Visual Water Container */}
        <div className="glass-card bottle-card">
          <div className="bottle-graphic">
            <div className="bottle-liquid" style={{ height: `${pct}%` }}>
              <div className="wave wave-1" />
              <div className="wave wave-2" />
            </div>
            <div className="bottle-label font-bold">
              <Droplet size={28} />
              <span>{todayWater} ml</span>
              <small>of {profile.dailyWaterGoalMl} ml</small>
            </div>
          </div>

          <div className="streak-row">
            <div className="s-chip">
              <Flame size={16} className="text-orange" />
              <span>Hydration Streak: 3 Days</span>
            </div>
            <div className="s-chip">
              <Award size={16} className="text-accent" />
              <span>Target: {pct}% Met</span>
            </div>
          </div>
        </div>

        {/* Quick Log Controls */}
        <div className="glass-card controls-card">
          <h3>Quick Log Intake</h3>
          <p className="subtext">One tap to register water consumption:</p>

          <div className="quick-buttons-grid">
            <button className="btn btn-secondary tap-btn" onClick={() => addHydration(250)}>
              <Droplet size={20} className="text-blue" />
              <span>+250 ml</span>
              <small>Small Glass</small>
            </button>

            <button className="btn btn-secondary tap-btn" onClick={() => addHydration(500)}>
              <Droplet size={24} className="text-blue" />
              <span>+500 ml</span>
              <small>Water Bottle</small>
            </button>

            <button className="btn btn-secondary tap-btn" onClick={() => addHydration(750)}>
              <Droplet size={28} className="text-blue" />
              <span>+750 ml</span>
              <small>Large Flask</small>
            </button>
          </div>

          <form onSubmit={handleAddCustom} className="custom-water-form">
            <input 
              type="number" 
              className="step-input" 
              placeholder="Custom amount (ml)..." 
              value={customMl}
              onChange={e => setCustomMl(e.target.value)}
              min="50"
              max="2000"
            />
            <button type="submit" className="btn btn-primary">
              <Plus size={16} /> Add
            </button>
          </form>

          <div className="goal-setting-wrap">
            <label className="font-semibold">Daily Water Goal:</label>
            <div className="goal-input-row">
              <input 
                type="number" 
                className="step-input"
                value={profile.dailyWaterGoalMl}
                onChange={e => updateProfile({ dailyWaterGoalMl: Number(e.target.value) })}
                step="250"
              />
              <span className="unit-label">ml</span>
            </div>
          </div>
        </div>
      </div>

      {/* History Log */}
      <div className="glass-card history-card" style={{ marginTop: '24px' }}>
        <h3>Intake Log Today</h3>
        {hydrationLogs.filter(l => l.timestamp.startsWith(todayStr)).length === 0 ? (
          <p className="empty-msg">No hydration entries logged today yet.</p>
        ) : (
          <div className="log-list">
            {hydrationLogs.filter(l => l.timestamp.startsWith(todayStr)).map(log => (
              <div key={log.id} className="log-row">
                <div className="log-left">
                  <Droplet size={18} className="text-blue" />
                  <span>{log.amountMl} ml logged</span>
                </div>
                <span className="log-time">
                  {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .hydration-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }

        @media (min-width: 768px) {
          .hydration-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        .bottle-card {
          padding: 32px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 24px;
        }

        .bottle-graphic {
          position: relative;
          width: 140px;
          height: 240px;
          border-radius: var(--radius-xl);
          background: var(--bg-secondary);
          border: 3px solid var(--border-color);
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .bottle-liquid {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(180deg, #38bdf8, #0284c7);
          transition: height 0.6s ease;
        }

        .bottle-label {
          position: relative;
          z-index: 5;
          display: flex;
          flex-direction: column;
          align-items: center;
          color: #ffffff;
          text-shadow: 0 2px 4px rgba(0,0,0,0.6);
        }

        .bottle-label span {
          font-size: 1.4rem;
        }

        .bottle-label small {
          font-size: 0.75rem;
          opacity: 0.9;
        }

        .streak-row {
          display: flex;
          gap: 12px;
        }

        .s-chip {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-radius: var(--radius-full);
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          font-size: 0.8rem;
          font-weight: 700;
        }

        .controls-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .subtext {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .quick-buttons-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
        }

        .tap-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 16px 8px;
          gap: 4px;
        }

        .custom-water-form {
          display: flex;
          gap: 10px;
        }

        .custom-water-form input {
          flex: 1;
        }

        .goal-setting-wrap {
          border-top: 1px solid var(--border-color);
          padding-top: 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .goal-input-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .goal-input-row input {
          width: 100px;
        }

        .history-card {
          padding: 24px;
        }

        .history-card h3 {
          margin-bottom: 12px;
        }

        .log-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .log-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 14px;
          border-radius: var(--radius-md);
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          font-size: 0.88rem;
        }

        .log-left {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 600;
        }

        .log-time {
          font-size: 0.78rem;
          color: var(--text-secondary);
        }

        .empty-msg {
          font-size: 0.85rem;
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
};
