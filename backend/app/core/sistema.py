"""Información básica de CPU, memoria, temperatura y alimentación."""

from pathlib import Path
import json
import os
import platform
import shutil
import socket
import subprocess
import threading
import time

_red_anterior: tuple[float, int, int] | None = None
_bloqueo_red = threading.Lock()


def identidad_sistema() -> dict[str, str]:
    sistema = "Linux"
    sistema_id = "linux"
    try:
        for linea in Path("/etc/os-release").read_text().splitlines():
            if linea.startswith("PRETTY_NAME="):
                sistema = linea.split("=", 1)[1].strip().strip('"')
            elif linea.startswith("ID="):
                sistema_id = linea.split("=", 1)[1].strip().strip('"').lower()
    except OSError:
        pass

    cpu = "CPU no identificada"
    fabricante_cpu = "desconocido"
    try:
        for linea in Path("/proc/cpuinfo").read_text().splitlines():
            clave, separador, valor = linea.partition(":")
            if not separador:
                continue
            clave = clave.strip().lower()
            valor = valor.strip()
            if clave == "vendor_id":
                if valor == "AuthenticAMD":
                    fabricante_cpu = "amd"
                elif valor == "GenuineIntel":
                    fabricante_cpu = "intel"
            elif clave == "model name" and cpu == "CPU no identificada":
                cpu = valor
    except (OSError, IndexError):
        pass
    if fabricante_cpu == "desconocido":
        nombre_cpu = cpu.lower()
        if "amd" in nombre_cpu or "ryzen" in nombre_cpu:
            fabricante_cpu = "amd"
        elif "intel" in nombre_cpu:
            fabricante_cpu = "intel"
    return {
        "sistema": sistema,
        "sistema_id": sistema_id,
        "equipo": socket.gethostname(),
        "kernel": platform.release(),
        "cpu": cpu,
        "fabricante_cpu": fabricante_cpu,
    }


def ejecutar_fastfetch() -> tuple[bool, str]:
    comando = shutil.which("fastfetch")
    if not comando:
        return False, "fastfetch no está instalado."
    try:
        entorno = os.environ.copy()
        entorno.setdefault("TERM", "xterm-256color")
        entorno.setdefault("COLORTERM", "truecolor")
        proceso = subprocess.run(
            [comando, "--logo", "none"],
            capture_output=True,
            text=True,
            timeout=20,
            check=False,
            env=entorno,
        )
        if proceso.returncode != 0:
            return False, proceso.stderr.strip() or "fastfetch no pudo obtener información."
        return True, proceso.stdout.strip()
    except (OSError, subprocess.TimeoutExpired):
        return False, "fastfetch falló o agotó el tiempo de espera."


def _leer_cpu() -> tuple[int, int]:
    campos = Path("/proc/stat").read_text().splitlines()[0].split()[1:]
    valores = [int(valor) for valor in campos]
    inactivo = valores[3] + (valores[4] if len(valores) > 4 else 0)
    return sum(valores), inactivo


def uso_cpu(intervalo: float = 0.12) -> str:
    try:
        total_1, inactivo_1 = _leer_cpu()
        time.sleep(intervalo)
        total_2, inactivo_2 = _leer_cpu()
        diferencia = total_2 - total_1
        porcentaje = 0.0 if diferencia <= 0 else 100 * (1 - (inactivo_2 - inactivo_1) / diferencia)
        return f"{porcentaje:.1f} %"
    except (OSError, ValueError, IndexError):
        return "No disponible"


def frecuencia_cpu() -> str:
    try:
        frecuencias = [
            int(ruta.read_text().strip())
            for ruta in Path("/sys/devices/system/cpu").glob(
                "cpu[0-9]*/cpufreq/scaling_cur_freq"
            )
        ]
        if frecuencias:
            return f"{sum(frecuencias) / len(frecuencias) / 1_000_000:.2f} GHz"
    except (OSError, ValueError):
        pass
    try:
        mhz = [
            float(linea.split(":", 1)[1])
            for linea in Path("/proc/cpuinfo").read_text().splitlines()
            if linea.lower().startswith("cpu mhz")
        ]
        return f"{sum(mhz) / len(mhz) / 1000:.2f} GHz" if mhz else "No disponible"
    except (OSError, ValueError, IndexError):
        return "No disponible"


def memoria_ram_detalle() -> dict[str, float | str | None]:
    try:
        datos = {}
        for linea in Path("/proc/meminfo").read_text().splitlines():
            clave, valor = linea.split(":", 1)
            datos[clave] = int(valor.split()[0])
        total = datos["MemTotal"]
        disponible = datos.get("MemAvailable", datos.get("MemFree", 0))
        usada = total - disponible
        total_gib = total / 1048576
        disponible_gib = disponible / 1048576
        usada_gib = usada / 1048576
        return {
            "usada": usada_gib,
            "total": total_gib,
            "disponible": disponible_gib,
            "porcentaje": usada * 100 / total if total else 0.0,
            "texto": f"{usada_gib:.1f} / {total_gib:.1f} GiB",
        }
    except (OSError, ValueError, KeyError):
        return {
            "usada": None, "total": None, "disponible": None,
            "porcentaje": None, "texto": "No disponible",
        }


