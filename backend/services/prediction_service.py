import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.preprocessing import PolynomialFeatures
from datetime import datetime, timedelta

def predict_future_prices(historical_data: list, days_to_predict: int = 7):
    if len(historical_data) < 30:
        raise ValueError("Not enough historical data to generate predictions (need at least 30 days).")
        
    # Extract closing prices
    close_prices = [day['Close'] for day in historical_data[-100:]] # Use last 100 days for training
    last_date_str = historical_data[-1]['Date']
    last_date = datetime.strptime(last_date_str, '%Y-%m-%d')
    
    # Prepare features and target
    X = np.arange(len(close_prices)).reshape(-1, 1)
    y = np.array(close_prices)
    
    # Linear Regression Model
    lr_model = LinearRegression()
    lr_model.fit(X, y)
    
    # Polynomial Regression Model (Degree 2)
    poly = PolynomialFeatures(degree=2)
    X_poly = poly.fit_transform(X)
    poly_model = LinearRegression()
    poly_model.fit(X_poly, y)
    
    # Generate predictions
    future_X = np.arange(len(close_prices), len(close_prices) + days_to_predict).reshape(-1, 1)
    future_X_poly = poly.transform(future_X)
    
    lr_predictions = lr_model.predict(future_X)
    poly_predictions = poly_model.predict(future_X_poly)
    
    predictions_list = []
    for i in range(days_to_predict):
        pred_date = (last_date + timedelta(days=i+1)).strftime('%Y-%m-%d')
        # Ensure we don't predict negative prices due to aggressive polynomial dips
        poly_val = max(0, float(poly_predictions[i]))
        lr_val = max(0, float(lr_predictions[i]))
        
        predictions_list.append({
            "Date": pred_date,
            "Linear_Regression": round(lr_val, 2),
            "Polynomial_Regression": round(poly_val, 2)
        })
        
    return predictions_list
