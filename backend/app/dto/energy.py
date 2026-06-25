from pydantic import BaseModel, Field


class EnergyStatusResponse(BaseModel):
    gestor: str
    perfil_activo: str
    perfiles_disponibles: list[str]
    tuned_activo: bool


class ProfileSetRequest(BaseModel):
    perfil: str = Field(..., min_length=1)
