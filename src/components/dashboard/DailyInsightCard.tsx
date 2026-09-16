import React from 'react';
import { Lightbulb, ArrowRight, Bookmark } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const DailyInsightCard: React.FC = () => {
  const { insights, setActiveTab } = useApp();
  
  // Pick insight based on day of year
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
  const currentInsight = insights[dayOfYear % insights.length] || insights[0];

  return (
    <div className="glass-card insight-card">
      <div className="card-header-row">
        <div className="header-title">
          <div className="icon-badge yellow">
            <Lightbulb size={18} />
          </div>
          <div>
            <h3>Daily Knowledge Nugget</h3>
            <span className="card-sub">{currentInsight.category}</span>
          </div>
        </div>
        <button className="link-btn" onClick={() => setActiveTab('learn')}>
          Learn Library <ArrowRight size={14} />
        </button>
      </div>

      <div className="insight-content">
        <h4 className="ins-title">{currentInsight.title}</h4>
        <p className="ins-body">{currentInsight.content}</p>

        <div className="ins-fact-box">
          <Bookmark size={16} className="text-accent" />
          <div>
            <strong>Cool Fact:</strong> {currentInsight.coolFact}
          </div>
        </div>
      </div>

      <style>{`
        .insight-card {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .icon-badge.yellow {
          background: rgba(234, 179, 8, 0.15);
          color: #eab308;
        }

        .insight-content {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .ins-title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .ins-body {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.45;
        }

        .ins-fact-box {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          padding: 10px 12px;
          border-radius: var(--radius-md);
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          font-size: 0.8rem;
          color: var(--text-primary);
          margin-top: 4px;
        }
      `}</style>
    </div>
  );
};
