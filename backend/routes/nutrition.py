"""Nutrition module endpoints."""
from fastapi import APIRouter

router = APIRouter(prefix="/nutrition", tags=["nutrition"])


@router.get("/summary")
def nutrition_summary():
    return {
        "calories": 2300,
        "protein_g": 150,
        "carbs_g": 210,
        "fats_g": 70,
        "hydration_ml": 2200,
    }
