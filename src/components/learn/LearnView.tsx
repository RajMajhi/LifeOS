import React, { useState } from 'react';
import { Book, Bookmark, ExternalLink } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const LearnView: React.FC = () => {
  const { insights } = useApp();
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const categories = ['All', 'Neuroscience', 'Human Body', 'Psychology', 'Nutrition'];

  const filtered = categoryFilter === 'All' 
    ? insights 
    : insights.filter(i => i.category === categoryFilter);

  return (
    <div className="page-wrapper animate-fade-in">
      <div className="view-header-row">
        <div>
          <h2>Daily Knowledge & Learning 📖</h2>
          <p className="view-subtitle">Short 1–3 minute credible insights about human science, mind performance, and body optimization.</p>
        </div>
      </div>

      <div className="grow-categories-row">
        {categories.map(cat => (
          <button 
            key={cat}
            className={`grow-cat-pill ${categoryFilter === cat ? 'active' : ''}`}
            onClick={() => setCategoryFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="learn-cards-list">
        {filtered.map(item => (
          <div key={item.id} className="glass-card learn-item-card">
            <div className="learn-card-header">
              <span className="cat-badge">{item.category}</span>
              <span className="read-time font-semibold">⚡ 2 min read</span>
            </div>

            <h3>{item.title}</h3>
            <p className="learn-content">{item.content}</p>

            <div className="cool-fact-banner">
              <strong>💡 Cool Fact:</strong> {item.coolFact}
            </div>

            <div className="why-matters-banner">
              <strong>🎯 Why It Matters:</strong> {item.whyItMatters}
            </div>

            <div className="source-tag font-semibold">
              <ExternalLink size={12} /> Source: {item.source}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .learn-cards-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .learn-item-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .learn-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .cat-badge {
          font-size: 0.75rem;
          font-weight: 800;
          text-transform: uppercase;
          padding: 4px 10px;
          border-radius: var(--radius-full);
          background: var(--accent-glow);
          color: var(--accent-primary);
        }

        .read-time {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .learn-item-card h3 {
          font-size: 1.2rem;
          font-weight: 800;
          color: var(--text-primary);
        }

        .learn-content {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .cool-fact-banner, .why-matters-banner {
          padding: 12px;
          border-radius: var(--radius-md);
          font-size: 0.85rem;
          line-height: 1.4;
        }

        .cool-fact-banner {
          background: rgba(245, 158, 11, 0.1);
          border-left: 4px solid #f59e0b;
        }

        .why-matters-banner {
          background: rgba(99, 102, 241, 0.1);
          border-left: 4px solid var(--accent-primary);
        }

        .source-tag {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-top: 4px;
        }
      `}</style>
    </div>
  );
};
