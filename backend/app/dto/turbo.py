from pydantic import BaseModel, Field


class ActionResponse(BaseModel):
    ok: bool
    message: str = Field(..., min_length=1)


class TurboStateResponse(BaseModel):
    activo: bool | None
    mensaje: str
    puede_cambiar: bool


class TurboSetRequest(BaseModel):
    activo: bool
