import React, { useState } from 'react';
import { Plus, Sparkles, Check, Trash2, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TimelineCategory } from '../../types';

export const TimelineView: React.FC = () => {
  const { timeline, toggleTimelineActivity, deleteTimelineActivity, addTimelineActivity, generateSmartSchedule } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [time, setTime] = useState('14:00');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<TimelineCategory>('study');
  const [durationMins, setDurationMins] = useState(45);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTimelineActivity({
      time,
      title: title.trim(),
      category,
      durationMins: Number(durationMins)
    });
    setTitle('');
    setModalOpen(false);
  };

  return (
    <div className="page-wrapper animate-fade-in">
      <div className="view-header-row">
        <div>
          <h2>Daily Timeline & Schedule</h2>
          <p className="view-subtitle">Organize your day chronologically without overwhelming your schedule.</p>
        </div>

        <div className="header-actions">
          <button className="btn btn-secondary" onClick={generateSmartSchedule}>
            <Sparkles size={16} className="text-accent" /> AI Suggested Schedule
          </button>
          <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
            <Plus size={16} /> Add Block
          </button>
        </div>
      </div>

      <div className="timeline-container">
        {timeline.map((act) => (
          <div key={act.id} className={`timeline-card glass-card ${act.completed ? 'completed' : ''}`}>
            <div className="timeline-time font-bold">
              <Clock size={14} />
              <span>{act.time}</span>
            </div>

            <div className="timeline-content">
              <div className="act-header">
                <h4>{act.title}</h4>
                <span className={`cat-pill ${act.category}`}>{act.category}</span>
              </div>
              <small className="act-duration">{act.durationMins} mins duration</small>
            </div>

            <div className="timeline-actions">
              <button 
                className={`check-btn ${act.completed ? 'done' : ''}`}
                onClick={() => toggleTimelineActivity(act.id)}
              >
                <Check size={16} />
              </button>
              <button 
                className="del-btn"
                onClick={() => deleteTimelineActivity(act.id)}
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <form className="modal-content glass-card animate-fade-in" onClick={e => e.stopPropagation()} onSubmit={handleSubmit}>
            <div className="modal-header">
              <h3>Add Schedule Activity</h3>
              <button type="button" className="btn-icon" onClick={() => setModalOpen(false)}>✕</button>
            </div>

            <div className="form-group">
              <label>Time:</label>
              <input type="time" className="step-input" value={time} onChange={e => setTime(e.target.value)} required />
            </div>

            <div className="form-group">
              <label>Activity Title:</label>
              <input type="text" className="step-input" placeholder="e.g. Deep Study, Workout, Reading" value={title} onChange={e => setTitle(e.target.value)} required />
            </div>

            <div className="form-group">
              <label>Category:</label>
              <select className="step-input" value={category} onChange={e => setCategory(e.target.value as any)}>
                <option value="routine">Routine</option>
                <option value="study">Study</option>
                <option value="fitness">Fitness</option>
                <option value="meal">Meal</option>
                <option value="work">Work</option>
                <option value="leisure">Leisure</option>
              </select>
            </div>

            <div className="form-group">
              <label>Duration (mins):</label>
              <input type="number" className="step-input" value={durationMins} onChange={e => setDurationMins(Number(e.target.value))} min="5" max="360" />
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: '8px' }}>Save Activity</button>
          </form>
        </div>
      )}

      <style>{`
        .view-header-row {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 24px;
        }

        @media (min-width: 640px) {
          .view-header-row {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }
        }

        .view-header-row h2 {
          font-size: 1.5rem;
          font-weight: 800;
        }

        .view-subtitle {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .header-actions {
          display: flex;
          gap: 10px;
        }

        .timeline-container {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .timeline-card {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px 20px;
        }

        .timeline-card.completed {
          opacity: 0.6;
        }

        .timeline-card.completed h4 {
          text-decoration: line-through;
        }

        .timeline-time {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.9rem;
          color: var(--accent-primary);
          width: 80px;
          flex-shrink: 0;
        }

        .timeline-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .act-header {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .act-header h4 {
          font-size: 0.95rem;
          font-weight: 700;
        }

        .cat-pill {
          font-size: 0.7rem;
          font-weight: 700;
          padding: 2px 8px;
          border-radius: var(--radius-full);
          text-transform: uppercase;
          background: var(--bg-secondary);
        }

        .act-duration {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .timeline-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .check-btn {
          width: 34px;
          height: 34px;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .check-btn.done {
          background: var(--accent-primary);
          color: #fff;
          border-color: var(--accent-primary);
        }

        .del-btn {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 6px;
        }

        .del-btn:hover {
          color: #ef4444;
        }
      `}</style>
    </div>
  );
};
