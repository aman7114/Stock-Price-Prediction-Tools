import React from 'react';
import { Lightbulb, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import './AIInsights.css';

const AIInsights = ({ analysis, loading }) => {
  if (loading) {
    return (
      <div className="glass-card ai-insights-panel loading-panel">
        <div className="ai-spinner"></div>
        <p>Groq AI is analyzing market trends...</p>
      </div>
    );
  }

  if (!analysis) return null;

  const { verdict, explanation, trend } = analysis;

  const getBadgeClass = (rec) => {
    switch (rec?.toLowerCase()) {
      case 'buy': return 'badge-buy';
      case 'sell': return 'badge-sell';
      case 'hold': return 'badge-hold';
      default: return 'badge-hold';
    }
  };
  
  const renderTrendIcon = (t) => {
    switch (t?.toLowerCase()) {
       case 'bullish': return <TrendingUp size={16} className="text-green" />;
       case 'bearish': return <TrendingDown size={16} className="text-red" />;
       default: return <Minus size={16} className="text-yellow" />;
    }
  };

  const getTrendTextWithArrow = (t) => {
    const raw = t?.toLowerCase();
    if (raw === 'bullish') return '↑ Bullish';
    if (raw === 'bearish') return '↓ Bearish';
    return '- Neutral';
  };

  const highlightNumbers = (text) => {
    if (!text) return text;
    const parts = text.split(/(\$?\d+(?:\.\d+)?)/);
    return parts.map((part, index) => {
      if (/^\$?\d+(?:\.\d+)?$/.test(part)) {
        return <strong key={index} style={{ color: 'var(--text-primary)', fontWeight: '700' }}>{part}</strong>;
      }
      return part;
    });
  };

  return (
    <div className="glass-card ai-insights-panel loaded">
      <div className="panel-header">
        <Lightbulb size={20} className="neon-icon-blue" />
        <h3>Groq AI Intelligence</h3>
      </div>

      <div className="recommendation-box">
        <span className="rec-label">Verdict:</span>
        <span className={`rec-badge ${getBadgeClass(verdict)}`}>
          {verdict?.toUpperCase()}
        </span>
      </div>

      <div className="reasoning-box">
        <p>{highlightNumbers(explanation)}</p>
      </div>
      
      <div className="ai-trend-box">
        <span className="rec-label">Outlook:</span>
        <div className="trend-content">
          {renderTrendIcon(trend)}
          <span style={{textTransform: 'capitalize'}}>{getTrendTextWithArrow(trend)}</span>
        </div>
      </div>
    </div>
  );
};

export default AIInsights;
