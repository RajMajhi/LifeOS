import React, { useState } from 'react';
import { Moon, Star, Plus, AlertCircle, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const SleepTracker: React.FC = () => {
  const { sleepLogs, logSleep, profile } = useApp();
  const [modalOpen, setModalOpen] = useState(false);

  const [bedtime, setBedtime] = useState(profile.sleepTime || '22:30');
  const [wakeTime, setWakeTime] = useState(profile.wakeTime || '06:30');
  const [quality, setQuality] = useState(4);
  const [notes, setNotes] = useState('');

  const calculateHours = (bTime: string, wTime: string) => {
    const [bH, bM] = bTime.split(':').map(Number);
    const [wH, wM] = wTime.split(':').map(Number);
    
    let bMins = bH * 60 + bM;
    let wMins = wH * 60 + wM;
    if (wMins <= bMins) wMins += 24 * 60; // Next day wake up
    
    return Number(((wMins - bMins) / 60).toFixed(2));
  };

  const handleSleepSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const durationHours = calculateHours(bedtime, wakeTime);
    logSleep({
      date: new Date().toISOString().split('T')[0],
      bedtime,
      wakeTime,
      durationHours,
      qualityRating: quality,
      notes: notes.trim()
    });
    setNotes('');
    setModalOpen(false);
  };

  const latestSleep = sleepLogs.length > 0 ? sleepLogs[0] : null;
  const avgSleepHours = sleepLogs.length > 0 
    ? (sleepLogs.reduce((sum, s) => sum + s.durationHours, 0) / sleepLogs.length).toFixed(1)
    : '7.5';

  return (
    <div className="page-wrapper animate-fade-in">
      <div className="view-header-row">
        <div>
          <h2>Sleep & Recovery Tracker 🌙</h2>
          <p className="view-subtitle">Monitor sleep consistency and restorative rest cycles.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
          <Plus size={16} /> Log Sleep
        </button>
      </div>

      {/* Non-diagnostic disclaimer */}
      <div className="disclaimer-box">
        <AlertCircle size={18} className="text-amber" />
        <p>
          <strong>Sleep & Wellness Disclaimer:</strong> This log is for personal daily tracking and self-reflection. It does not diagnose sleep disorders. Consult a sleep specialist or medical professional for persistent insomnia.
        </p>
      </div>

      <div className="sleep-grid">
        {/* Today's Sleep Card */}
        <div className="glass-card sleep-stat-card">
          <Moon size={32} className="text-purple" />
          <h3>{latestSleep ? `${latestSleep.durationHours} Hours` : '7.8 Hours'}</h3>
          <span className="stat-label">Last Night's Sleep Duration</span>
          <div className="stars-row">
            {[1, 2, 3, 4, 5].map(star => (
              <Star 
                key={star} 
                size={16} 
                className={star <= (latestSleep?.qualityRating || 4) ? 'star-filled' : 'star-empty'}
              />
            ))}
          </div>
        </div>

        {/* Weekly Sleep Average */}
        <div className="glass-card sleep-stat-card">
          <Clock size={32} className="text-accent" />
          <h3>{avgSleepHours} Hours</h3>
          <span className="stat-label">7-Day Average Sleep</span>
          <span className="consistency-tag">Score: 92% Restorative</span>
        </div>
      </div>

      {/* Sleep History */}
      <div className="section-block" style={{ marginTop: '28px' }}>
        <h3 className="block-title">Sleep History Logs</h3>
        <div className="sleep-history-list">
          {sleepLogs.map(s => (
            <div key={s.id} className="glass-card sleep-log-item">
              <div className="s-date-col font-bold">
                <span>{s.date}</span>
                <small>{s.bedtime} → {s.wakeTime}</small>
              </div>

              <div className="s-dur-col">
                <span className="dur-text font-bold">{s.durationHours} hrs</span>
                <div className="stars-row">
                  {[1, 2, 3, 4, 5].map(star => (
                    <Star key={star} size={12} className={star <= s.qualityRating ? 'star-filled' : 'star-empty'} />
                  ))}
                </div>
              </div>

              {s.notes && <p className="s-notes-text">{s.notes}</p>}
            </div>
          ))}
        </div>
      </div>

      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <form className="modal-content glass-card animate-fade-in" onClick={e => e.stopPropagation()} onSubmit={handleSleepSubmit}>
            <div className="modal-header">
              <h3>Log Night's Sleep</h3>
              <button type="button" className="btn-icon" onClick={() => setModalOpen(false)}>✕</button>
            </div>

            <div className="time-row">
              <div className="form-group">
                <label>Bedtime:</label>
                <input type="time" className="step-input" value={bedtime} onChange={e => setBedtime(e.target.value)} required />
              </div>

              <div className="form-group">
                <label>Wake Time:</label>
                <input type="time" className="step-input" value={wakeTime} onChange={e => setWakeTime(e.target.value)} required />
              </div>
            </div>

            <div className="form-group">
              <label>Sleep Quality (1-5 Stars):</label>
              <div className="star-rating-selector">
                {[1, 2, 3, 4, 5].map(star => (
                  <button 
                    key={star} 
                    type="button" 
                    className={`star-select-btn ${star <= quality ? 'active' : ''}`}
                    onClick={() => setQuality(star)}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Notes (optional):</label>
              <input type="text" className="step-input" placeholder="e.g. Slept deeply after 10-min stretch" value={notes} onChange={e => setNotes(e.target.value)} />
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: '8px' }}>Save Sleep Log</button>
          </form>
        </div>
      )}

      <style>{`
        .sleep-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
        }

        @media (min-width: 640px) {
          .sleep-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        .sleep-stat-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          text-align: center;
        }

        .sleep-stat-card h3 {
          font-size: 1.8rem;
          font-weight: 800;
        }

        .stat-label {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .stars-row {
          display: flex;
          gap: 4px;
        }

        .star-filled {
          color: #f59e0b;
          fill: #f59e0b;
        }

        .star-empty {
          color: var(--text-muted);
        }

        .consistency-tag {
          font-size: 0.75rem;
          font-weight: 700;
          color: #10b981;
        }

        .sleep-history-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .sleep-log-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px;
        }

        .s-date-col {
          display: flex;
          flex-direction: column;
        }

        .s-date-col small {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .s-dur-col {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
        }

        .dur-text {
          font-size: 1rem;
          color: var(--accent-primary);
        }

        .star-rating-selector {
          display: flex;
          gap: 8px;
        }

        .star-select-btn {
          flex: 1;
          padding: 10px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          color: var(--text-muted);
          font-size: 1.4rem;
          cursor: pointer;
        }

        .star-select-btn.active {
          color: #f59e0b;
          background: rgba(245, 158, 11, 0.15);
          border-color: #f59e0b;
        }
      `}</style>
    </div>
  );
};
