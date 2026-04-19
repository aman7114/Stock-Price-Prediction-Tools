import React from 'react';
import { Search, TrendingUp, BrainCircuit } from 'lucide-react';
import './Dashboard.css';

const Dashboard = ({ 
  ticker, setTicker, 
  model, setModel, 
  fetchStockData, fetchPredictions, fetchAIInsights,
  loadingMap 
}) => {
  return (
    <div className="dashboard-controls glass-card">
      <div className="input-group">
        <label>Stock Ticker</label>
        <input 
          type="text" 
          value={ticker} 
          onChange={(e) => setTicker(e.target.value.toUpperCase())}
          placeholder="e.g. AAPL, NVDA"
        />
      </div>

      <div className="input-group">
        <label>Prediction Prediction</label>
        <select value={model} onChange={(e) => setModel(e.target.value)}>
          <option value="Linear_Regression">Linear Regression</option>
          <option value="Polynomial_Regression">Polynomial Regression</option>
        </select>
      </div>

      <div className="action-buttons">
        <button 
          className="btn-primary" 
          onClick={fetchStockData}
          disabled={loadingMap.data}
        >
          {loadingMap.data ? <span className="spinner"></span> : <Search size={18} />}
          Fetch Data
        </button>
        
        <button 
          className="btn-secondary predict-btn" 
          onClick={fetchPredictions}
          disabled={loadingMap.predict}
        >
          {loadingMap.predict ? <span className="spinner"></span> : <TrendingUp size={18} />}
          Predict Future
        </button>

        <button 
          className="btn-secondary ai-btn" 
          onClick={fetchAIInsights}
          disabled={loadingMap.ai}
        >
          {loadingMap.ai ? <span className="spinner"></span> : <BrainCircuit size={18} />}
          Grok AI Insights
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
