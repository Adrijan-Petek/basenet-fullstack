from __future__ import annotations
from pydantic import BaseModel, Field
from typing import Optional


class Node(BaseModel):
    id: int
    label: Optional[str] = None


class Edge(BaseModel):
    src: int
    dst: int
    weight: Optional[float] = None


class Network(BaseModel):
    directed: bool = False
    nodes: list[Node] = Field(default_factory=list)
    edges: list[Edge] = Field(default_factory=list)
    meta: dict = Field(default_factory=dict)
