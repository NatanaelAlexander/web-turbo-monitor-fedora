from pydantic import BaseModel, Field


class GpuMetrics(BaseModel):
    nombre: str
    uso: str
    vram: str
    temperatura: str
    uso_valor: float | None = None
    vram_usada: float | None = None
    vram_total: float | None = None
    vram_disponible: float | None = None
    temperatura_valor: float | None = None


class RamMetrics(BaseModel):
    usada: float | None = None
    total: float | None = None
    disponible: float | None = None
    porcentaje: float | None = None
    texto: str


class RedMetrics(BaseModel):
    envio_kib: float | None = None
    recepcion_kib: float | None = None
    envio_texto: str
    recepcion_texto: str


class MetricsSnapshot(BaseModel):
    turbo_activo: bool | None
    turbo_mensaje: str
    cpu_uso: str
    cpu_frecuencia: str
    temperatura: str
    ram: RamMetrics
    gpu: GpuMetrics
    red: RedMetrics
    gestor_energia: str
    perfil_activo: str
    alimentacion: str
