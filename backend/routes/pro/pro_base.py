"""Shared professional module endpoints."""
from fastapi import APIRouter

router = APIRouter(prefix="/pro", tags=["pro"])


@router.get("/projects/summary")
def project_summary():
    return {
        "active_projects": 4,
        "deliverables_this_week": 6,
        "next_deadline": "2024-12-09",
    }
