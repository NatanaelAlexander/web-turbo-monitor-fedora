import shutil

from app.core import dependencias as core_dependencias
from app.core import turbo as core_turbo
from app.dto.turbo import ActionResponse, TurboSetRequest, TurboStateResponse


def get_turbo_state() -> TurboStateResponse:
    activo, mensaje = core_turbo.leer_turbo()
    puede_cambiar = (
        activo is not None
        and shutil.which("pkexec") is not None
        and shutil.which("tee") is not None
    )
    return TurboStateResponse(activo=activo, mensaje=mensaje, puede_cambiar=puede_cambiar)


def set_turbo(payload: TurboSetRequest) -> ActionResponse:
    ok, mensaje = core_turbo.establecer_turbo(payload.activo)
    return ActionResponse(ok=ok, message=mensaje)
