import React from 'react';
import { X, Bell, CheckCircle2, Clock, Volume2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { requestNotificationPermission } from '../../utils/notifications';

interface NotificationCenterProps {
  onClose: () => void;
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({ onClose }) => {
  const { reminders, toggleReminder, profile, updateProfile } = useApp();

  const handleEnableBrowserNotifications = async () => {
    const granted = await requestNotificationPermission();
    if (granted) {
      updateProfile({ notificationsEnabled: true });
    }
  };

  return (
    <div className="notification-overlay" onClick={onClose}>
      <div className="notification-drawer glass-card animate-fade-in" onClick={e => e.stopPropagation()}>
        <div className="drawer-header">
          <div className="title-area">
            <Bell size={20} className="text-accent" />
            <h3>Notification Center</h3>
          </div>
          <button className="btn-icon" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Browser Permission Banner */}
        {!profile.notificationsEnabled && (
          <div className="permission-banner">
            <Volume2 size={24} />
            <div className="banner-text">
              <h4>Enable Push Alerts</h4>
              <p>Get subtle sound and pop-up reminders for water, study, and stretch breaks.</p>
            </div>
            <button className="btn btn-primary btn-sm" onClick={handleEnableBrowserNotifications}>
              Enable
            </button>
          </div>
        )}

        <div className="drawer-body">
          <h4 className="section-subtitle">Active Schedule Reminders</h4>

          {reminders.length === 0 ? (
            <div className="empty-state">
              <Clock size={32} />
              <p>No active reminders set.</p>
            </div>
          ) : (
            <div className="reminder-list">
              {reminders.map(rem => (
                <div key={rem.id} className={`reminder-item ${rem.enabled ? 'active' : 'disabled'}`}>
                  <div className="reminder-info">
                    <span className="reminder-time">{rem.time}</span>
                    <span className="reminder-title">{rem.title}</span>
                  </div>
                  <button 
                    className={`toggle-switch ${rem.enabled ? 'on' : 'off'}`} 
                    onClick={() => toggleReminder(rem.id)}
                  >
                    <CheckCircle2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <style>{`
          .notification-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(4px);
            z-index: 100;
            display: flex;
            justify-content: flex-end;
          }

          .notification-drawer {
            width: 100%;
            max-width: 380px;
            height: 100%;
            background: var(--bg-surface);
            border-left: 1px solid var(--border-color);
            padding: 20px;
            display: flex;
            flex-direction: column;
            gap: 16px;
            overflow-y: auto;
          }

          .drawer-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
          }

          .title-area {
            display: flex;
            align-items: center;
            gap: 10px;
          }

          .title-area h3 {
            font-size: 1.1rem;
            font-weight: 700;
          }

          .permission-banner {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px;
            border-radius: var(--radius-md);
            background: var(--accent-glow);
            border: 1px solid var(--accent-primary);
          }

          .banner-text h4 {
            font-size: 0.85rem;
            font-weight: 700;
          }

          .banner-text p {
            font-size: 0.75rem;
            color: var(--text-secondary);
          }

          .section-subtitle {
            font-size: 0.8rem;
            font-weight: 700;
            color: var(--text-muted);
            text-transform: uppercase;
            letter-spacing: 0.05em;
            margin-bottom: 10px;
          }

          .reminder-list {
            display: flex;
            flex-direction: column;
            gap: 8px;
          }

          .reminder-item {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 12px;
            border-radius: var(--radius-md);
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
          }

          .reminder-item.disabled {
            opacity: 0.5;
          }

          .reminder-info {
            display: flex;
            flex-direction: column;
          }

          .reminder-time {
            font-size: 0.75rem;
            font-weight: 700;
            color: var(--accent-primary);
          }

          .reminder-title {
            font-size: 0.88rem;
            font-weight: 600;
          }

          .toggle-switch {
            background: transparent;
            border: none;
            cursor: pointer;
            color: var(--text-muted);
          }

          .toggle-switch.on {
            color: var(--accent-primary);
          }

          .empty-state {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
            padding: 40px 0;
            color: var(--text-muted);
          }
        `}</style>
      </div>
    </div>
  );
};
