from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.views import api_router

app = FastAPI(
    title="Web Switch Turbo Monitor API",
    version="0.1.0",
    description="API para monitoreo y control de Turbo Boost (fase inicial).",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router, prefix="/api")


@app.get("/health")
def health() -> dict[str, str]:
    """Comprobación de vida para Docker."""
    return {"status": "ok"}
