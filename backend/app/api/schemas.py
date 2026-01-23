from __future__ import annotations

from typing import Literal

from pydantic import BaseModel, Field


class GenerateRequest(BaseModel):
    model: Literal["erdos_renyi"] = "erdos_renyi"
    nodes: int = Field(20, ge=1, le=800)
    p: float = Field(0.15, ge=0.0, le=1.0)
    directed: bool = False
    weighted: bool = False
    seed: int | None = None


class SaveRequest(BaseModel):
    name: str = Field(..., min_length=1, max_length=64)
    network: dict
