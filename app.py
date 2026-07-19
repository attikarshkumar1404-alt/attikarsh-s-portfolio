"""
Aarav Mehta - Portfolio Website (backend)
------------------------------------------
Flask server that:
  1. Serves the static frontend (HTML/CSS/JS/assets)
  2. Exposes /api/contact to receive contact-form submissions
     (currently stores them in a local JSON file — swap in a real
     database or email service later if needed)

Run:
    pip install flask
    python app.py
Then open: http://localhost:5000
"""

import json
from datetime import datetime
from pathlib import Path

from flask import Flask, request, jsonify, send_from_directory

BASE_DIR = Path(__file__).resolve().parent  # same folder as index.html (flat structure)
MESSAGES_FILE = BASE_DIR / "messages.json"

app = Flask(
    __name__,
    static_folder=str(BASE_DIR),
    static_url_path="",
)


def load_messages():
    if MESSAGES_FILE.exists():
        return json.loads(MESSAGES_FILE.read_text())
    return []


def save_message(entry):
    messages = load_messages()
    messages.append(entry)
    MESSAGES_FILE.write_text(json.dumps(messages, indent=2, ensure_ascii=False))


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------
@app.route("/")
def home():
    return send_from_directory(str(BASE_DIR), "index.html")


@app.route("/<path:filename>")
def static_files(filename):
    return send_from_directory(str(BASE_DIR), filename)


@app.route("/api/contact", methods=["POST"])
def contact():
    data = request.get_json(silent=True) or {}

    required_fields = ["name", "email", "service", "idea"]
    missing = [f for f in required_fields if not data.get(f)]
    if missing:
        return jsonify({"error": f"Missing fields: {', '.join(missing)}"}), 400

    entry = {
        "name": data["name"],
        "email": data["email"],
        "service": data["service"],
        "idea": data["idea"],
        "received_at": datetime.utcnow().isoformat() + "Z",
    }
    save_message(entry)

    return jsonify({"message": "Thanks! Aapka message mil gaya, jaldi reply karunga."})


@app.route("/api/messages", methods=["GET"])
def list_messages():
    """Simple endpoint to view stored messages (for the site owner)."""
    return jsonify(load_messages())


if __name__ == "__main__":
    app.run(debug=True, port=5000)
