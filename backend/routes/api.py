from flask import Blueprint, request, jsonify
from services.stock_service import get_stock_data, get_company_info
from services.prediction_service import predict_future_prices
from services.ai_service import get_ai_recommendation

api_bp = Blueprint('api_bp', __name__)

@api_bp.route('/stock-data', methods=['GET'])
def fetch_stock_data():
    ticker = request.args.get('ticker')
    if not ticker:
        return jsonify({'status': 'error', 'message': 'Ticker symbol is required'}), 400
    
    try:
        data = get_stock_data(ticker)
        company_info = get_company_info(ticker)
        return jsonify({
            'ticker': ticker,
            'company_info': company_info,
            'historical_data': data
        })
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)}), 500

@api_bp.route('/predict', methods=['GET'])
def predict_stock():
    ticker = request.args.get('ticker')
    if not ticker:
        return jsonify({'status': 'error', 'message': 'Ticker symbol is required'}), 400
    
    try:
        historical_data = get_stock_data(ticker)
        predictions = predict_future_prices(historical_data)
        return jsonify({
            'ticker': ticker,
            'predictions': predictions
        })
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)}), 500

@api_bp.route('/ai-analysis', methods=['GET'])
def ai_analysis():
    ticker = request.args.get('ticker')
    if not ticker:
        return jsonify({'status': 'error', 'message': 'Ticker symbol is required'}), 400
    
    try:
        data = get_stock_data(ticker, period="3mo") # fetch recent data
        latest_price = data[-1]['Close'] if data else 0
        
        predictions = predict_future_prices(data)
        predicted_vals = [p['Linear_Regression'] for p in predictions]
        trend_direction = "increasing" if predicted_vals[-1] > latest_price else "decreasing"
        
        ai_response = get_ai_recommendation(ticker, latest_price, predicted_vals, trend_direction)
        return jsonify({
            'ticker': ticker,
            'ai_analysis': ai_response
        })
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)}), 500
