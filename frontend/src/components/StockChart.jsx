import React, { useMemo } from 'react';
import { 
  ResponsiveContainer, ComposedChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend 
} from 'recharts';
import './StockChart.css';

const StockChart = ({ data, predictions, model, ticker }) => {
  
  const chartData = useMemo(() => {
    if (!data) return [];
    
    // Create base data array (last 90 days for better visibility)
    const baseData = data.slice(-90).map(item => ({
      date: item.Date,
      Actual: item.Close,
      SMA20: item.SMA_20,
      EMA20: item.EMA_20
    }));

    // If predictions exist, append to chart data
    if (predictions && predictions.length > 0) {
      const predData = predictions.map(p => ({
        date: p.Date,
        Prediction: p[model]
      }));
      
      // Connect the last actual point to the first prediction point
      const lastActual = baseData[baseData.length - 1];
      predData[0].Prediction = lastActual.Actual; // visual connection bridge

      return [...baseData, ...predData];
    }
    
    return baseData;
  }, [data, predictions, model]);

  if (!data) {
    return (
      <div className="glass-card empty-chart">
        <p>No data loaded. Enter a ticker and click "Fetch Data".</p>
      </div>
    );
  }

  return (
    <div className="glass-card chart-container">
      <div className="chart-header">
        <h3>{ticker} Price Chart</h3>
      </div>
      
      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickMargin={10} minTickGap={30} />
            <YAxis stroke="#94a3b8" fontSize={12} domain={['auto', 'auto']} tickFormatter={(value) => `$${value}`} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(13, 14, 18, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
              itemStyle={{ fontSize: '13px', fontWeight: 500 }}
              labelStyle={{ color: '#94a3b8', marginBottom: '5px' }}
            />
            <Legend wrapperStyle={{ paddingTop: '20px', fontSize: '14px' }} />
            
            <Line type="monotone" dataKey="Actual" stroke="#ffffff" strokeWidth={2} dot={false} activeDot={{ r: 6 }} />
            <Line type="monotone" dataKey="SMA20" stroke="#f59e0b" strokeWidth={1.5} dot={false} strokeDasharray="4 4" />
            <Line type="monotone" dataKey="EMA20" stroke="#10b981" strokeWidth={1.5} dot={false} strokeDasharray="4 4" />
            
            {predictions && (
              <Line type="monotone" dataKey="Prediction" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#0d0e12' }} activeDot={{ r: 8 }} />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StockChart;
