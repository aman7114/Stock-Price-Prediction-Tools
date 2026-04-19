import React from 'react';
import { CalendarClock, TrendingUp, TrendingDown } from 'lucide-react';
import './PredictionPanel.css';

const PredictionPanel = ({ predictions, model }) => {
  if (!predictions || predictions.length === 0) return null;

  // Calculate overall trend
  const firstPrice = predictions[0][model];
  const lastPrice = predictions[predictions.length - 1][model];
  const isUp = lastPrice >= firstPrice;
  const changeAmt = Math.abs(lastPrice - firstPrice);
  const changePct = (changeAmt / firstPrice) * 100;

  return (
    <div className="glass-card prediction-panel">
      <div className="panel-header">
        <CalendarClock size={20} className="neon-icon-purple" />
        <h3>7-Day Forecast</h3>
      </div>
      
      <div className="trend-summary">
        <div className="trend-icon">
          {isUp ? <TrendingUp size={24} color="var(--neon-green)" /> : <TrendingDown size={24} color="var(--neon-red)" />}
        </div>
        <div className="trend-details">
          <p className="trend-label">Expected Trend</p>
          <h4 className={isUp ? 'text-green' : 'text-red'}>
            {isUp ? '+' : '-'}${changeAmt.toFixed(2)} ({changePct.toFixed(2)}%)
          </h4>
        </div>
      </div>

      <div className="prediction-list">
        {predictions.map((p, index) => {
          // Compare with previous day to determine color
          const prevPrice = index === 0 ? firstPrice : predictions[index - 1][model];
          const dailyUp = p[model] >= prevPrice;

          return (
            <div key={index} className="prediction-item">
              <span className="pred-date">{new Date(p.Date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span>
              <span className={`pred-price ${dailyUp ? 'text-green' : 'text-red'}`}>
                ${p[model].toFixed(2)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PredictionPanel;
