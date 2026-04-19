from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv
from routes.api import api_bp
import os

def create_app():
    load_dotenv()
    app = Flask(__name__)
    # Allow all domains for CORS (for development)
    CORS(app)

    # Register API blueprint
    app.register_blueprint(api_bp, url_prefix='/api')

    @app.route('/')
    def index():
        return "AI Stock Price Prediction Tool Backend Running!"
    
    return app

if __name__ == '__main__':
    app = create_app()
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)))
