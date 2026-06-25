from fastapi import APIRouter

from app.views.monitor_view import (
    energy_router,
    metrics_router,
    modes_router,
    router as turbo_router,
    system_router,
)

api_router = APIRouter()
api_router.include_router(turbo_router)
api_router.include_router(metrics_router)
api_router.include_router(system_router)
api_router.include_router(energy_router)
api_router.include_router(modes_router)
