from __future__ import annotations

import time
import uuid

from fastapi import APIRouter, HTTPException

from app.api.schemas import GenerateRequest
from app.models.network import Network
from app.services import storage
from app.services.generators import erdos_renyi


router = APIRouter()


@router.get("/health")
def health():
    return {"status": "ok"}


@router.post("/generate", response_model=Network)
def generate(req: GenerateRequest):
    if req.model != "erdos_renyi":
        raise HTTPException(status_code=400, detail="Unsupported model")
    try:
        return erdos_renyi(
            nodes=req.nodes,
            p=req.p,
            directed=req.directed,
            weighted=req.weighted,
            seed=req.seed,
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e


@router.get("/networks")
def list_networks():
    return {"ids": storage.list_network_ids()}


@router.post("/networks")
def create_network(net: Network):
    # Generate a stable id
    net_id = f"{int(time.time())}-{uuid.uuid4().hex[:8]}"
    storage.save_network(net_id, net)
    return {"id": net_id}


@router.get("/networks/{net_id}", response_model=Network)
def get_network(net_id: str):
    try:
        return storage.load_network(net_id)
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail="Not found") from None


@router.delete("/networks/{net_id}")
def remove_network(net_id: str):
    storage.delete_network(net_id)
    return {"deleted": net_id}
