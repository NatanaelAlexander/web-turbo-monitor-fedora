"""Lectura y control seguro de Turbo Boost en AMD e Intel."""

from pathlib import Path
import shutil
import subprocess

BOOST_PATH = Path("/sys/devices/system/cpu/cpufreq/boost")
INTEL_NO_TURBO_PATH = Path("/sys/devices/system/cpu/intel_pstate/no_turbo")


def detectar_control_turbo() -> tuple[Path | None, bool]:
    if BOOST_PATH.exists():
        return BOOST_PATH, False
    if INTEL_NO_TURBO_PATH.exists():
        return INTEL_NO_TURBO_PATH, True
    return None, False


def leer_turbo() -> tuple[bool | None, str]:
    ruta, valor_invertido = detectar_control_turbo()
    if ruta is None:
        return None, "Turbo Boost no disponible"
    try:
        valor = ruta.read_text(encoding="ascii").strip()
    except OSError as error:
        return None, f"No se pudo leer Turbo Boost: {error}"
    if valor not in {"0", "1"}:
        return None, f"Valor de Turbo Boost inesperado: {valor!r}"
    activo = valor == ("0" if valor_invertido else "1")
    return activo, f"Turbo Boost: {'ON' if activo else 'OFF'}"


def establecer_turbo(activo: bool) -> tuple[bool, str]:
    ruta, valor_invertido = detectar_control_turbo()
    if ruta is None:
        return False, "Turbo Boost no disponible"
    pkexec = shutil.which("pkexec")
    tee = shutil.which("tee")
    if not pkexec or not tee:
        return False, "Acción cancelada o sin permisos"

    try:
        proceso = subprocess.run(
            [pkexec, tee, str(ruta)],
            input=("0\n" if activo else "1\n") if valor_invertido
            else ("1\n" if activo else "0\n"),
            text=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.PIPE,
            timeout=120,
            check=False,
        )
    except subprocess.TimeoutExpired:
        return False, "Acción cancelada o sin permisos"
    except OSError:
        return False, "Acción cancelada o sin permisos"

    if proceso.returncode != 0:
        return False, "Acción cancelada o sin permisos"
    return True, f"Turbo Boost {'activado' if activo else 'desactivado'}."
