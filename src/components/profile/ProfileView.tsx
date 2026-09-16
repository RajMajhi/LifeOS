import React, { useState } from 'react';
import { User, Download, Upload, RefreshCw, Moon, Sun, Palette, Smartphone, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import { AccentColor } from '../../types';

export const ProfileView: React.FC = () => {
  const { profile, updateProfile, resetAllData, exportDataJSON, importDataJSON } = useApp();
  const { themeMode, setThemeMode, accentColor, setAccentColor, isDark } = useTheme();

  const [importText, setImportText] = useState('');
  const [showImport, setShowImport] = useState(false);

  const handleExport = () => {
    const jsonStr = exportDataJSON();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lifeos-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  };

  const handleImportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (importDataJSON(importText)) {
      alert('Data imported successfully!');
      setShowImport(false);
      setImportText('');
    } else {
      alert('Invalid JSON backup file.');
    }
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset demo data? All custom entries will be reverted to initial defaults.')) {
      resetAllData();
    }
  };

  const colors: { id: AccentColor; label: string; hex: string }[] = [
    { id: 'indigo', label: 'Indigo', hex: '#6366f1' },
    { id: 'emerald', label: 'Emerald', hex: '#10b981' },
    { id: 'violet', label: 'Violet', hex: '#8b5cf6' },
    { id: 'amber', label: 'Amber', hex: '#f59e0b' },
    { id: 'ocean', label: 'Ocean', hex: '#06b6d4' },
  ];

  return (
    <div className="page-wrapper animate-fade-in">
      <div className="view-header-row">
        <div>
          <h2>Profile & Settings 👤</h2>
          <p className="view-subtitle">Manage preferences, theme customization, and private data backup.</p>
        </div>
      </div>

      <div className="profile-grid">
        {/* User Card */}
        <div className="glass-card p-card">
          <div className="p-avatar">
            <User size={36} />
          </div>
          <h3>{profile.name}</h3>
          <span className="p-level">Level {profile.level} • {profile.xp} total XP</span>

          <div className="p-inputs-form">
            <div className="form-group">
              <label>Name / Nickname:</label>
              <input 
                type="text" 
                className="step-input" 
                value={profile.name}
                onChange={e => updateProfile({ name: e.target.value })}
              />
            </div>

            <div className="time-row">
              <div className="form-group">
                <label>Wake Up:</label>
                <input 
                  type="time" 
                  className="step-input" 
                  value={profile.wakeTime}
                  onChange={e => updateProfile({ wakeTime: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Bedtime:</label>
                <input 
                  type="time" 
                  className="step-input" 
                  value={profile.sleepTime}
                  onChange={e => updateProfile({ sleepTime: e.target.value })}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Theme & Accent Color Customizer */}
        <div className="glass-card p-card">
          <div className="card-title-row">
            <Palette size={20} className="text-accent" />
            <h3>Theme & Styling</h3>
          </div>

          <div className="form-group">
            <label>Mode:</label>
            <div className="theme-toggle-row">
              <button 
                className={`theme-btn ${themeMode === 'dark' ? 'active' : ''}`}
                onClick={() => setThemeMode('dark')}
              >
                <Moon size={16} /> Dark Mode
              </button>
              <button 
                className={`theme-btn ${themeMode === 'light' ? 'active' : ''}`}
                onClick={() => setThemeMode('light')}
              >
                <Sun size={16} /> Light Mode
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Accent Color Palette:</label>
            <div className="color-palette-grid">
              {colors.map(c => (
                <button 
                  key={c.id}
                  className={`color-swatch ${accentColor === c.id ? 'active' : ''}`}
                  style={{ background: c.hex }}
                  onClick={() => setAccentColor(c.id)}
                  title={c.label}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Data Privacy & Backup Section */}
      <div className="section-block" style={{ marginTop: '24px' }}>
        <h3 className="block-title">Data Privacy & Local Backup</h3>
        <div className="glass-card data-card">
          <div className="privacy-info">
            <ShieldCheck size={24} className="text-emerald" />
            <p>100% Offline & Private: All your habits, study sessions, and logs stay safely stored in your browser's LocalStorage.</p>
          </div>

          <div className="data-actions-row">
            <button className="btn btn-secondary" onClick={handleExport}>
              <Download size={16} /> Export Backup (JSON)
            </button>
            <button className="btn btn-secondary" onClick={() => setShowImport(!showImport)}>
              <Upload size={16} /> Restore Backup
            </button>
            <button className="btn btn-secondary btn-danger" onClick={handleReset}>
              <RefreshCw size={16} /> Reset Demo Data
            </button>
          </div>

          {showImport && (
            <form onSubmit={handleImportSubmit} className="import-form">
              <textarea 
                className="step-input" 
                placeholder="Paste JSON backup code here..." 
                value={importText} 
                onChange={e => setImportText(e.target.value)}
                rows={4}
              />
              <button type="submit" className="btn btn-primary btn-sm">Load Backup</button>
            </form>
          )}
        </div>
      </div>

      {/* Google Play Store Packaging Guide */}
      <div className="glass-card play-store-box" style={{ marginTop: '24px' }}>
        <Smartphone size={24} className="text-accent" />
        <div>
          <h4>Google Play Store Packaging Ready 🚀</h4>
          <p>This web app is configured with a Web App Manifest (`manifest.json`) and service worker offline support. You can wrap it into an Android APK / AAB using <code>npx @bubblewrap/cli build</code> or Capacitor for Google Play Console submission!</p>
        </div>
      </div>

      <style>{`
        .profile-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }

        @media (min-width: 768px) {
          .profile-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        .p-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          text-align: center;
        }

        .p-avatar {
          width: 70px;
          height: 70px;
          border-radius: var(--radius-full);
          background: var(--accent-glow);
          color: var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .p-card h3 {
          font-size: 1.3rem;
          font-weight: 800;
        }

        .p-level {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--accent-primary);
        }

        .p-inputs-form {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 12px;
          text-align: left;
          margin-top: 8px;
        }

        .card-title-row {
          display: flex;
          align-items: center;
          gap: 8px;
          align-self: flex-start;
        }

        .theme-toggle-row {
          display: flex;
          gap: 8px;
        }

        .theme-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 10px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          color: var(--text-secondary);
          font-weight: 700;
          font-size: 0.82rem;
          cursor: pointer;
        }

        .theme-btn.active {
          background: var(--accent-primary);
          color: #ffffff;
        }

        .color-palette-grid {
          display: flex;
          gap: 12px;
          margin-top: 6px;
        }

        .color-swatch {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-full);
          border: 3px solid transparent;
          cursor: pointer;
        }

        .color-swatch.active {
          border-color: #ffffff;
          box-shadow: 0 0 10px rgba(255,255,255,0.5);
        }

        .data-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .privacy-info {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 0.88rem;
        }

        .data-actions-row {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .btn-danger {
          color: #ef4444;
        }

        .import-form {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 8px;
        }

        .play-store-box {
          padding: 20px 24px;
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .play-store-box h4 {
          font-size: 1rem;
          font-weight: 800;
        }

        .play-store-box p {
          font-size: 0.82rem;
          color: var(--text-secondary);
        }
      `}</style>
    </div>
  );
};
