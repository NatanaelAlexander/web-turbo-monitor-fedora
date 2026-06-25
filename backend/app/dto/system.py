from pydantic import BaseModel, Field


class SystemIdentity(BaseModel):
    nombre_app: str
    version_app: str
    creador_app: str
    sistema: str
    sistema_id: str
    equipo: str
    kernel: str
    cpu: str
    fabricante_cpu: str


class FastfetchResponse(BaseModel):
    ok: bool
    salida: str = Field(default="")


class DependencyItem(BaseModel):
    nombre: str
    tipo: str
    instalado: bool


class DependenciesResponse(BaseModel):
    items: list[DependencyItem]
