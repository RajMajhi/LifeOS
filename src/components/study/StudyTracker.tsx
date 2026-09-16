import React, { useState, useEffect } from 'react';
import { BookOpen, Play, Pause, RotateCcw, Plus, Volume2, VolumeX, Sparkles, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { audioSynth } from '../../utils/audioSynth';

export const StudyTracker: React.FC = () => {
  const { subjects, studySessions, logStudySession, addSubject, profile } = useApp();

  // Timer State
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(subjects[0]?.id || '');
  const [timerMode, setTimerMode] = useState<'work' | 'shortBreak' | 'longBreak'>('work');
  const [timeLeft, setTimeLeft] = useState<number>(25 * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [ambientSound, setAmbientSound] = useState<'rain' | 'waves' | 'whitenoise' | 'off'>('off');
  const [sessionNotes, setSessionNotes] = useState<string>('');

  // Add Subject modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [newSubName, setNewSubName] = useState('');
  const [newSubColor, setNewSubColor] = useState('#6366f1');
  const [newSubTarget, setNewSubTarget] = useState(300);

  // Timer countdown loop
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      // Session finished!
      const currentSubject = subjects.find(s => s.id === selectedSubjectId);
      const sessionMins = timerMode === 'work' ? 25 : 5;
      logStudySession({
        subjectId: selectedSubjectId || 'general',
        subjectName: currentSubject?.name || 'General Study',
        durationMins: sessionMins,
        notes: sessionNotes || 'Completed focus session.'
      });
      audioSynth.stopAll();
      setAmbientSound('off');
      alert(`🎉 Focus Session Finished! Logged ${sessionMins} mins of study.`);
    }
    return () => {
      if (interval !== null) {
        clearInterval(interval);
      }
    };

  }, [isRunning, timeLeft, selectedSubjectId, timerMode, sessionNotes, subjects, logStudySession]);

  const handleModeChange = (mode: 'work' | 'shortBreak' | 'longBreak') => {
    setTimerMode(mode);
    setIsRunning(false);
    if (mode === 'work') setTimeLeft(25 * 60);
    else if (mode === 'shortBreak') setTimeLeft(5 * 60);
    else setTimeLeft(15 * 60);
  };

  const handleSoundToggle = (sound: 'rain' | 'waves' | 'whitenoise' | 'off') => {
    setAmbientSound(sound);
    audioSynth.playSound(sound);
  };

  const formatTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleAddSubjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubName.trim()) return;
    addSubject({
      name: newSubName.trim(),
      color: newSubColor,
      targetMinsPerWeek: Number(newSubTarget)
    });
    setNewSubName('');
    setModalOpen(false);
  };

  return (
    <div className="page-wrapper animate-fade-in">
      <div className="view-header-row">
        <div>
          <h2>Study & Focus Mode 📚</h2>
          <p className="view-subtitle">Pomodoro focus timer, subjects manager & ambient soundscapes.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
          <Plus size={16} /> Add Subject
        </button>
      </div>

      <div className="study-grid">
        {/* Main Pomodoro Focus Timer */}
        <div className="glass-card timer-card">
          {/* Mode Selector */}
          <div className="pomo-modes">
            <button
              className={`pomo-btn ${timerMode === 'work' ? 'active' : ''}`}
              onClick={() => handleModeChange('work')}
            >
              Focus (25m)
            </button>
            <button
              className={`pomo-btn ${timerMode === 'shortBreak' ? 'active' : ''}`}
              onClick={() => handleModeChange('shortBreak')}
            >
              Short Break (5m)
            </button>
            <button
              className={`pomo-btn ${timerMode === 'longBreak' ? 'active' : ''}`}
              onClick={() => handleModeChange('longBreak')}
            >
              Long Break (15m)
            </button>
          </div>

          {/* Subject Dropdown */}
          <div className="subject-select-wrap">
            <label>Subject for this session:</label>
            <select
              className="step-input"
              value={selectedSubjectId}
              onChange={e => setSelectedSubjectId(e.target.value)}
            >
              {subjects.map(s => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>

          {/* Clock Display */}
          <div className="clock-display">
            <span className="clock-digits">{formatTimer(timeLeft)}</span>
            <span className="clock-label">{timerMode === 'work' ? 'Deep Work Session' : 'Relaxation Break'}</span>
          </div>

          {/* Play/Pause Controls */}
          <div className="timer-controls">
            <button
              className={`btn btn-lg ${isRunning ? 'btn-secondary' : 'btn-primary'}`}
              onClick={() => setIsRunning(!isRunning)}
            >
              {isRunning ? <><Pause size={20} /> Pause</> : <><Play size={20} /> Start Focus</>}
            </button>
            <button
              className="btn btn-secondary btn-icon"
              onClick={() => { setIsRunning(false); handleModeChange(timerMode); }}
              title="Reset Timer"
            >
              <RotateCcw size={18} />
            </button>
          </div>

          {/* Ambient Sound Synthesizer */}
          <div className="ambient-sound-section">
            <label className="font-semibold" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Volume2 size={16} /> Ambient Focus Sounds (Web Audio):
            </label>
            <div className="sound-btns">
              {(['off', 'rain', 'waves', 'whitenoise'] as const).map(sound => (
                <button
                  key={sound}
                  className={`sound-chip ${ambientSound === sound ? 'active' : ''}`}
                  onClick={() => handleSoundToggle(sound)}
                >
                  {sound === 'off' ? 'Off' : sound === 'rain' ? '🌧️ Rain' : sound === 'waves' ? '🌊 Waves' : '📻 White Noise'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Subjects List & Goal Progress */}
        <div className="glass-card subjects-card">
          <h3>Subjects & Targets</h3>
          <div className="subjects-list">
            {subjects.map(sub => {
              const totalMins = studySessions
                .filter(s => s.subjectId === sub.id)
                .reduce((acc, s) => acc + s.durationMins, 0);

              return (
                <div key={sub.id} className="subject-row" style={{ borderLeftColor: sub.color }}>
                  <div className="sub-info">
                    <h4>{sub.name}</h4>
                    <small>{totalMins} mins studied of {sub.targetMinsPerWeek}m weekly target</small>
                  </div>
                  <span className="sub-badge" style={{ background: `${sub.color}25`, color: sub.color }}>
                    {totalMins}m
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <form className="modal-content glass-card animate-fade-in" onClick={e => e.stopPropagation()} onSubmit={handleAddSubjectSubmit}>
            <div className="modal-header">
              <h3>Add Study Subject</h3>
              <button type="button" className="btn-icon" onClick={() => setModalOpen(false)}>✕</button>
            </div>

            <div className="form-group">
              <label>Subject Name:</label>
              <input type="text" className="step-input" placeholder="e.g. Neuroscience, Physics, Spanish" value={newSubName} onChange={e => setNewSubName(e.target.value)} required />
            </div>

            <div className="form-group">
              <label>Theme Color:</label>
              <input type="color" className="step-input" value={newSubColor} onChange={e => setNewSubColor(e.target.value)} style={{ height: '45px', cursor: 'pointer' }} />
            </div>

            <div className="form-group">
              <label>Weekly Target (mins):</label>
              <input type="number" className="step-input" value={newSubTarget} onChange={e => setNewSubTarget(Number(e.target.value))} min="30" max="2000" />
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: '8px' }}>Create Subject</button>
          </form>
        </div>
      )}

      <style>{`
        .study-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }

        @media (min-width: 768px) {
          .study-grid {
            grid-template-columns: 1.2fr 0.8fr;
          }
        }

        .timer-card {
          padding: 30px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
          text-align: center;
        }

        .pomo-modes {
          display: flex;
          gap: 6px;
          background: var(--bg-secondary);
          padding: 4px;
          border-radius: var(--radius-md);
          width: 100%;
          max-width: 360px;
        }

        .pomo-btn {
          flex: 1;
          padding: 8px 4px;
          border: none;
          background: transparent;
          color: var(--text-secondary);
          font-size: 0.78rem;
          font-weight: 700;
          border-radius: var(--radius-sm);
          cursor: pointer;
        }

        .pomo-btn.active {
          background: var(--accent-primary);
          color: #ffffff;
        }

        .subject-select-wrap {
          width: 100%;
          max-width: 360px;
          text-align: left;
        }

        .subject-select-wrap label {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-secondary);
          margin-bottom: 4px;
          display: block;
        }

        .clock-display {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 30px;
          border-radius: var(--radius-full);
          background: var(--bg-secondary);
          width: 220px;
          height: 220px;
          border: 4px solid var(--accent-primary);
          box-shadow: 0 0 30px var(--accent-glow);
        }

        .clock-digits {
          font-size: 3.2rem;
          font-weight: 800;
          color: var(--text-primary);
          line-height: 1;
        }

        .clock-label {
          font-size: 0.75rem;
          color: var(--text-secondary);
          margin-top: 6px;
        }

        .timer-controls {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .ambient-sound-section {
          width: 100%;
          border-top: 1px solid var(--border-color);
          padding-top: 16px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          text-align: left;
        }

        .sound-btns {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .sound-chip {
          padding: 6px 12px;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          color: var(--text-secondary);
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
        }

        .sound-chip.active {
          background: var(--accent-primary);
          color: #fff;
          border-color: var(--accent-primary);
        }

        .subjects-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .subjects-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .subject-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 14px;
          border-radius: var(--radius-md);
          background: var(--bg-secondary);
          border-left: 5px solid var(--accent-primary);
        }

        .sub-info h4 {
          font-size: 0.92rem;
          font-weight: 700;
        }

        .sub-info small {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .sub-badge {
          font-size: 0.78rem;
          font-weight: 800;
          padding: 4px 10px;
          border-radius: var(--radius-full);
        }
      `}</style>
    </div>
  );
};
