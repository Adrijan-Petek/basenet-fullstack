# BaseNet Full Stack

BaseNet Full Stack is a GitHub-ready full-stack application for generating random networks (graphs),
visualizing them in a browser, and persisting them via a backend API.

## What’s included
- **Backend:** FastAPI + Pydantic (JSON API, local persistence)
- **Frontend:** React + Vite (interactive UI + canvas preview)
- **Persistence:** File-backed store (`backend/data/*.json`)
- **Workflow:** linting, tests, CI, Docker, docs

## Quick Start (Local)

### 1) Backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -U pip
pip install -e ".[dev]"
uvicorn app.main:app --reload --port 8000
```

### 2) Frontend
```bash
cd frontend
npm install
npm run dev
```

Open the UI at `http://localhost:5173`.

## Docker Compose
```bash
docker compose up --build
```

- UI: `http://localhost:5173`
- API: `http://localhost:8000/api/health`

## API Endpoints
- `POST /api/generate` — generate an ER graph (returns a Network)
- `GET /api/networks` — list saved networks
- `POST /api/networks` — save a network payload
- `GET /api/networks/{id}` — fetch a saved network
- `DELETE /api/networks/{id}` — delete a saved network

## Professional workflow
- **Backend tests:** `pytest -q`
- **Backend lint:** `ruff check .`
- **CI:** GitHub Actions runs backend lint + tests on push/PR

## Repository layout
```text
.
├── backend/
├── frontend/
├── docker-compose.yml
├── docs/
└── .github/
```

## License
MIT
