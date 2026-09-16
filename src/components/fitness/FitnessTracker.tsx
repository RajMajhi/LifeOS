import React, { useState } from 'react';
import { Activity, Plus, CheckCircle2, Flame, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { WorkoutCategory } from '../../types';

export const FitnessTracker: React.FC = () => {
  const { workouts, logWorkout, deleteWorkout } = useApp();
  const [modalOpen, setModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<WorkoutCategory>('running');
  const [durationMins, setDurationMins] = useState(30);
  const [calories, setCalories] = useState(200);

  const categories: { id: WorkoutCategory; label: string; icon: string }[] = [
    { id: 'walking', label: 'Walking', icon: '🚶' },
    { id: 'running', label: 'Running', icon: '🏃' },
    { id: 'cycling', label: 'Cycling', icon: '🚴' },
    { id: 'strength', label: 'Strength', icon: '🏋️' },
    { id: 'bodyweight', label: 'Bodyweight', icon: '🤸' },
    { id: 'yoga', label: 'Yoga', icon: '🧘' },
    { id: 'stretching', label: 'Stretching', icon: '🙆' },
    { id: 'meditation', label: 'Meditation', icon: '🧠' },
    { id: 'sports', label: 'Sports', icon: '⚽' },
    { id: 'custom', label: 'Custom', icon: '⚡' },
  ];

  const handleQuickTemplate = (catLabel: string, catId: WorkoutCategory, mins: number, cals: number) => {
    logWorkout({
      title: catLabel,
      category: catId,
      durationMins: mins,
      caloriesBurned: cals
    });
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    logWorkout({
      title: title.trim(),
      category,
      durationMins: Number(durationMins),
      caloriesBurned: Number(calories)
    });
    setTitle('');
    setModalOpen(false);
  };

  return (
    <div className="page-wrapper animate-fade-in">
      <div className="view-header-row">
        <div>
          <h2>Exercise & Fitness 🏃</h2>
          <p className="view-subtitle">Track physical movement, workouts, and energy expenditure.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
          <Plus size={16} /> Custom Workout
        </button>
      </div>

      {/* Health Disclaimer */}
      <div className="disclaimer-box">
        <AlertCircle size={18} className="text-amber" />
        <p>
          <strong>Health Disclaimer:</strong> Fitness routines and suggestions are provided for general health and self-improvement tracking only. Consult a physician or medical professional before starting intense physical programs.
        </p>
      </div>

      {/* Preset Workout Routines */}
      <div className="section-block">
        <h3 className="block-title">Beginner-Friendly Workout Routines</h3>
        <div className="routines-grid">
          <div className="routine-card glass-card">
            <span className="routine-icon">🌅</span>
            <h4>Morning 10-Min Full Body</h4>
            <p>Jumping jacks, squats, pushups & stretch.</p>
            <button className="btn btn-secondary btn-sm" onClick={() => handleQuickTemplate('Morning 10-Min Full Body', 'bodyweight', 10, 80)}>
              <CheckCircle2 size={14} /> Log 10m
            </button>
          </div>

          <div className="routine-card glass-card">
            <span className="routine-icon">🧘</span>
            <h4>Post-Study Spine Stretch</h4>
            <p>Relieve neck & lower back tension after studying.</p>
            <button className="btn btn-secondary btn-sm" onClick={() => handleQuickTemplate('Post-Study Spine Stretch', 'stretching', 15, 45)}>
              <CheckCircle2 size={14} /> Log 15m
            </button>
          </div>

          <div className="routine-card glass-card">
            <span className="routine-icon">🏃</span>
            <h4>30-Min Brisk Jog</h4>
            <p>Moderate cardio pace to boost mental clarity.</p>
            <button className="btn btn-secondary btn-sm" onClick={() => handleQuickTemplate('30-Min Brisk Jog', 'running', 30, 240)}>
              <CheckCircle2 size={14} /> Log 30m
            </button>
          </div>
        </div>
      </div>

      {/* Workout History Log */}
      <div className="section-block" style={{ marginTop: '28px' }}>
        <h3 className="block-title">Workout History</h3>
        {workouts.length === 0 ? (
          <div className="glass-card empty-history">
            <p>No workouts logged yet. Tap a routine above or log a custom session!</p>
          </div>
        ) : (
          <div className="workout-history-list">
            {workouts.map(w => (
              <div key={w.id} className="glass-card workout-item">
                <div className="w-icon-col">
                  {categories.find(c => c.id === w.category)?.icon || '⚡'}
                </div>
                <div className="w-info-col">
                  <h4>{w.title}</h4>
                  <span className="w-meta">{w.durationMins} mins • {w.caloriesBurned || 150} kcal</span>
                </div>
                <div className="w-date-col">
                  <span>{new Date(w.completedAt).toLocaleDateString()}</span>
                  <button className="del-btn" onClick={() => deleteWorkout(w.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <form className="modal-content glass-card animate-fade-in" onClick={e => e.stopPropagation()} onSubmit={handleCustomSubmit}>
            <div className="modal-header">
              <h3>Log Custom Workout</h3>
              <button type="button" className="btn-icon" onClick={() => setModalOpen(false)}>✕</button>
            </div>

            <div className="form-group">
              <label>Workout Title:</label>
              <input type="text" className="step-input" placeholder="e.g. Upper Body Strength, Evening Cycling" value={title} onChange={e => setTitle(e.target.value)} required />
            </div>

            <div className="form-group">
              <label>Category:</label>
              <select className="step-input" value={category} onChange={e => setCategory(e.target.value as WorkoutCategory)}>
                {categories.map(c => (
                  <option key={c.id} value={c.id}>{c.icon} {c.label}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Duration (mins):</label>
              <input type="number" className="step-input" value={durationMins} onChange={e => setDurationMins(Number(e.target.value))} min="5" max="300" />
            </div>

            <div className="form-group">
              <label>Est. Calories Burned:</label>
              <input type="number" className="step-input" value={calories} onChange={e => setCalories(Number(e.target.value))} min="0" max="2000" />
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: '8px' }}>Log Workout</button>
          </form>
        </div>
      )}

      <style>{`
        .disclaimer-box {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 14px 18px;
          border-radius: var(--radius-md);
          background: rgba(245, 158, 11, 0.1);
          border: 1px solid rgba(245, 158, 11, 0.3);
          font-size: 0.8rem;
          color: var(--text-primary);
          margin-bottom: 24px;
        }

        .section-block {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .block-title {
          font-size: 1.1rem;
          font-weight: 800;
        }

        .routines-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
        }

        @media (min-width: 640px) {
          .routines-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .routine-card {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .routine-icon {
          font-size: 2rem;
        }

        .routine-card h4 {
          font-size: 0.95rem;
          font-weight: 700;
        }

        .routine-card p {
          font-size: 0.8rem;
          color: var(--text-secondary);
          flex: 1;
        }

        .workout-history-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .workout-item {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 14px 18px;
        }

        .w-icon-col {
          font-size: 1.8rem;
        }

        .w-info-col {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .w-info-col h4 {
          font-size: 0.95rem;
          font-weight: 700;
        }

        .w-meta {
          font-size: 0.78rem;
          color: var(--text-secondary);
        }

        .w-date-col {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 4px;
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .empty-history {
          padding: 30px;
          text-align: center;
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
};
