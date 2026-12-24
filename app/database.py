"""SQLite persistence layer for Angel Solutions project inquiries."""

from __future__ import annotations

import secrets
import sqlite3
from contextlib import contextmanager
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Iterator


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")


def generate_record_id(prefix: str = "AS") -> str:
    date_part = datetime.now(timezone.utc).strftime("%Y%m%d")
    random_part = secrets.token_hex(3).upper()
    return f"{prefix}-{date_part}-{random_part}"


class Database:
    """Thin parameterized SQLite repository for project_inquiries."""

    def __init__(self, db_path: Path) -> None:
        self.db_path = db_path

    @contextmanager
    def _connect(self) -> Iterator[sqlite3.Connection]:
        self.db_path.parent.mkdir(parents=True, exist_ok=True)
        conn = sqlite3.connect(str(self.db_path), timeout=5.0)
        conn.row_factory = sqlite3.Row
        try:
            conn.execute("PRAGMA journal_mode=WAL;")
            conn.execute("PRAGMA foreign_keys=ON;")
            conn.execute("PRAGMA busy_timeout=5000;")
            yield conn
            conn.commit()
        except Exception:
            conn.rollback()
            raise
        finally:
            conn.close()

    def init_db(self) -> None:
        with self._connect() as conn:
            conn.execute(
                """
                CREATE TABLE IF NOT EXISTS project_inquiries (
                    id TEXT PRIMARY KEY,
                    name TEXT NOT NULL,
                    email TEXT NOT NULL,
                    project_type TEXT NOT NULL,
                    message TEXT NOT NULL,
                    lang TEXT NOT NULL DEFAULT 'en',
                    consent INTEGER NOT NULL DEFAULT 1,
                    client_ip TEXT,
                    status TEXT NOT NULL DEFAULT 'new',
                    created_at TEXT NOT NULL
                )
                """
            )
            conn.execute(
                """
                CREATE INDEX IF NOT EXISTS idx_project_inquiries_created_at
                ON project_inquiries (created_at DESC)
                """
            )

    def check_health(self) -> bool:
        try:
            with self._connect() as conn:
                row = conn.execute("SELECT 1 AS ok").fetchone()
                return bool(row and row["ok"] == 1)
        except sqlite3.Error:
            return False

    def create_inquiry(
        self,
        *,
        name: str,
        email: str,
        project_type: str,
        message: str,
        lang: str,
        consent: bool,
        client_ip: str | None,
    ) -> dict[str, Any]:
        record_id = generate_record_id("AS")
        created_at = utc_now_iso()
        with self._connect() as conn:
            conn.execute(
                """
                INSERT INTO project_inquiries (
                    id, name, email, project_type, message,
                    lang, consent, client_ip, status, created_at
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    record_id,
                    name,
                    email,
                    project_type,
                    message,
                    lang,
                    1 if consent else 0,
                    client_ip,
                    "new",
                    created_at,
                ),
            )
        return {
            "id": record_id,
            "name": name,
            "email": email,
            "project_type": project_type,
            "message": message,
            "lang": lang,
            "consent": consent,
            "status": "new",
            "created_at": created_at,
        }

    def list_inquiries(self, limit: int = 50) -> list[dict[str, Any]]:
        safe_limit = max(1, min(int(limit), 200))
        with self._connect() as conn:
            rows = conn.execute(
                """
                SELECT id, name, email, project_type, message, lang, consent, status, created_at
                FROM project_inquiries
                ORDER BY created_at DESC, rowid DESC
                LIMIT ?
                """,
                (safe_limit,),
            ).fetchall()
        return [
            {
                "id": row["id"],
                "name": row["name"],
                "email": row["email"],
                "project_type": row["project_type"],
                "message": row["message"],
                "lang": row["lang"],
                "consent": bool(row["consent"]),
                "status": row["status"],
                "created_at": row["created_at"],
            }
            for row in rows
        ]
