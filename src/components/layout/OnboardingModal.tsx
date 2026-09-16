import React, { useState } from 'react';
import { Sparkles, ArrowRight, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const OnboardingModal: React.FC = () => {
  const { profile, updateProfile } = useApp();
  const [step, setStep] = useState(1);

  const [name, setName] = useState(profile.name || 'Alex');
  const [wakeTime, setWakeTime] = useState(profile.wakeTime || '06:30');
  const [sleepTime, setSleepTime] = useState(profile.sleepTime || '22:30');
  const [waterGoal, setWaterGoal] = useState(profile.dailyWaterGoalMl || 2500);
  const [studyGoal, setStudyGoal] = useState(profile.dailyStudyGoalMins || 120);

  if (profile.onboardingCompleted) return null;

  const handleComplete = () => {
    updateProfile({
      name: name.trim() || 'Friend',
      wakeTime,
      sleepTime,
      dailyWaterGoalMl: Number(waterGoal),
      dailyStudyGoalMins: Number(studyGoal),
      onboardingCompleted: true
    });
  };

  return (
    <div className="onboarding-overlay">
      <div className="onboarding-card glass-card animate-fade-in">
        <div className="onboarding-header">
          <div className="sparkle-badge">
            <Sparkles size={20} />
          </div>
          <h2>Welcome to Life OS</h2>
          <p>Let's customize your personal daily dashboard in 2 easy steps.</p>
        </div>

        {step === 1 && (
          <div className="step-body">
            <div className="input-group">
              <label>What should we call you?</label>
              <input 
                type="text" 
                className="step-input" 
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Your name or nickname"
              />
            </div>

            <div className="time-row">
              <div className="input-group">
                <label>Typical Wake Up Time:</label>
                <input 
                  type="time" 
                  className="step-input" 
                  value={wakeTime}
                  onChange={e => setWakeTime(e.target.value)}
                />
              </div>

              <div className="input-group">
                <label>Typical Bedtime:</label>
                <input 
                  type="time" 
                  className="step-input" 
                  value={sleepTime}
                  onChange={e => setSleepTime(e.target.value)}
                />
              </div>
            </div>

            <button className="btn btn-primary step-btn" onClick={() => setStep(2)}>
              Next Step <ArrowRight size={18} />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="step-body">
            <div className="input-group">
              <label>Daily Hydration Goal (ml):</label>
              <div className="range-wrap">
                <input 
                  type="range" 
                  min="1500" 
                  max="4000" 
                  step="250" 
                  value={waterGoal}
                  onChange={e => setWaterGoal(Number(e.target.value))}
                />
                <span className="range-val">{waterGoal} ml / day</span>
              </div>
            </div>

            <div className="input-group">
              <label>Daily Study / Productivity Goal (mins):</label>
              <div className="range-wrap">
                <input 
                  type="range" 
                  min="30" 
                  max="360" 
                  step="15" 
                  value={studyGoal}
                  onChange={e => setStudyGoal(Number(e.target.value))}
                />
                <span className="range-val">{studyGoal} mins ({Math.floor(studyGoal / 60)}h {studyGoal % 60}m)</span>
              </div>
            </div>

            <button className="btn btn-primary step-btn" onClick={handleComplete}>
              Complete & Build Dashboard <Check size={18} />
            </button>

            <button className="skip-btn" onClick={() => updateProfile({ onboardingCompleted: true })}>
              Skip customization for now
            </button>
          </div>
        )}

        <style>{`
          .onboarding-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(9, 13, 22, 0.85);
            backdrop-filter: blur(16px);
            z-index: 200;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
          }

          .onboarding-card {
            width: 100%;
            max-width: 480px;
            background: var(--bg-surface);
            padding: 32px;
            display: flex;
            flex-direction: column;
            gap: 20px;
            text-align: center;
          }

          .sparkle-badge {
            width: 52px;
            height: 52px;
            border-radius: var(--radius-full);
            background: var(--accent-glow);
            color: var(--accent-primary);
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 12px auto;
          }

          .onboarding-header h2 {
            font-size: 1.5rem;
            font-weight: 800;
            margin-bottom: 6px;
          }

          .onboarding-header p {
            font-size: 0.88rem;
            color: var(--text-secondary);
          }

          .step-body {
            display: flex;
            flex-direction: column;
            gap: 16px;
            text-align: left;
          }

          .input-group {
            display: flex;
            flex-direction: column;
            gap: 6px;
          }

          .input-group label {
            font-size: 0.85rem;
            font-weight: 700;
            color: var(--text-secondary);
          }

          .step-input {
            padding: 12px 16px;
            border-radius: var(--radius-md);
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
            color: var(--text-primary);
            font-size: 1rem;
            outline: none;
          }

          .time-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
          }

          .range-wrap {
            display: flex;
            flex-direction: column;
            gap: 6px;
          }

          .range-val {
            font-size: 0.9rem;
            font-weight: 700;
            color: var(--accent-primary);
            text-align: right;
          }

          .step-btn {
            width: 100%;
            padding: 14px;
            margin-top: 8px;
          }

          .skip-btn {
            background: transparent;
            border: none;
            color: var(--text-muted);
            font-size: 0.8rem;
            cursor: pointer;
            text-align: center;
          }
        `}</style>
      </div>
    </div>
  );
};
