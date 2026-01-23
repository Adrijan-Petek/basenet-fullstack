from __future__ import annotations

from pydantic import BaseModel, Field


class Node(BaseModel):
    id: int
    label: str | None = None


class Edge(BaseModel):
    src: int
    dst: int
    weight: float | None = None


class Network(BaseModel):
    directed: bool = False
    nodes: list[Node] = Field(default_factory=list)
    edges: list[Edge] = Field(default_factory=list)
    meta: dict = Field(default_factory=dict)
