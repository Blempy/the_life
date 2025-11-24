"""Pydantic schemas mirrored from SQLAlchemy models."""
from datetime import datetime

from pydantic import BaseModel, model_validator


class PlanningEventBase(BaseModel):
    title: str
    category: str
    start: datetime
    end: datetime
    notes: str | None = None

    @model_validator(mode="after")
    def validate_dates(self):
        if self.start >= self.end:
            raise ValueError("La date de fin doit être postérieure à la date de début.")
        return self


class PlanningEventCreate(PlanningEventBase):
    pass


class PlanningEventUpdate(BaseModel):
    title: str | None = None
    category: str | None = None
    start: datetime | None = None
    end: datetime | None = None
    notes: str | None = None

    @model_validator(mode="after")
    def validate_dates(self):
        if self.start and self.end and self.start >= self.end:
            raise ValueError("La date de fin doit être postérieure à la date de début.")
        return self


class PlanningEventRead(PlanningEventBase):
    id: int

    class Config:
        from_attributes = True


class FinanceSnapshotBase(BaseModel):
    label: str
    total_assets: float
    total_liabilities: float
    cashflow_monthly: float
    recorded_on: datetime


class FinanceSnapshotRead(FinanceSnapshotBase):
    id: int

    class Config:
        from_attributes = True
