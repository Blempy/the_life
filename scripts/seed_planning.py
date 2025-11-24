#!/usr/bin/env python3
"""Seed the local SQLite database with sample planning events."""

from __future__ import annotations

from datetime import datetime
from pathlib import Path
import sys

ROOT_DIR = Path(__file__).resolve().parents[1]
BACKEND_DIR = ROOT_DIR / "backend"

if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from database.db import SessionLocal, init_db  # type: ignore  # noqa: E402
from database.models import PlanningEvent  # type: ignore  # noqa: E402


EVENTS = [
    {
        "title": "Deep Work Produit",
        "category": "Pro",
        "start": datetime(2025, 11, 10, 8, 30),
        "end": datetime(2025, 11, 10, 11, 0),
        "notes": "Sprint backlog",
    },
    {
        "title": "Coaching client",
        "category": "Pro",
        "start": datetime(2025, 11, 10, 14, 0),
        "end": datetime(2025, 11, 10, 15, 0),
        "notes": "Préparer synthèse",
    },
    {
        "title": "Muscu Force",
        "category": "Sport",
        "start": datetime(2025, 11, 11, 7, 0),
        "end": datetime(2025, 11, 11, 8, 15),
        "notes": "Cycle 5x5",
    },
    {
        "title": "Déjeuner équipe",
        "category": "Perso",
        "start": datetime(2025, 11, 11, 12, 30),
        "end": datetime(2025, 11, 11, 13, 30),
    },
    {
        "title": "Cardio Piscine",
        "category": "Sport",
        "start": datetime(2025, 11, 12, 19, 0),
        "end": datetime(2025, 11, 12, 20, 0),
    },
    {
        "title": "Design Sprint",
        "category": "Pro",
        "start": datetime(2025, 11, 13, 9, 0),
        "end": datetime(2025, 11, 13, 12, 0),
        "notes": "Prototype nouvelle vue",
    },
    {
        "title": "Session IA perso",
        "category": "Pro",
        "start": datetime(2025, 11, 13, 16, 0),
        "end": datetime(2025, 11, 13, 18, 0),
        "notes": "Apprentissage AutoGPT",
    },
    {
        "title": "Repos actif",
        "category": "Repos",
        "start": datetime(2025, 11, 14, 10, 0),
        "end": datetime(2025, 11, 14, 12, 0),
        "notes": "Balade forêt",
    },
    {
        "title": "Nutrition Batch",
        "category": "Nutrition",
        "start": datetime(2025, 11, 14, 17, 0),
        "end": datetime(2025, 11, 14, 19, 0),
        "notes": "Préparer repas semaine",
    },
    {
        "title": "Yoga Recovery",
        "category": "Sport",
        "start": datetime(2025, 11, 15, 8, 30),
        "end": datetime(2025, 11, 15, 9, 30),
    },
    {
        "title": "Family Time",
        "category": "Perso",
        "start": datetime(2025, 11, 15, 14, 0),
        "end": datetime(2025, 11, 15, 17, 0),
    },
    {
        "title": "Planification Finances",
        "category": "Pro",
        "start": datetime(2025, 11, 16, 9, 30),
        "end": datetime(2025, 11, 16, 11, 0),
    },
    {
        "title": "Stretching",
        "category": "Sport",
        "start": datetime(2025, 11, 16, 20, 30),
        "end": datetime(2025, 11, 16, 21, 0),
    },
]


def seed() -> int:
    init_db()
    session = SessionLocal()
    try:
        session.query(PlanningEvent).delete()
        session.bulk_save_objects([PlanningEvent(**event) for event in EVENTS])
        session.commit()
    finally:
        session.close()
    return len(EVENTS)


if __name__ == "__main__":
    inserted = seed()
    print(f"Seeded {inserted} planning events.")
