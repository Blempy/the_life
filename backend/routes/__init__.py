"""Router registration utilities."""
from fastapi import FastAPI

from . import finance, nutrition, planning, sport
from .pro import pro_base, pro_gr, pro_indep

ROUTERS = [
    planning.router,
    finance.router,
    sport.router,
    nutrition.router,
    pro_base.router,
    pro_indep.router,
    pro_gr.router,
]


def register_routes(app: FastAPI) -> None:
    for router in ROUTERS:
        app.include_router(router)
