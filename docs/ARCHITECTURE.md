# Architecture

The app is split into two deployable units:

## Backend (FastAPI)
- `POST /api/generate`: generates a network using the Erdos–Renyi model
- `POST /api/networks`: stores a network as JSON with a generated id
- File-backed storage under `backend/data/` by default (configurable via `BASENET_DATA_DIR`)

## Frontend (React)
- Form-driven generation controls
- Canvas preview for lightweight visualization
- Saved network list with load/delete actions

## Extending
- Add new models under `backend/app/services/generators.py`
- Update request schema `backend/app/api/schemas.py`
- Extend UI controls in `frontend/src/ui/Controls.jsx`
