# Web Switch Turbo Monitor

Versión web del monitor de Turbo Boost. **React + Tailwind** en el frontend y **FastAPI** en el backend, todo en **Docker**. No instala Python ni Node en tu PC.

Migración de la lógica de `switch-turbo-monitor` (PyQt6) a arquitectura API + web local.

## Origen y licencia

Este proyecto es un **fork** de [Switch Turbo Monitor](https://github.com/PunchiSoft/switch-turbo-monitor) (PunchiSoft). La lógica del backend y gran parte del comportamiento provienen de esa aplicación de escritorio.

El proyecto original se distribuye bajo la [licencia MIT](https://github.com/PunchiSoft/switch-turbo-monitor/blob/main/LICENSE). Los derechos de autor del código original corresponden a sus autores.

## Requisitos

- Docker en marcha
- Fedora/Linux con acceso a `/sys`, `/proc` y sesión gráfica (para `pkexec` al cambiar turbo)

## Arranque

```bash
cd web-switch-turbo-monitor
docker compose up --build
```

- **Frontend:** http://localhost:3000
- **API:** http://localhost:8000/docs

## Arquitectura

```text
Navegador (localhost:3000)
        ↓
React (contenedor frontend)
        ↓
FastAPI (contenedor api, network_mode: host)
        ↓ montajes /sys, /proc, /run/dbus
Host Fedora (hardware real)
```

### Backend — MVC funcional

```text
backend/app/
├── core/          # Lógica copiada del proyecto PyQt original
├── dto/           # Modelos Pydantic (validación)
├── controllers/   # Funciones de negocio
├── views/         # Rutas HTTP
└── main.py
```

### Frontend — pages + components espejo

```text
frontend/src/
├── pages/Dashboard/     ↔ components/Dashboard/
├── pages/Profiles/      ↔ components/Profiles/
├── pages/Fastfetch/     ↔ components/Fastfetch/
├── pages/Requirements/  ↔ components/Requirements/
└── services/api.js
```

## API principal

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/system` | Identidad del equipo |
| GET | `/api/metrics` | CPU, RAM, GPU, red, turbo, energía |
| GET | `/api/turbo` | Estado Turbo Boost |
| POST | `/api/turbo` | Cambiar turbo `{ "activo": true }` |
| GET | `/api/energy` | Perfiles tuned |
| POST | `/api/energy/profile` | Activar perfil |
| POST | `/api/modes/cold` | Modo frío |
| POST | `/api/modes/performance` | Modo rendimiento |
| GET | `/api/fastfetch` | Salida fastfetch |
| GET | `/api/dependencies` | Herramientas del sistema |
| GET | `/health` | Estado del servicio |

## Notas

- El contenedor `api` usa **Fedora 42**, `privileged` y montajes al host para leer hardware.
- **GPU NVIDIA:** se montan `nvidia-smi`, `libnvidia-ml` y `/dev/nvidia*` del host. Requiere drivers NVIDIA instalados en Fedora.
- Cambios de turbo/perfil usan **pkexec**; aparecerá el diálogo de PolicyKit de tu escritorio.
- La pestaña Requisitos es **solo lectura** (no instala paquetes en el host).
- El repositorio original [PunchiSoft/switch-turbo-monitor](https://github.com/PunchiSoft/switch-turbo-monitor) no se modifica desde aquí.
