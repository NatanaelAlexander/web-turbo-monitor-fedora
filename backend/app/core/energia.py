"""Gestión de perfiles de energía mediante tuned en Fedora."""

import re
import shutil
import subprocess


def servicio_tuned_activo() -> bool:
    if not shutil.which("tuned-adm"):
        return False
    systemctl = shutil.which("systemctl")
    if not systemctl:
        return False
    try:
        proceso = subprocess.run(
            [systemctl, "is-active", "tuned"],
            capture_output=True, text=True, timeout=5, check=False,
        )
        return proceso.returncode == 0
    except (OSError, subprocess.TimeoutExpired):
        return False


def gestor_energia() -> str:
    return "tuned" if servicio_tuned_activo() else "No disponible"


def perfil_actual() -> str:
    comando = shutil.which("tuned-adm")
    if not comando or not servicio_tuned_activo():
        return "No disponible"
    try:
        proceso = subprocess.run(
            [comando, "active"], capture_output=True, text=True,
            timeout=6, check=False,
        )
        if proceso.returncode != 0:
            return "No disponible"
        coincidencia = re.search(
            r"Current active profile:\s*(\S+)", proceso.stdout, re.IGNORECASE
        )
        return coincidencia.group(1) if coincidencia else "No disponible"
    except (OSError, subprocess.TimeoutExpired):
        return "No disponible"


def listar_perfiles() -> list[str]:
    comando = shutil.which("tuned-adm")
    if not comando:
        return []
    try:
        proceso = subprocess.run(
            [comando, "list"], capture_output=True, text=True,
            timeout=10, check=False,
        )
        if proceso.returncode != 0:
            return []
        perfiles = []
        for linea in proceso.stdout.splitlines():
            coincidencia = re.match(r"^\s*-\s+([A-Za-z0-9_.-]+)", linea)
            if coincidencia:
                perfiles.append(coincidencia.group(1))
        return perfiles
    except (OSError, subprocess.TimeoutExpired):
        return []


def establecer_perfil(perfil: str) -> tuple[bool, str]:
    comando = shutil.which("tuned-adm")
    pkexec = shutil.which("pkexec")
    if not comando or not servicio_tuned_activo():
        return False, "tuned no está disponible o su servicio no está activo."
    if not pkexec:
        return False, "Acción cancelada o sin permisos."
    if perfil not in listar_perfiles():
        return False, f"El perfil tuned '{perfil}' no está disponible."
    try:
        proceso = subprocess.run(
            [pkexec, comando, "profile", perfil],
            capture_output=True, text=True, timeout=120, check=False,
        )
        if proceso.returncode != 0:
            return False, "Acción cancelada, sin permisos o perfil rechazado."
        return True, f"Perfil activo: {perfil}."
    except subprocess.TimeoutExpired:
        return False, "El cambio de perfil agotó el tiempo de espera."
    except OSError:
        return False, "No se pudo ejecutar tuned-adm mediante pkexec."
