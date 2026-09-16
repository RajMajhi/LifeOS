import React from 'react';
import { Activity, Play, CheckCircle2, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ExerciseCard: React.FC = () => {
  const { workouts, logWorkout, setActiveTab } = useApp();
  const todayStr = new Date().toISOString().split('T')[0];

  const todayWorkouts = workouts.filter(w => w.completedAt.startsWith(todayStr));
  const latestWorkout = workouts.length > 0 ? workouts[0] : null;

  const handleQuickLogWalk = () => {
    logWorkout({
      title: '30-Min Brisk Walk',
      category: 'walking',
      durationMins: 30,
      caloriesBurned: 140,
      steps: 3500
    });
  };

  return (
    <div className="glass-card exercise-card">
      <div className="card-header-row">
        <div className="header-title">
          <div className="icon-badge red">
            <Activity size={18} />
          </div>
          <div>
            <h3>Exercise & Movement</h3>
            <span className="card-sub">
              {todayWorkouts.length > 0 ? `${todayWorkouts.length} workout(s) logged today` : 'No workouts logged yet'}
            </span>
          </div>
        </div>
        <button className="link-btn" onClick={() => setActiveTab('fitness')}>
          All Workouts <ArrowRight size={14} />
        </button>
      </div>

      {todayWorkouts.length > 0 ? (
        <div className="completed-workout-banner">
          <CheckCircle2 size={20} className="text-emerald" />
          <div className="banner-info">
            <span className="w-title">{todayWorkouts[0].title}</span>
            <span className="w-meta">{todayWorkouts[0].durationMins} mins • {todayWorkouts[0].caloriesBurned || 150} kcal</span>
          </div>
        </div>
      ) : (
        <div className="exercise-action-area">
          <div className="workout-preview font-semibold">
            <span>Suggested: Morning Cardio & Walk</span>
            <small>30 mins • 150 kcal target</small>
          </div>

          <div className="workout-btns">
            <button className="btn btn-primary btn-sm" onClick={handleQuickLogWalk}>
              <CheckCircle2 size={16} /> Quick Complete Walk
            </button>
            <button className="btn btn-secondary btn-sm" onClick={() => setActiveTab('fitness')}>
              <Play size={14} /> Start Custom
            </button>
          </div>
        </div>
      )}

      <style>{`
        .exercise-card {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .icon-badge.red {
          background: rgba(239, 68, 68, 0.15);
          color: #ef4444;
        }

        .completed-workout-banner {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          border-radius: var(--radius-md);
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.3);
        }

        .banner-info {
          display: flex;
          flex-direction: column;
        }

        .banner-info .w-title {
          font-size: 0.9rem;
          font-weight: 700;
        }

        .banner-info .w-meta {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .exercise-action-area {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .workout-preview {
          display: flex;
          flex-direction: column;
          font-size: 0.85rem;
        }

        .workout-preview small {
          color: var(--text-secondary);
          font-size: 0.75rem;
        }

        .workout-btns {
          display: flex;
          gap: 8px;
        }

        .workout-btns button {
          flex: 1;
        }
      `}</style>
    </div>
  );
};
