from app.core import energia as core_energia
from app.core import gpu as core_gpu
from app.core import sistema as core_sistema
from app.core import turbo as core_turbo
from app.dto.metrics import GpuMetrics, MetricsSnapshot, RamMetrics, RedMetrics


def get_metrics_snapshot() -> MetricsSnapshot:
    activo, mensaje = core_turbo.leer_turbo()
    ram = core_sistema.memoria_ram_detalle()
    gpu = core_gpu.informacion_gpu()
    red = core_sistema.velocidad_red()

    return MetricsSnapshot(
        turbo_activo=activo,
        turbo_mensaje=mensaje,
        cpu_uso=core_sistema.uso_cpu(),
        cpu_frecuencia=core_sistema.frecuencia_cpu(),
        temperatura=core_sistema.temperatura_cpu(),
        ram=RamMetrics(
            usada=ram["usada"] if isinstance(ram["usada"], float) else None,
            total=ram["total"] if isinstance(ram["total"], float) else None,
            disponible=ram["disponible"] if isinstance(ram["disponible"], float) else None,
            porcentaje=ram["porcentaje"] if isinstance(ram["porcentaje"], float) else None,
            texto=str(ram["texto"]),
        ),
        gpu=GpuMetrics(
            nombre=str(gpu["nombre"]),
            uso=str(gpu["uso"]),
            vram=str(gpu["vram"]),
            temperatura=str(gpu["temperatura"]),
            uso_valor=gpu["uso_valor"] if isinstance(gpu["uso_valor"], float) else None,
            vram_usada=gpu["vram_usada"] if isinstance(gpu["vram_usada"], float) else None,
            vram_total=gpu["vram_total"] if isinstance(gpu["vram_total"], float) else None,
            vram_disponible=gpu["vram_disponible"] if isinstance(gpu["vram_disponible"], float) else None,
            temperatura_valor=gpu["temperatura_valor"] if isinstance(gpu["temperatura_valor"], float) else None,
        ),
        red=RedMetrics(
            envio_kib=red["envio_kib"] if isinstance(red["envio_kib"], float) else None,
            recepcion_kib=red["recepcion_kib"] if isinstance(red["recepcion_kib"], float) else None,
            envio_texto=str(red["envio_texto"]),
            recepcion_texto=str(red["recepcion_texto"]),
        ),
        gestor_energia=core_energia.gestor_energia(),
        perfil_activo=core_energia.perfil_actual(),
        alimentacion=core_sistema.estado_alimentacion(),
    )
