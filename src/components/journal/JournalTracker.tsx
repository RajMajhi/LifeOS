import React, { useState } from 'react';
import { Smile, Save, Calendar, Sparkles, Heart } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MoodType } from '../../types';

export const JournalTracker: React.FC = () => {
  const { journalEntries, saveJournalEntry } = useApp();
  const todayStr = new Date().toISOString().split('T')[0];
  const todayEntry = journalEntries.find(j => j.date === todayStr);

  const [mood, setMood] = useState<MoodType>(todayEntry?.mood || 'great');
  const [energyLevel, setEnergyLevel] = useState<number>(todayEntry?.energyLevel || 8);
  const [stressLevel, setStressLevel] = useState<number>(todayEntry?.stressLevel || 3);
  const [gratitude, setGratitude] = useState<string>(todayEntry?.gratitude || '');
  const [whatWentWell, setWhatWentWell] = useState<string>(todayEntry?.whatWentWell || '');
  const [couldImprove, setCouldImprove] = useState<string>(todayEntry?.couldImprove || '');
  const [whatILearned, setWhatILearned] = useState<string>(todayEntry?.whatILearned || '');
  const [tomorrowPriority, setTomorrowPriority] = useState<string>(todayEntry?.tomorrowPriority || '');

  const moodOptions: { id: MoodType; emoji: string; label: string }[] = [
    { id: 'great', emoji: '😄', label: 'Great' },
    { id: 'good', emoji: '🙂', label: 'Good' },
    { id: 'okay', emoji: '😐', label: 'Okay' },
    { id: 'low', emoji: '😔', label: 'Low' },
    { id: 'difficult', emoji: '😣', label: 'Difficult' },
  ];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveJournalEntry({
      date: todayStr,
      mood,
      energyLevel,
      stressLevel,
      gratitude,
      whatWentWell,
      couldImprove,
      whatILearned,
      tomorrowPriority
    });
    alert('✨ Daily reflection saved!');
  };

  return (
    <div className="page-wrapper animate-fade-in">
      <div className="view-header-row">
        <div>
          <h2>Mood & Daily Reflection 📝</h2>
          <p className="view-subtitle">Private daily reflection for self-awareness, gratitude, and growth.</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="journal-form-grid">
        {/* Mood & Energy Card */}
        <div className="glass-card journal-card">
          <h3>How are you feeling today?</h3>

          <div className="mood-options-row">
            {moodOptions.map(m => (
              <button 
                key={m.id}
                type="button"
                className={`mood-btn ${mood === m.id ? 'active' : ''}`}
                onClick={() => setMood(m.id)}
              >
                <span className="mood-emoji">{m.emoji}</span>
                <span className="mood-label">{m.label}</span>
              </button>
            ))}
          </div>

          <div className="sliders-wrap">
            <div className="slider-group">
              <label>Energy Level: {energyLevel}/10</label>
              <input type="range" min="1" max="10" value={energyLevel} onChange={e => setEnergyLevel(Number(e.target.value))} />
            </div>

            <div className="slider-group">
              <label>Stress Level: {stressLevel}/10</label>
              <input type="range" min="1" max="10" value={stressLevel} onChange={e => setStressLevel(Number(e.target.value))} />
            </div>
          </div>
        </div>

        {/* Reflection Prompts Card */}
        <div className="glass-card journal-card">
          <h3>Daily Prompts</h3>

          <div className="form-group">
            <label>❤️ What are you thankful for today? (Gratitude)</label>
            <textarea 
              className="step-input journal-textarea" 
              placeholder="I am grateful for..."
              value={gratitude}
              onChange={e => setGratitude(e.target.value)}
              rows={2}
            />
          </div>

          <div className="form-group">
            <label>🌟 What went well today?</label>
            <textarea 
              className="step-input journal-textarea" 
              placeholder="Accomplished..."
              value={whatWentWell}
              onChange={e => setWhatWentWell(e.target.value)}
              rows={2}
            />
          </div>

          <div className="form-group">
            <label>🌱 What did you learn or improve?</label>
            <textarea 
              className="step-input journal-textarea" 
              placeholder="Insight or lesson..."
              value={whatILearned}
              onChange={e => setWhatILearned(e.target.value)}
              rows={2}
            />
          </div>

          <div className="form-group">
            <label>🎯 Tomorrow's Top Priority</label>
            <input 
              type="text"
              className="step-input"
              placeholder="The #1 thing to tackle tomorrow"
              value={tomorrowPriority}
              onChange={e => setTomorrowPriority(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary btn-lg" style={{ marginTop: '8px' }}>
            <Save size={18} /> Save Daily Entry
          </button>
        </div>
      </form>

      {/* Mood History Trends */}
      <div className="section-block" style={{ marginTop: '28px' }}>
        <h3 className="block-title">Past Journal Entries</h3>
        <div className="journal-history-list">
          {journalEntries.map(j => (
            <div key={j.id} className="glass-card journal-item font-semibold">
              <div className="j-left">
                <span className="j-emoji">{moodOptions.find(m => m.id === j.mood)?.emoji || '😄'}</span>
                <div>
                  <span className="j-date">{j.date}</span>
                  <p className="j-grat">{j.gratitude || j.whatWentWell || 'Reflective entry'}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .journal-form-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }

        @media (min-width: 768px) {
          .journal-form-grid {
            grid-template-columns: 1fr 1.2fr;
          }
        }

        .journal-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .mood-options-row {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 8px;
        }

        .mood-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: 12px 4px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          cursor: pointer;
        }

        .mood-btn.active {
          border-color: var(--accent-primary);
          background: var(--accent-glow);
        }

        .mood-emoji {
          font-size: 1.8rem;
        }

        .mood-label {
          font-size: 0.72rem;
          font-weight: 700;
          color: var(--text-secondary);
        }

        .sliders-wrap {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .slider-group {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .slider-group label {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-secondary);
        }

        .journal-textarea {
          resize: none;
        }

        .journal-history-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .journal-item {
          padding: 14px 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .j-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .j-emoji {
          font-size: 1.8rem;
        }

        .j-date {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .j-grat {
          font-size: 0.88rem;
          color: var(--text-primary);
        }
      `}</style>
    </div>
  );
};
