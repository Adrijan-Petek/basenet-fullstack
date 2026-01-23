from __future__ import annotations

import os
from pathlib import Path

from app.models.network import Network


DATA_DIR = Path(os.environ.get("BASENET_DATA_DIR", Path(__file__).resolve().parents[2] / "data"))


def ensure_data_dir() -> Path:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    return DATA_DIR


def list_network_ids() -> list[str]:
    ensure_data_dir()
    return sorted(p.stem for p in DATA_DIR.glob("*.json"))


def save_network(net_id: str, net: Network) -> str:
    ensure_data_dir()
    path = DATA_DIR / f"{net_id}.json"
    path.write_text(net.model_dump_json(indent=2) + "\n", encoding="utf-8")
    return net_id


def load_network(net_id: str) -> Network:
    ensure_data_dir()
    path = DATA_DIR / f"{net_id}.json"
    if not path.exists():
        raise FileNotFoundError(net_id)
    return Network.model_validate_json(path.read_text(encoding="utf-8"))


def delete_network(net_id: str) -> None:
    ensure_data_dir()
    path = DATA_DIR / f"{net_id}.json"
    if path.exists():
        path.unlink()
