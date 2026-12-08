from flask import Flask, jsonify
from dotenv import load_dotenv
from database import init_db
from pathlib import Path

load_dotenv(Path(__file__).with_name(".env"))
app = Flask(__name__)
init_db()

@app.get("/api/health")
def health():
    return jsonify(status="online", project="ReliefRoute")

if __name__ == "__main__":
    app.run(port=5000)
