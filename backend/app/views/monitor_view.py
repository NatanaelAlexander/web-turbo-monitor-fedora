from fastapi import APIRouter

from app.controllers import (
    energy_controller,
    metrics_controller,
    modes_controller,
    system_controller,
    turbo_controller,
)
from app.dto.energy import EnergyStatusResponse, ProfileSetRequest
from app.dto.metrics import MetricsSnapshot
from app.dto.system import DependenciesResponse, FastfetchResponse, SystemIdentity
from app.dto.turbo import ActionResponse, TurboSetRequest, TurboStateResponse

router = APIRouter(tags=["turbo"])


@router.get("/turbo", response_model=TurboStateResponse)
def turbo_state() -> TurboStateResponse:
    return turbo_controller.get_turbo_state()


@router.post("/turbo", response_model=ActionResponse)
def turbo_set(payload: TurboSetRequest) -> ActionResponse:
    return turbo_controller.set_turbo(payload)

metrics_router = APIRouter(tags=["metrics"])


@metrics_router.get("/metrics", response_model=MetricsSnapshot)
def metrics() -> MetricsSnapshot:
    return metrics_controller.get_metrics_snapshot()

system_router = APIRouter(tags=["system"])


@system_router.get("/system", response_model=SystemIdentity)
def system_info() -> SystemIdentity:
    return system_controller.get_system_identity()


@system_router.get("/dependencies", response_model=DependenciesResponse)
def dependencies() -> DependenciesResponse:
    return system_controller.get_dependencies()


@system_router.get("/fastfetch", response_model=FastfetchResponse)
def fastfetch() -> FastfetchResponse:
    return system_controller.get_fastfetch()

energy_router = APIRouter(tags=["energy"])


@energy_router.get("/energy", response_model=EnergyStatusResponse)
def energy_status() -> EnergyStatusResponse:
    return energy_controller.get_energy_status()


@energy_router.post("/energy/profile", response_model=ActionResponse)
def energy_profile(payload: ProfileSetRequest) -> ActionResponse:
    return energy_controller.set_profile(payload)

modes_router = APIRouter(tags=["modes"])


@modes_router.post("/modes/cold", response_model=ActionResponse)
def cold_mode() -> ActionResponse:
    return modes_controller.apply_cold_mode()


@modes_router.post("/modes/performance", response_model=ActionResponse)
def performance_mode() -> ActionResponse:
    return modes_controller.apply_performance_mode()
