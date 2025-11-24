"""SQLAlchemy models for The Life domain."""
from datetime import datetime

from sqlalchemy import Date, DateTime, Enum, Float, ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database.db import Base


class TimestampMixin:
    created_at: Mapped[datetime] = mapped_column(
        DateTime, default=datetime.utcnow
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, default=datetime.utcnow, onupdate=datetime.utcnow
    )


class PlanningEvent(Base, TimestampMixin):
    __tablename__ = "planning_events"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    title: Mapped[str] = mapped_column(String(120))
    category: Mapped[str] = mapped_column(String(50))
    start: Mapped[datetime] = mapped_column(DateTime)
    end: Mapped[datetime] = mapped_column(DateTime)
    notes: Mapped[str | None] = mapped_column(String(255))


class HealthMetric(Base, TimestampMixin):
    __tablename__ = "health_metrics"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    metric_type: Mapped[str] = mapped_column(
        Enum("weight", "imc", "cardio", "strength", name="metric_type")
    )
    value: Mapped[float] = mapped_column(Float)
    unit: Mapped[str] = mapped_column(String(15))
    recorded_on: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)


class NutritionLog(Base, TimestampMixin):
    __tablename__ = "nutrition_logs"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    meal_type: Mapped[str] = mapped_column(
        Enum("breakfast", "lunch", "dinner", "snack", name="meal_type")
    )
    calories: Mapped[float] = mapped_column(Float)
    protein: Mapped[float] = mapped_column(Float, default=0)
    carbs: Mapped[float] = mapped_column(Float, default=0)
    fats: Mapped[float] = mapped_column(Float, default=0)
    hydration_ml: Mapped[float] = mapped_column(Float, default=0)
    logged_on: Mapped[datetime] = mapped_column(Date, default=datetime.utcnow)


class FinanceSnapshot(Base, TimestampMixin):
    __tablename__ = "finance_snapshots"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    label: Mapped[str] = mapped_column(String(80))
    total_assets: Mapped[float] = mapped_column(Float)
    total_liabilities: Mapped[float] = mapped_column(Float)
    cashflow_monthly: Mapped[float] = mapped_column(Float)
    recorded_on: Mapped[datetime] = mapped_column(Date, default=datetime.utcnow)


class ProProject(Base, TimestampMixin):
    __tablename__ = "pro_projects"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    name: Mapped[str] = mapped_column(String(120))
    client: Mapped[str | None] = mapped_column(String(120))
    status: Mapped[str] = mapped_column(String(30), default="draft")
    category: Mapped[str] = mapped_column(String(30), default="general")


class ProIndependentDocument(Base, TimestampMixin):
    __tablename__ = "pro_indep_docs"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    project_id: Mapped[int] = mapped_column(ForeignKey("pro_projects.id"))
    doc_type: Mapped[str] = mapped_column(String(40))
    amount: Mapped[float] = mapped_column(Float)
    due_date: Mapped[datetime] = mapped_column(Date)

    project: Mapped[ProProject] = relationship(backref="documents")
