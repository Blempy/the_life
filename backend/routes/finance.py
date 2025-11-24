"""Finance module endpoints."""
from typing import List

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database import schemas
from database.db import get_db
from database.models import FinanceSnapshot

router = APIRouter(prefix="/finance", tags=["finance"])


@router.get("/snapshots", response_model=List[schemas.FinanceSnapshotRead])
def list_snapshots(db: Session = Depends(get_db)):
    return db.query(FinanceSnapshot).order_by(FinanceSnapshot.recorded_on.desc()).all()


@router.post("/snapshots", response_model=schemas.FinanceSnapshotRead)
def add_snapshot(
    payload: schemas.FinanceSnapshotBase, db: Session = Depends(get_db)
):
    snapshot = FinanceSnapshot(**payload.model_dump())
    db.add(snapshot)
    db.commit()
    db.refresh(snapshot)
    return snapshot
