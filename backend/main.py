"""FastAPI entry point for The Life backend."""
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from core.config import get_settings
from database.db import init_db
from routes import register_routes

settings = get_settings()


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Run startup/shutdown hooks."""
    init_db()
    yield


app = FastAPI(
    title="The Life API",
    description="API modulaire pour le cockpit personnel The Life",
    version="0.1.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

register_routes(app)


@app.get("/health", tags=["core"])
def healthcheck():
    """Simple health endpoint for monitoring."""
    return {"status": "ok", "environment": settings.environment}
