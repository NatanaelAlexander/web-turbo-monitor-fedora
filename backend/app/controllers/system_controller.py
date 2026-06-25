from app.core import app_info, dependencias as core_dependencias, sistema as core_sistema
from app.dto.system import (
    DependenciesResponse,
    DependencyItem,
    FastfetchResponse,
    SystemIdentity,
)


def get_system_identity() -> SystemIdentity:
    datos = core_sistema.identidad_sistema()
    return SystemIdentity(
        nombre_app=app_info.NOMBRE_APP,
        version_app=app_info.VERSION_APP,
        creador_app=app_info.CREADOR_APP,
        **datos,
    )


def get_fastfetch() -> FastfetchResponse:
    ok, salida = core_sistema.ejecutar_fastfetch()
    return FastfetchResponse(ok=ok, salida=salida)


def get_dependencies() -> DependenciesResponse:
    estados = core_dependencias.verificar_dependencias()
    items = [
        DependencyItem(
            nombre=nombre,
            tipo=core_dependencias.TIPOS_DEPENDENCIA[nombre],
            instalado=estados[nombre],
        )
        for nombre in core_dependencias.DEPENDENCIAS
    ]
    return DependenciesResponse(items=items)
