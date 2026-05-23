"""
Flask application entry point.
Configures CORS and registers the simulation blueprint.
"""

from flask import Flask
from flask_cors import CORS
from routes.simulate import simulate_bp


def create_app():
    """Create and configure the Flask application."""
    app = Flask(__name__)
    CORS(app)

    # Register blueprints
    app.register_blueprint(simulate_bp, url_prefix="/api")

    @app.route("/")
    def health():
        return {"status": "ok", "message": "CPU Scheduling Simulator API"}

    return app


if __name__ == "__main__":
    app = create_app()
    app.run(debug=True, host="0.0.0.0", port=5000)
