from app.core import energia as core_energia
from app.dto.energy import EnergyStatusResponse, ProfileSetRequest
from app.dto.turbo import ActionResponse


def get_energy_status() -> EnergyStatusResponse:
    return EnergyStatusResponse(
        gestor=core_energia.gestor_energia(),
        perfil_activo=core_energia.perfil_actual(),
        perfiles_disponibles=core_energia.listar_perfiles(),
        tuned_activo=core_energia.servicio_tuned_activo(),
    )


def set_profile(payload: ProfileSetRequest) -> ActionResponse:
    ok, mensaje = core_energia.establecer_perfil(payload.perfil)
    return ActionResponse(ok=ok, message=mensaje)
