"""Planning module endpoints."""
from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from database import schemas
from database.db import get_db
from database.models import PlanningEvent

router = APIRouter(prefix="/planning", tags=["planning"])


def _get_event_or_404(event_id: int, db: Session) -> PlanningEvent:
    event = db.get(PlanningEvent, event_id)
    if not event:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Événement introuvable.",
        )
    return event


@router.get("/events", response_model=List[schemas.PlanningEventRead])
def list_events(db: Session = Depends(get_db)):
    return db.query(PlanningEvent).order_by(PlanningEvent.start).all()


@router.post("/events", response_model=schemas.PlanningEventRead)
def create_event(
    payload: schemas.PlanningEventCreate, db: Session = Depends(get_db)
):
    overlap = (
        db.query(PlanningEvent)
        .filter(
            PlanningEvent.start < payload.end,
            PlanningEvent.end > payload.start,
        )
        .first()
    )
    if overlap:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Un événement existe déjà sur ce créneau.",
        )
    event = PlanningEvent(**payload.model_dump())
    db.add(event)
    db.commit()
    db.refresh(event)
    return event


@router.patch("/events/{event_id}", response_model=schemas.PlanningEventRead)
def update_event(
    event_id: int,
    payload: schemas.PlanningEventUpdate,
    db: Session = Depends(get_db),
):
    event = _get_event_or_404(event_id, db)
    update_data = payload.model_dump(exclude_unset=True)
    if not update_data:
        return event

    new_start = update_data.get("start", event.start)
    new_end = update_data.get("end", event.end)
    overlap = (
        db.query(PlanningEvent)
        .filter(
            PlanningEvent.id != event_id,
            PlanningEvent.start < new_end,
            PlanningEvent.end > new_start,
        )
        .first()
    )
    if overlap:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Ce créneau chevauche un autre événement.",
        )

    for field, value in update_data.items():
        setattr(event, field, value)

    db.commit()
    db.refresh(event)
    return event


@router.delete("/events/{event_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_event(event_id: int, db: Session = Depends(get_db)):
    event = _get_event_or_404(event_id, db)
    db.delete(event)
    db.commit()
