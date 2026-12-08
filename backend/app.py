from pathlib import Path

from dotenv import load_dotenv
from flask import Flask, jsonify, request

from database import init_db, save_report

load_dotenv(Path(__file__).with_name(".env"))

app = Flask(__name__)
init_db()


@app.get("/api/health")
def health():
    return jsonify(status="online", project="ReliefRoute")


@app.post("/api/incidents")
def create_incident():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify(error="Send a JSON object with a description."), 400

    description = data.get("description")
    if not isinstance(description, str) or not description.strip():
        return jsonify(error="Enter a description for the report."), 400

    report_id = save_report(description)
    return jsonify(id=report_id, status="reported"), 201


if __name__ == "__main__":
    app.run(port=5000)