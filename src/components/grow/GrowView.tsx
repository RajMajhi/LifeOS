import React, { useState } from 'react';
import { Compass, CheckCircle2, Flame, Sparkles, Award } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const GrowView: React.FC = () => {
  const { challenges, toggleChallenge } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Communication', 'Confidence', 'Discipline', 'Productivity', 'Emotional Intelligence'];

  const filteredChallenges = selectedCategory === 'All' 
    ? challenges 
    : challenges.filter(c => c.category === selectedCategory);

  return (
    <div className="page-wrapper animate-fade-in">
      <div className="view-header-row">
        <div>
          <h2>Personal Development & Skill Challenges 🧠</h2>
          <p className="view-subtitle">Actionable daily micro-challenges to build confidence, discipline, and emotional intelligence.</p>
        </div>
      </div>

      {/* Category Pills */}
      <div className="grow-categories-row">
        {categories.map(cat => (
          <button 
            key={cat}
            className={`grow-cat-pill ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Daily Challenges List */}
      <div className="challenges-grid">
        {filteredChallenges.map(ch => (
          <div key={ch.id} className={`glass-card challenge-card ${ch.completedToday ? 'completed' : ''}`}>
            <div className="ch-header">
              <span className="ch-cat-badge">{ch.category}</span>
              <div className="ch-streak font-bold">
                <Flame size={14} className="text-orange" />
                <span>{ch.streak}d streak</span>
              </div>
            </div>

            <h4>{ch.title}</h4>
            <p className="ch-desc">{ch.description}</p>

            <button 
              className={`btn ${ch.completedToday ? 'btn-secondary' : 'btn-primary'} ch-btn`}
              onClick={() => toggleChallenge(ch.id)}
            >
              <CheckCircle2 size={16} />
              {ch.completedToday ? 'Challenge Completed!' : 'Mark Completed Today (+25 XP)'}
            </button>
          </div>
        ))}
      </div>

      <style>{`
        .grow-categories-row {
          display: flex;
          gap: 8px;
          margin-bottom: 20px;
          overflow-x: auto;
          padding-bottom: 4px;
        }

        .grow-cat-pill {
          padding: 8px 16px;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          color: var(--text-secondary);
          font-size: 0.78rem;
          font-weight: 700;
          cursor: pointer;
        }

        .grow-cat-pill.active {
          background: var(--accent-primary);
          color: #ffffff;
          border-color: var(--accent-primary);
        }

        .challenges-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
        }

        @media (min-width: 640px) {
          .challenges-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        .challenge-card {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .challenge-card.completed {
          border-color: #10b981;
          background: rgba(16, 185, 129, 0.08);
        }

        .ch-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .ch-cat-badge {
          font-size: 0.7rem;
          font-weight: 800;
          text-transform: uppercase;
          padding: 4px 10px;
          border-radius: var(--radius-full);
          background: var(--accent-glow);
          color: var(--accent-primary);
        }

        .ch-streak {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 0.78rem;
          color: #f97316;
        }

        .challenge-card h4 {
          font-size: 1.05rem;
          font-weight: 800;
        }

        .ch-desc {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.45;
          flex: 1;
        }

        .ch-btn {
          width: 100%;
          margin-top: 4px;
        }
      `}</style>
    </div>
  );
};
