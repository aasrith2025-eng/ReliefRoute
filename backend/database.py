from pathlib import Path
import sqlite3

DB = Path(__file__).with_name("reliefroute.db")

def init_db():
    with sqlite3.connect(DB) as conn:
        conn.execute("""CREATE TABLE IF NOT EXISTS incidents (
          id INTEGER PRIMARY KEY, description TEXT NOT NULL,
          category TEXT, status TEXT NOT NULL DEFAULT 'reported',
          created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )""")
