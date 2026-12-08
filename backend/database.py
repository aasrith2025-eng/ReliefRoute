import sqlite3
from pathlib import Path

DB = Path(__file__).with_name("reliefroute.db")


def init_db():
    with sqlite3.connect(DB) as conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS incidents (
                id INTEGER PRIMARY KEY,
                description TEXT NOT NULL,
                category TEXT,
                status TEXT NOT NULL DEFAULT 'reported',
                created_at TEXT DEFAULT CURRENT_TIMESTAMP
            )
        """)


def save_report(description: str) -> int:
    description = description.strip()
    if not description:
        raise ValueError("Enter a description for the report.")

    with sqlite3.connect(DB) as conn:
        cursor = conn.execute(
            "INSERT INTO incidents (description) VALUES (?)",
            (description,),
        )
        report_id = cursor.lastrowid

    return report_id