import yfinance as yf
import pandas as pd
import numpy as np

def get_company_info(ticker: str):
    stock = yf.Ticker(ticker)
    info = stock.info
    return {
        "name": info.get("longName", ticker),
        "sector": info.get("sector", "Unknown Sector"),
        "logo_url": info.get("logo_url", ""),
        "currency": info.get("currency", "USD"),
        "currentPrice": info.get("currentPrice", 0)
    }

def get_stock_data(ticker: str, period: str = "1y"):
    stock = yf.Ticker(ticker)
    df = stock.history(period=period)
    
    if df.empty:
        raise ValueError(f"No data found for ticker {ticker}")
    
    # Calculate SMA (Simple Moving Average) - 20 days and 50 days
    df['SMA_20'] = df['Close'].rolling(window=20).mean()
    df['SMA_50'] = df['Close'].rolling(window=50).mean()
    
    # Calculate EMA (Exponential Moving Average) - 20 days
    df['EMA_20'] = df['Close'].ewm(span=20, adjust=False).mean()
    
    # Fill NaN values with None or drop them
    df = df.replace({np.nan: None})
    
    # Format data for JSON response
    historical_data = []
    for index, row in df.iterrows():
        historical_data.append({
            "Date": index.strftime('%Y-%m-%d'),
            "Close": row['Close'],
            "High": row['High'],
            "Low": row['Low'],
            "Open": row['Open'],
            "Volume": row['Volume'],
            "SMA_20": row['SMA_20'],
            "SMA_50": row['SMA_50'],
            "EMA_20": row['EMA_20']
        })
        
    return historical_data
