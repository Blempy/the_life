"""Sport & health module endpoints."""
from fastapi import APIRouter

router = APIRouter(prefix="/sport", tags=["sport"])


@router.get("/metrics/sample")
def sample_metrics():
    return {
        "weight": 74.5,
        "imc": 22.8,
        "cardio_sessions": 3,
        "strength_sessions": 2,
    }
