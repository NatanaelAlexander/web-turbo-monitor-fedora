"""Comprobación centralizada de herramientas externas opcionales."""

import shutil

DEPENDENCIAS = ("sensors", "nvidia-smi", "tuned-adm", "pkexec", "fastfetch")

TIPOS_DEPENDENCIA = {
    "sensors": "opcional",
    "nvidia-smi": "opcional",
    "tuned-adm": "recomendado",
    "pkexec": "necesario para realizar cambios",
    "fastfetch": "opcional",
}


def verificar_dependencia(nombre: str) -> bool:
    return shutil.which(nombre) is not None


def verificar_dependencias() -> dict[str, bool]:
    return {nombre: verificar_dependencia(nombre) for nombre in DEPENDENCIAS}
