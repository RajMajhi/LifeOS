import React from 'react';
import { CheckSquare, ArrowRight, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const TasksCard: React.FC = () => {
  const { tasks, toggleTask, setActiveTab } = useApp();
  const todayStr = new Date().toISOString().split('T')[0];

  const todayTasks = tasks.filter(t => t.dueDate === todayStr || !t.dueDate);
  const pendingTasks = todayTasks.filter(t => !t.completed);

  return (
    <div className="glass-card tasks-card">
      <div className="card-header-row">
        <div className="header-title">
          <div className="icon-badge amber">
            <CheckSquare size={18} />
          </div>
          <div>
            <h3>Today's Important Tasks</h3>
            <span className="card-sub">{pendingTasks.length} pending task(s) remaining</span>
          </div>
        </div>
        <button className="link-btn" onClick={() => setActiveTab('tasks')}>
          Task Manager <ArrowRight size={14} />
        </button>
      </div>

      <div className="tasks-body">
        {todayTasks.length === 0 ? (
          <div className="empty-tasks-msg">
            <p>No tasks scheduled for today. Tap "+ Task" to add one!</p>
          </div>
        ) : (
          <div className="tasks-mini-list">
            {todayTasks.slice(0, 4).map(task => (
              <div 
                key={task.id} 
                className={`task-row-mini ${task.completed ? 'completed' : ''}`}
                onClick={() => toggleTask(task.id)}
              >
                <div className={`checkbox-custom ${task.completed ? 'checked' : ''}`}>
                  {task.completed && <Check size={14} />}
                </div>

                <div className="task-content">
                  <span className="task-t">{task.title}</span>
                  {task.dueTime && <small className="task-time">⏰ {task.dueTime}</small>}
                </div>

                <span className={`priority-tag ${task.priority}`}>
                  {task.priority}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .tasks-card {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .icon-badge.amber {
          background: rgba(245, 158, 11, 0.15);
          color: #f59e0b;
        }

        .tasks-mini-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .task-row-mini {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 12px;
          border-radius: var(--radius-md);
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          cursor: pointer;
          transition: background var(--transition-fast);
        }

        .task-row-mini:hover {
          background: var(--bg-tertiary);
        }

        .task-row-mini.completed {
          opacity: 0.6;
        }

        .task-row-mini.completed .task-t {
          text-decoration: line-through;
        }

        .checkbox-custom {
          width: 22px;
          height: 22px;
          border-radius: 6px;
          border: 2px solid var(--border-color-hover);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          background: transparent;
          transition: all var(--transition-fast);
          flex-shrink: 0;
        }

        .checkbox-custom.checked {
          background: var(--accent-primary);
          border-color: var(--accent-primary);
        }

        .task-content {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .task-t {
          font-size: 0.88rem;
          font-weight: 600;
        }

        .task-time {
          font-size: 0.72rem;
          color: var(--text-secondary);
        }

        .priority-tag {
          font-size: 0.68rem;
          font-weight: 800;
          text-transform: uppercase;
          padding: 2px 8px;
          border-radius: var(--radius-full);
        }

        .priority-tag.low { background: rgba(59, 130, 246, 0.15); color: #3b82f6; }
        .priority-tag.medium { background: rgba(245, 158, 11, 0.15); color: #f59e0b; }
        .priority-tag.high { background: rgba(249, 115, 22, 0.15); color: #f97316; }
        .priority-tag.urgent { background: rgba(239, 68, 68, 0.15); color: #ef4444; }

        .empty-tasks-msg {
          font-size: 0.82rem;
          color: var(--text-muted);
          text-align: center;
          padding: 12px 0;
        }
      `}</style>
    </div>
  );
};
