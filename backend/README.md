# BaseNet API (Backend)

FastAPI backend that powers the BaseNet full-stack application.

## Run locally
```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -U pip
pip install -e ".[dev]"
uvicorn app.main:app --reload --port 8000
```

## Tests
```bash
pytest -q
```
