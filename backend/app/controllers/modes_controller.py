from app.core import energia as core_energia
from app.core import turbo as core_turbo
from app.dto.turbo import ActionResponse


def _aplicar_modo(rendimiento: bool) -> ActionResponse:
    turbo_ok, turbo_msg = core_turbo.establecer_turbo(rendimiento)
    if not turbo_ok:
        return ActionResponse(ok=False, message=turbo_msg)
    if not core_energia.servicio_tuned_activo():
        return ActionResponse(
            ok=True,
            message=f"{turbo_msg} Aviso: tuned no está disponible; solo se cambió Turbo Boost.",
        )

    perfiles = core_energia.listar_perfiles()
    candidatos = (
        ["throughput-performance", "accelerator-performance"]
        if rendimiento else ["balanced"]
    )
    errores = []
    for perfil in candidatos:
        if perfil not in perfiles:
            errores.append(f"{perfil} no está disponible")
            continue
        perfil_ok, perfil_msg = core_energia.establecer_perfil(perfil)
        if perfil_ok:
            return ActionResponse(ok=True, message=f"{turbo_msg} {perfil_msg}")
        return ActionResponse(
            ok=True,
            message=f"{turbo_msg} Aviso: no se cambió el perfil tuned ({perfil_msg}).",
        )
    detalle = "; ".join(errores) or "no se encontraron perfiles compatibles"
    return ActionResponse(
        ok=True,
        message=f"{turbo_msg} Aviso: no se cambió el perfil tuned ({detalle}).",
    )


def apply_cold_mode() -> ActionResponse:
    return _aplicar_modo(False)


def apply_performance_mode() -> ActionResponse:
    return _aplicar_modo(True)
