"""Consulta opcional de GPU NVIDIA."""

import shutil
import subprocess
from pathlib import Path


def _resolver_nvidia_smi() -> str | None:
    """Busca nvidia-smi en PATH o en la ruta habitual del host montada."""
    encontrado = shutil.which("nvidia-smi")
    if encontrado:
        return encontrado
    ruta_host = "/usr/bin/nvidia-smi"
    if Path(ruta_host).is_file():
        return ruta_host
    return None


def informacion_gpu() -> dict[str, str | float | None]:
    nvidia_smi = _resolver_nvidia_smi()
    vacio = {
        "nombre": "No disponible", "uso": "—", "vram": "—", "temperatura": "—",
        "uso_valor": None, "vram_usada": None, "vram_total": None,
        "vram_disponible": None, "temperatura_valor": None,
    }
    if not nvidia_smi:
        vacio["nombre"] = "NVIDIA no detectada (nvidia-smi no disponible)"
        return vacio
    consulta = "name,utilization.gpu,memory.used,memory.total,temperature.gpu"
    try:
        proceso = subprocess.run(
            [nvidia_smi, f"--query-gpu={consulta}", "--format=csv,noheader,nounits"],
            capture_output=True, text=True, timeout=5, check=False,
        )
        if proceso.returncode != 0 or not proceso.stdout.strip():
            return vacio
        nombre, uso, usada, total, temperatura = [
            x.strip() for x in proceso.stdout.splitlines()[0].split(",", 4)
        ]
        uso_valor = float(uso)
        usada_valor = float(usada)
        total_valor = float(total)
        temperatura_valor = float(temperatura)
        return {
            "nombre": nombre,
            "uso": f"{uso} %",
            "vram": f"{usada} / {total} MiB",
            "temperatura": f"{temperatura} °C",
            "uso_valor": uso_valor,
            "vram_usada": usada_valor,
            "vram_total": total_valor,
            "vram_disponible": max(0.0, total_valor - usada_valor),
            "temperatura_valor": temperatura_valor,
        }
    except (OSError, subprocess.TimeoutExpired, ValueError):
        return vacio
