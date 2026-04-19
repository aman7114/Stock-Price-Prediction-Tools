import os
import requests
import json

def get_ai_recommendation(ticker: str, latest_price: float, predicted_prices: list, trend_direction: str):
    api_key = os.getenv("GROK_API_KEY")
    if not api_key or api_key == "your_groq_api_key_here":
        # Fallback if no real key provided
        return generate_mock_recommendation(ticker, latest_price, predicted_prices, trend_direction)

    url = "https://api.groq.com/openai/v1/chat/completions"
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {api_key}"
    }

    predicted_str = ", ".join([f"${p:.2f}" for p in predicted_prices])

    prompt = (
        f"Analyze the stock {ticker} using the following data:\n\n"
        f"Current Price: {latest_price:.2f}\n"
        f"Predicted Prices (next 7 days): {predicted_str}\n"
        f"Trend Direction: {trend_direction}\n\n"
        "Based on this:\n"
        "1. Give a clear verdict (Buy/Sell/Hold)\n"
        "2. Explain WHY using the given prediction data\n"
        "3. Mention if trend is bullish or bearish\n\n"
        "IMPORTANT:\n"
        "- Do NOT use generic phrases like 'simulated analysis'.\n"
        "- Base reasoning ONLY on provided numbers.\n"
        "- Keep explanation concise and realistic.\n"
        "Format your output exactly as a JSON object with keys 'verdict', 'explanation', and 'trend'."
    )

    payload = {
        "messages": [
            {"role": "system", "content": "You are a top-tier Wall Street financial quantitative AI analyst. Respond only in valid JSON format. Example: {\"verdict\": \"Buy\", \"explanation\": \"Prices are expected to increase steadily from 360 to 370 indicating upward momentum.\", \"trend\": \"Bullish\"}"},
            {"role": "user", "content": prompt}
        ],
        "model": "mixtral-8x7b-32768",
        "temperature": 0.3,
        "max_tokens": 300,
        "response_format": {"type": "json_object"}
    }

    try:
        response = requests.post(url, headers=headers, json=payload, timeout=10)
        response.raise_for_status()
        result = response.json()
        content = result['choices'][0]['message']['content']
        
        # sometimes LLMs wrap JSON in markdown blocks even with json mode
        if "```json" in content:
            content = content.split("```json")[1].split("```")[0].strip()
        elif "```" in content:
            content = content.split("```")[1].strip()
            
        parsed_data = json.loads(content)
        return parsed_data
    except Exception as e:
        print(f"Groq API Error: {str(e)}")
        # Fallback to mock on error
        return generate_mock_recommendation(ticker, latest_price, predicted_prices, trend_direction)

def generate_mock_recommendation(ticker: str, latest_price: float, predicted_prices: list, trend_direction: str):
    verdict = "Hold"
    trend = "neutral"
    end_price = predicted_prices[-1] if predicted_prices else latest_price
    
    if trend_direction == "increasing":
        verdict = "Buy"
        trend = "Bullish"
    elif trend_direction == "decreasing":
        verdict = "Sell"
        trend = "Bearish"
        
    explanation = (
        f"Prices are expected to {'increase' if trend_direction == 'increasing' else 'decrease'} "
        f"from ${latest_price:.2f} to ${end_price:.2f} over the next 7 days, indicating {trend.lower()} momentum."
    )
    
    return {
        "verdict": verdict,
        "explanation": explanation,
        "trend": trend,
        "is_mock": True
    }
