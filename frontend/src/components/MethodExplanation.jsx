import React from 'react';
import { LineChart, BarChart, Activity } from 'lucide-react';
import './MethodExplanation.css';

const MethodExplanation = ({ model }) => {
  const getExplanation = () => {
    switch (model) {
      case 'Linear_Regression':
        return {
          title: 'Linear Regression',
          text: 'Linear Regression fits a straight line to historical stock prices to predict future values by minimizing error. Prediction is based on minimizing error between actual and predicted values.',
          icon: <LineChart size={24} className="method-icon-neon" />
        };
      case 'Polynomial_Regression':
        return {
          title: 'Polynomial Regression',
          text: 'Polynomial Regression captures non-linear trends by fitting a curve to historical data. Prediction is based on minimizing error between actual and predicted values.',
          icon: <BarChart size={24} className="method-icon-neon" />
        };
      default:
        return {
          title: 'Moving Average',
          text: 'Moving averages smooth out short-term fluctuations to identify trend direction. Prediction is based on minimizing error between actual and predicted values.',
          icon: <Activity size={24} className="method-icon-neon" />
        };
    }
  };

  const { title, text, icon } = getExplanation();

  return (
    <div className="glass-card method-explanation-panel">
      <div className="method-header">
        {icon}
        <h4>{title} Explained</h4>
      </div>
      <p className="method-text">{text}</p>
    </div>
  );
};

export default MethodExplanation;
