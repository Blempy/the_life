"""Professional - Independent specific endpoints."""
from fastapi import APIRouter

router = APIRouter(prefix="/pro/indep", tags=["pro-indep"])


@router.get("/pipeline")
def pipeline():
    return {
        "leads": 8,
        "proposals_sent": 3,
        "contracts_signed": 1,
        "recurring_revenue": 2800,
    }