def _leer_bytes_red() -> tuple[int, int]:
    recibidos = enviados = 0
    for linea in Path("/proc/net/dev").read_text().splitlines()[2:]:
        interfaz, valores_texto = linea.split(":", 1)
        if interfaz.strip() == "lo":
            continue
        valores = valores_texto.split()
        recibidos += int(valores[0])
        enviados += int(valores[8])
    return enviados, recibidos


def _formatear_velocidad(bytes_segundo: float | None) -> str:
    if bytes_segundo is None:
        return "No disponible"
    if bytes_segundo >= 1048576:
        return f"{bytes_segundo / 1048576:.2f} MB/s"
    return f"{bytes_segundo / 1024:.1f} KB/s"


def velocidad_red() -> dict[str, float | str | None]:
    global _red_anterior
    try:
        ahora = time.monotonic()
        enviados, recibidos = _leer_bytes_red()
        with _bloqueo_red:
            anterior = _red_anterior
            _red_anterior = (ahora, enviados, recibidos)
        if anterior is None or ahora <= anterior[0]:
            envio_bps = recepcion_bps = None
        else:
            intervalo = ahora - anterior[0]
            envio_bps = max(0.0, (enviados - anterior[1]) / intervalo)
            recepcion_bps = max(0.0, (recibidos - anterior[2]) / intervalo)
        return {
            "envio_kib": None if envio_bps is None else envio_bps / 1024,
            "recepcion_kib": None if recepcion_bps is None else recepcion_bps / 1024,
            "envio_texto": _formatear_velocidad(envio_bps),
            "recepcion_texto": _formatear_velocidad(recepcion_bps),
        }
    except (OSError, ValueError, IndexError):
        return {
            "envio_kib": None, "recepcion_kib": None,
            "envio_texto": "No disponible", "recepcion_texto": "No disponible",
        }


def _buscar_temperaturas(objeto, ruta="") -> list[tuple[str, float]]:
    resultados = []
    if isinstance(objeto, dict):
        for clave, valor in objeto.items():
            nueva_ruta = f"{ruta} {clave}".strip()
            if clave.endswith("_input") and isinstance(valor, (int, float)) and 0 < valor < 150:
                resultados.append((nueva_ruta, float(valor)))
            resultados.extend(_buscar_temperaturas(valor, nueva_ruta))
    elif isinstance(objeto, list):
        for valor in objeto:
            resultados.extend(_buscar_temperaturas(valor, ruta))
    return resultados


def temperatura_cpu() -> str:
    sensors = shutil.which("sensors")
    if not sensors:
        return "No disponible (instale lm_sensors)"
    try:
        proceso = subprocess.run(
            [sensors, "-j"], capture_output=True, text=True, timeout=4, check=False
        )
        if proceso.returncode != 0:
            return "No disponible"
        temperaturas = _buscar_temperaturas(json.loads(proceso.stdout))
        if not temperaturas:
            return "No disponible"
        preferidas = [
            item for item in temperaturas
            if any(x in item[0].lower() for x in ("tctl", "tdie", "package"))
        ]
        valor = max(preferidas or temperaturas, key=lambda item: item[1])[1]
        return f"{valor:.1f} °C"
    except (OSError, subprocess.TimeoutExpired, json.JSONDecodeError):
        return "No disponible"


def estado_alimentacion() -> str:
    base = Path("/sys/class/power_supply")
    if not base.exists():
        return "No disponible"
    try:
        fuentes = list(base.iterdir())
        baterias = [p for p in fuentes if (p / "type").read_text().strip() == "Battery"]
        redes = [
            p for p in fuentes
            if (p / "type").read_text().strip() in {"Mains", "USB", "USB_C"}
        ]
        conectado = any(
            (p / "online").exists() and (p / "online").read_text().strip() == "1"
            for p in redes
        )
        partes = ["Corriente conectada" if conectado else "Usando batería"]
        if baterias:
            bateria = baterias[0]
            capacidad = (
                (bateria / "capacity").read_text().strip()
                if (bateria / "capacity").exists() else "?"
            )
            estado = (
                (bateria / "status").read_text().strip()
                if (bateria / "status").exists() else ""
            )
            partes.append(f"Batería {capacidad}% {estado}".strip())
        return " · ".join(partes)
    except OSError:
        return "No disponible"
