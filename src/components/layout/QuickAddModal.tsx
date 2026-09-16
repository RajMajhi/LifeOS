import React, { useState } from 'react';
import { X, Droplet, Plus, CheckSquare, Activity, BookOpen } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const QuickAddModal: React.FC = () => {
  const { quickAddOpen, setQuickAddOpen, addHydration, addTask, habits, toggleHabit, setActiveTab } = useApp();
  const [activeQuickTab, setActiveQuickTab] = useState<'water' | 'task' | 'habit'>('water');

  // Task form state
  const [taskTitle, setTaskTitle] = useState('');
  const [taskPriority, setTaskPriority] = useState<'low' | 'medium' | 'high' | 'urgent'>('medium');

  if (!quickAddOpen) return null;

  const handleCustomWater = (amount: number) => {
    addHydration(amount);
    setQuickAddOpen(false);
  };

  const handleTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    addTask({
      title: taskTitle.trim(),
      priority: taskPriority,
      category: 'general',
      dueDate: new Date().toISOString().split('T')[0]
    });
    setTaskTitle('');
    setQuickAddOpen(false);
  };

  return (
    <div className="modal-overlay" onClick={() => setQuickAddOpen(false)}>
      <div className="modal-content glass-card animate-fade-in" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Quick Log</h3>
          <button className="btn-icon" onClick={() => setQuickAddOpen(false)}>
            <X size={18} />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="quick-tabs">
          <button 
            className={`quick-tab ${activeQuickTab === 'water' ? 'active' : ''}`}
            onClick={() => setActiveQuickTab('water')}
          >
            <Droplet size={16} />
            <span>Water</span>
          </button>

          <button 
            className={`quick-tab ${activeQuickTab === 'task' ? 'active' : ''}`}
            onClick={() => setActiveQuickTab('task')}
          >
            <CheckSquare size={16} />
            <span>New Task</span>
          </button>

          <button 
            className={`quick-tab ${activeQuickTab === 'habit' ? 'active' : ''}`}
            onClick={() => setActiveQuickTab('habit')}
          >
            <Plus size={16} />
            <span>Habits</span>
          </button>
        </div>

        {/* Water Log Tab */}
        {activeQuickTab === 'water' && (
          <div className="quick-body">
            <p className="quick-desc">Log your water intake in one tap:</p>
            <div className="water-grid">
              <button className="btn btn-secondary water-opt" onClick={() => handleCustomWater(250)}>
                <Droplet size={20} className="text-blue" />
                <span>+250 ml</span>
                <small>Glass</small>
              </button>

              <button className="btn btn-secondary water-opt" onClick={() => handleCustomWater(500)}>
                <Droplet size={24} className="text-blue" />
                <span>+500 ml</span>
                <small>Bottle</small>
              </button>

              <button className="btn btn-secondary water-opt" onClick={() => handleCustomWater(750)}>
                <Droplet size={28} className="text-blue" />
                <span>+750 ml</span>
                <small>Tumbler</small>
              </button>
            </div>
          </div>
        )}

        {/* New Task Tab */}
        {activeQuickTab === 'task' && (
          <form className="quick-body" onSubmit={handleTaskSubmit}>
            <input 
              type="text" 
              className="quick-input"
              placeholder="What do you need to accomplish today?"
              value={taskTitle}
              onChange={e => setTaskTitle(e.target.value)}
              autoFocus
            />

            <div className="priority-selector">
              <label>Priority Level:</label>
              <div className="priority-options">
                {(['low', 'medium', 'high', 'urgent'] as const).map(p => (
                  <button 
                    key={p} 
                    type="button" 
                    className={`priority-btn ${p} ${taskPriority === p ? 'selected' : ''}`}
                    onClick={() => setTaskPriority(p)}
                  >
                    {p.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '8px' }}>
              Add Task
            </button>
          </form>
        )}

        {/* Habit Checkoff Tab */}
        {activeQuickTab === 'habit' && (
          <div className="quick-body">
            <p className="quick-desc">Check off today's habits:</p>
            <div className="habit-list-quick">
              {habits.slice(0, 6).map(h => {
                const isDone = h.completedDates.includes(new Date().toISOString().split('T')[0]);
                return (
                  <div key={h.id} className={`habit-item-quick ${isDone ? 'done' : ''}`} onClick={() => toggleHabit(h.id)}>
                    <span className="h-title">{h.title}</span>
                    <span className="h-streak">🔥 {h.currentStreak}d</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* View Full Section Links */}
        <div className="modal-footer-nav">
          <button className="link-btn" onClick={() => { setQuickAddOpen(false); setActiveTab('study'); }}>
            <BookOpen size={14} /> Start Study Session
          </button>
          <button className="link-btn" onClick={() => { setQuickAddOpen(false); setActiveTab('fitness'); }}>
            <Activity size={14} /> Log Workout
          </button>
        </div>

        <style>{`
          .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.6);
            backdrop-filter: blur(4px);
            z-index: 90;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 16px;
          }

          .modal-content {
            width: 100%;
            max-width: 440px;
            background: var(--bg-surface);
            padding: 24px;
            display: flex;
            flex-direction: column;
            gap: 16px;
          }

          .modal-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
          }

          .modal-header h3 {
            font-size: 1.2rem;
            font-weight: 800;
          }

          .quick-tabs {
            display: flex;
            gap: 8px;
            background: var(--bg-secondary);
            padding: 4px;
            border-radius: var(--radius-md);
          }

          .quick-tab {
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
            padding: 8px;
            border: none;
            border-radius: var(--radius-sm);
            background: transparent;
            color: var(--text-secondary);
            font-weight: 600;
            font-size: 0.82rem;
            cursor: pointer;
          }

          .quick-tab.active {
            background: var(--bg-surface);
            color: var(--text-primary);
            box-shadow: var(--shadow-sm);
          }

          .quick-desc {
            font-size: 0.85rem;
            color: var(--text-secondary);
            margin-bottom: 12px;
          }

          .water-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 10px;
          }

          .water-opt {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 4px;
            padding: 16px 8px;
          }

          .text-blue {
            color: #3b82f6;
          }

          .quick-input {
            width: 100%;
            padding: 12px 14px;
            border-radius: var(--radius-md);
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
            color: var(--text-primary);
            font-size: 0.95rem;
            outline: none;
            margin-bottom: 12px;
          }

          .quick-input:focus {
            border-color: var(--accent-primary);
          }

          .priority-selector label {
            font-size: 0.8rem;
            font-weight: 600;
            color: var(--text-secondary);
          }

          .priority-options {
            display: flex;
            gap: 6px;
            margin-top: 6px;
          }

          .priority-btn {
            flex: 1;
            padding: 6px 4px;
            border-radius: var(--radius-sm);
            border: 1px solid var(--border-color);
            background: var(--bg-secondary);
            color: var(--text-secondary);
            font-size: 0.7rem;
            font-weight: 700;
            cursor: pointer;
          }

          .priority-btn.selected {
            background: var(--accent-primary);
            color: #fff;
            border-color: var(--accent-primary);
          }

          .habit-list-quick {
            display: flex;
            flex-direction: column;
            gap: 8px;
          }

          .habit-item-quick {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 10px 14px;
            border-radius: var(--radius-md);
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
            cursor: pointer;
          }

          .habit-item-quick.done {
            background: rgba(16, 185, 129, 0.15);
            border-color: #10b981;
          }

          .modal-footer-nav {
            display: flex;
            justify-content: space-between;
            border-top: 1px solid var(--border-color);
            padding-top: 12px;
            margin-top: 4px;
          }

          .link-btn {
            background: transparent;
            border: none;
            color: var(--accent-primary);
            font-weight: 600;
            font-size: 0.8rem;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 4px;
          }
        `}</style>
      </div>
    </div>
  );
};
