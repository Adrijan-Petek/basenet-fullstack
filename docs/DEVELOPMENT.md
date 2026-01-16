# Development

## Backend
```bash
cd backend
pip install -e ".[dev]"
ruff check .
pytest -q
```

## Frontend
```bash
cd frontend
npm install
npm run dev
```

## Environment variables
- `BASENET_DATA_DIR` (backend): where JSON files are stored
- `VITE_API_BASE` (frontend): API base URL
