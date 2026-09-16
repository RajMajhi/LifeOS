import React, { useState } from 'react';
import { Smile, Plus, Flame, Award, Check, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const HabitTracker: React.FC = () => {
  const { habits, toggleHabit, createHabit, deleteHabit } = useApp();
  const [modalOpen, setModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Health');
  const [color, setColor] = useState('#3b82f6');
  const [targetDays, setTargetDays] = useState(7);

  // Generate last 7 days array
  const last7Days: { dateStr: string; dayLabel: string }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    last7Days.push({
      dateStr: d.toISOString().split('T')[0],
      dayLabel: d.toLocaleDateString('en-US', { weekday: 'narrow' })
    });
  }

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    createHabit({
      title: title.trim(),
      category,
      color,
      iconName: 'Smile',
      targetDaysPerWeek: Number(targetDays)
    });
    setTitle('');
    setModalOpen(false);
  };

  return (
    <div className="page-wrapper animate-fade-in">
      <div className="view-header-row">
        <div>
          <h2>Habit Tracker Matrix 🔥</h2>
          <p className="view-subtitle">Build momentum through continuous daily habits and streak protection.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
          <Plus size={16} /> New Habit
        </button>
      </div>

      <div className="habits-matrix-container">
        {/* Days Header */}
        <div className="matrix-header-row">
          <span className="col-habit-title">Habit Name</span>
          <div className="col-days-group">
            {last7Days.map(d => (
              <div key={d.dateStr} className="day-head-cell font-bold">
                <span>{d.dayLabel}</span>
              </div>
            ))}
          </div>
          <span className="col-streak-title">Streak</span>
        </div>

        {/* Habits Rows */}
        <div className="matrix-body">
          {habits.map(h => (
            <div key={h.id} className="glass-card habit-matrix-row">
              <div className="habit-meta-col">
                <span className="h-name font-bold">{h.title}</span>
                <span className="h-cat">{h.category}</span>
              </div>

              <div className="col-days-group">
                {last7Days.map(d => {
                  const isDone = h.completedDates.includes(d.dateStr);
                  return (
                    <button 
                      key={d.dateStr}
                      className={`day-check-cell ${isDone ? 'done' : ''}`}
                      onClick={() => toggleHabit(h.id, d.dateStr)}
                    >
                      {isDone && <Check size={14} />}
                    </button>
                  );
                })}
              </div>

              <div className="habit-streak-col">
                <div className="streak-badge">
                  <Flame size={14} className="text-orange" />
                  <span>{h.currentStreak}d</span>
                </div>
                <button className="del-btn-sm" onClick={() => deleteHabit(h.id)}>✕</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <form className="modal-content glass-card animate-fade-in" onClick={e => e.stopPropagation()} onSubmit={handleCreateSubmit}>
            <div className="modal-header">
              <h3>Build New Habit</h3>
              <button type="button" className="btn-icon" onClick={() => setModalOpen(false)}>✕</button>
            </div>

            <div className="form-group">
              <label>Habit Name:</label>
              <input type="text" className="step-input" placeholder="e.g. Read 20 pages, 15-min meditation" value={title} onChange={e => setTitle(e.target.value)} required />
            </div>

            <div className="form-group">
              <label>Category:</label>
              <select className="step-input" value={category} onChange={e => setCategory(e.target.value)}>
                <option value="Health">Health</option>
                <option value="Fitness">Fitness</option>
                <option value="Productivity">Productivity</option>
                <option value="Learning">Learning</option>
                <option value="Mindfulness">Mindfulness</option>
              </select>
            </div>

            <div className="form-group">
              <label>Target Days Per Week:</label>
              <input type="number" className="step-input" value={targetDays} onChange={e => setTargetDays(Number(e.target.value))} min="1" max="7" />
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: '8px' }}>Save Habit</button>
          </form>
        </div>
      )}

      <style>{`
        .habits-matrix-container {
          display: flex;
          flex-direction: column;
          gap: 12px;
          overflow-x: auto;
        }

        .matrix-header-row {
          display: flex;
          align-items: center;
          padding: 8px 16px;
          color: var(--text-muted);
          font-size: 0.78rem;
          font-weight: 700;
        }

        .col-habit-title {
          width: 220px;
          flex-shrink: 0;
        }

        .col-days-group {
          flex: 1;
          display: flex;
          justify-content: space-around;
          max-width: 380px;
        }

        .day-head-cell {
          width: 32px;
          text-align: center;
        }

        .col-streak-title {
          width: 80px;
          text-align: right;
          flex-shrink: 0;
        }

        .matrix-body {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .habit-matrix-row {
          display: flex;
          align-items: center;
          padding: 14px 16px;
        }

        .habit-meta-col {
          width: 220px;
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
        }

        .h-name {
          font-size: 0.9rem;
        }

        .h-cat {
          font-size: 0.72rem;
          color: var(--text-secondary);
        }

        .day-check-cell {
          width: 34px;
          height: 34px;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .day-check-cell.done {
          background: #10b981;
          border-color: #10b981;
        }

        .habit-streak-col {
          width: 80px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
        }

        .streak-badge {
          display: flex;
          align-items: center;
          gap: 2px;
          font-size: 0.78rem;
          font-weight: 700;
          color: #f97316;
        }

        .del-btn-sm {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          font-size: 0.8rem;
        }

        .del-btn-sm:hover {
          color: #ef4444;
        }
      `}</style>
    </div>
  );
};
