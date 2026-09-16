import React, { useState } from 'react';
import { Plus, CheckSquare, Trash2, Check, Clock, AlertTriangle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Priority, TaskCategory } from '../../types';

export const TaskManager: React.FC = () => {
  const { tasks, addTask, toggleTask, deleteTask } = useApp();
  const [filter, setFilter] = useState<'today' | 'upcoming' | 'overdue' | 'completed'>('today');
  const [modalOpen, setModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState<TaskCategory>('study');
  const [dueDate, setDueDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [dueTime, setDueTime] = useState<string>('16:00');

  const todayStr = new Date().toISOString().split('T')[0];

  const filteredTasks = tasks.filter(t => {
    if (filter === 'completed') return t.completed;
    if (t.completed) return false;
    
    if (filter === 'today') return t.dueDate === todayStr || !t.dueDate;
    if (filter === 'upcoming') return t.dueDate && t.dueDate > todayStr;
    if (filter === 'overdue') return t.dueDate && t.dueDate < todayStr;
    return true;
  });

  const handleTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask({
      title: title.trim(),
      description: description.trim(),
      priority,
      category,
      dueDate,
      dueTime
    });
    setTitle('');
    setDescription('');
    setModalOpen(false);
  };

  return (
    <div className="page-wrapper animate-fade-in">
      <div className="view-header-row">
        <div>
          <h2>Task & To-Do System 📋</h2>
          <p className="view-subtitle">Organize daily priorities and stay focused on what matters most.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
          <Plus size={16} /> Create Task
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="task-tabs-row">
        {(['today', 'upcoming', 'overdue', 'completed'] as const).map(tab => (
          <button 
            key={tab} 
            className={`task-tab ${filter === tab ? 'active' : ''}`}
            onClick={() => setFilter(tab)}
          >
            {tab.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Task List */}
      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <div className="glass-card empty-task">
            <CheckSquare size={36} className="text-muted" />
            <p>No {filter} tasks found. All caught up!</p>
          </div>
        ) : (
          filteredTasks.map(task => (
            <div key={task.id} className={`glass-card task-card-item ${task.completed ? 'completed' : ''}`}>
              <div 
                className={`task-checkbox ${task.completed ? 'checked' : ''}`}
                onClick={() => toggleTask(task.id)}
              >
                {task.completed && <Check size={16} />}
              </div>

              <div className="task-details">
                <div className="task-header-row">
                  <h4 className="t-title">{task.title}</h4>
                  <span className={`priority-tag ${task.priority}`}>{task.priority}</span>
                </div>

                {task.description && <p className="t-desc">{task.description}</p>}

                <div className="t-meta-row">
                  <span className="t-cat">{task.category}</span>
                  {task.dueDate && (
                    <span className="t-date">
                      <Clock size={12} /> {task.dueDate} {task.dueTime}
                    </span>
                  )}
                </div>
              </div>

              <button className="del-btn" onClick={() => deleteTask(task.id)}>
                <Trash2 size={16} />
              </button>
            </div>
          ))
        )}
      </div>

      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <form className="modal-content glass-card animate-fade-in" onClick={e => e.stopPropagation()} onSubmit={handleTaskSubmit}>
            <div className="modal-header">
              <h3>Create New Task</h3>
              <button type="button" className="btn-icon" onClick={() => setModalOpen(false)}>✕</button>
            </div>

            <div className="form-group">
              <label>Task Title:</label>
              <input type="text" className="step-input" placeholder="e.g. Finish math problem set" value={title} onChange={e => setTitle(e.target.value)} required />
            </div>

            <div className="form-group">
              <label>Description (optional):</label>
              <input type="text" className="step-input" placeholder="Add extra notes or links..." value={description} onChange={e => setDescription(e.target.value)} />
            </div>

            <div className="time-row">
              <div className="form-group">
                <label>Priority:</label>
                <select className="step-input" value={priority} onChange={e => setPriority(e.target.value as Priority)}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>

              <div className="form-group">
                <label>Category:</label>
                <select className="step-input" value={category} onChange={e => setCategory(e.target.value as TaskCategory)}>
                  <option value="general">General</option>
                  <option value="study">Study</option>
                  <option value="work">Work</option>
                  <option value="health">Health</option>
                  <option value="personal">Personal</option>
                </select>
              </div>
            </div>

            <div className="time-row">
              <div className="form-group">
                <label>Due Date:</label>
                <input type="date" className="step-input" value={dueDate} onChange={e => setDueDate(e.target.value)} />
              </div>

              <div className="form-group">
                <label>Due Time:</label>
                <input type="time" className="step-input" value={dueTime} onChange={e => setDueTime(e.target.value)} />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: '8px' }}>Add Task</button>
          </form>
        </div>
      )}

      <style>{`
        .task-tabs-row {
          display: flex;
          gap: 8px;
          margin-bottom: 20px;
          overflow-x: auto;
          padding-bottom: 4px;
        }

        .task-tab {
          padding: 8px 16px;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          color: var(--text-secondary);
          font-size: 0.78rem;
          font-weight: 700;
          cursor: pointer;
        }

        .task-tab.active {
          background: var(--accent-primary);
          color: #ffffff;
          border-color: var(--accent-primary);
        }

        .task-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .task-card-item {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          padding: 16px 20px;
        }

        .task-card-item.completed {
          opacity: 0.55;
        }

        .task-card-item.completed .t-title {
          text-decoration: line-through;
        }

        .task-checkbox {
          width: 24px;
          height: 24px;
          border-radius: 6px;
          border: 2px solid var(--border-color-hover);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          background: transparent;
          cursor: pointer;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .task-checkbox.checked {
          background: var(--accent-primary);
          border-color: var(--accent-primary);
        }

        .task-details {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .task-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }

        .t-title {
          font-size: 0.95rem;
          font-weight: 700;
        }

        .t-desc {
          font-size: 0.82rem;
          color: var(--text-secondary);
        }

        .t-meta-row {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-top: 4px;
        }

        .t-cat {
          font-weight: 700;
          text-transform: uppercase;
        }

        .empty-task {
          padding: 40px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
};
