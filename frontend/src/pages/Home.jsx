import React, { useState } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Dashboard from '../components/Dashboard';
import StockChart from '../components/StockChart';
import PredictionPanel from '../components/PredictionPanel';
import AIInsights from '../components/AIInsights';
import MethodExplanation from '../components/MethodExplanation';
import './Home.css';

import { API_BASE_URL } from '../config';

const API_BASE = `${API_BASE_URL}/api`;

const Home = () => {
  const [ticker, setTicker] = useState('AAPL');
  const [model, setModel] = useState('Linear_Regression');
  
  const [loadingMap, setLoadingMap] = useState({
    data: false,
    predict: false,
    ai: false
  });
  
  const [stockData, setStockData] = useState(null);
  const [companyInfo, setCompanyInfo] = useState(null);
  const [predictions, setPredictions] = useState(null);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [error, setError] = useState('');

  const fetchStockData = async () => {
    if (!ticker) return;
    setLoadingMap(prev => ({ ...prev, data: true }));
    setError('');
    try {
      const res = await axios.get(`${API_BASE}/stock-data?ticker=${ticker}`);
      setStockData(res.data.historical_data);
      setCompanyInfo(res.data.company_info);
      setPredictions(null); // reset old predictions
      setAiAnalysis(null);
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.error || 'Failed to fetch stock data');
    } finally {
      setLoadingMap(prev => ({ ...prev, data: false }));
    }
  };

  const fetchPredictions = async () => {
    if (!stockData) {
      setError('Please fetch stock data first');
      return;
    }
    setLoadingMap(prev => ({ ...prev, predict: true }));
    setError('');
    try {
      const res = await axios.get(`${API_BASE}/predict?ticker=${ticker}`);
      setPredictions(res.data.predictions);
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.error || 'Failed to fetch predictions');
    } finally {
      setLoadingMap(prev => ({ ...prev, predict: false }));
    }
  };

  const fetchAIInsights = async () => {
    if (!stockData) {
      setError('Please fetch stock data first');
      return;
    }
    setLoadingMap(prev => ({ ...prev, ai: true }));
    setError('');
    setAiAnalysis(null);
    try {
      const res = await axios.get(`${API_BASE}/ai-analysis?ticker=${ticker}`);
      setAiAnalysis(res.data.ai_analysis);
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.error || 'Failed to fetch AI insights');
    } finally {
      setLoadingMap(prev => ({ ...prev, ai: false }));
    }
  };

  return (
    <div className="home-layout">
      <Navbar />
      
      <main className="main-content">
        {error && (
          <div className="error-banner">
            <p>{error}</p>
          </div>
        )}
        
        <Dashboard 
          ticker={ticker} 
          setTicker={setTicker}
          model={model}
          setModel={setModel}
          fetchStockData={fetchStockData}
          fetchPredictions={fetchPredictions}
          fetchAIInsights={fetchAIInsights}
          loadingMap={loadingMap}
        />

        {companyInfo && (
          <div className="company-header glass-card">
            <h2>{companyInfo.name} ({ticker.toUpperCase()})</h2>
            <div className="company-badges">
              <span className="badge">{companyInfo.sector}</span>
              <span className="badge price">${companyInfo.currentPrice.toFixed(2)} {companyInfo.currency}</span>
            </div>
          </div>
        )}

        <div className="content-grid">
          <div className="chart-section">
            <StockChart 
              data={stockData} 
              predictions={predictions} 
              model={model} 
              ticker={ticker}
            />
            {stockData && (
              <MethodExplanation model={model} />
            )}
          </div>
          
          <div className="side-panels">
            {predictions && (
              <PredictionPanel predictions={predictions} model={model} />
            )}
            {(aiAnalysis || loadingMap.ai) && (
              <AIInsights analysis={aiAnalysis} loading={loadingMap.ai} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
