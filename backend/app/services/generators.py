from __future__ import annotations
import random
from typing import Optional
from app.models.network import Network, Node, Edge


def erdos_renyi(
    nodes: int,
    p: float,
    directed: bool = False,
    weighted: bool = False,
    seed: Optional[int] = None,
    w_min: float = 0.1,
    w_max: float = 1.0,
) -> Network:
    if nodes < 1:
        raise ValueError("nodes must be >= 1")
    if not (0.0 <= p <= 1.0):
        raise ValueError("p must be in [0, 1]")
    if weighted and w_min > w_max:
        raise ValueError("w_min must be <= w_max")

    rng = random.Random(seed)
    ns = [Node(id=i, label=str(i)) for i in range(nodes)]
    es: list[Edge] = []

    if directed:
        for i in range(nodes):
            for j in range(nodes):
                if i == j:
                    continue
                if rng.random() < p:
                    w = round(rng.uniform(w_min, w_max), 4) if weighted else None
                    es.append(Edge(src=i, dst=j, weight=w))
    else:
        for i in range(nodes):
            for j in range(i + 1, nodes):
                if rng.random() < p:
                    w = round(rng.uniform(w_min, w_max), 4) if weighted else None
                    es.append(Edge(src=i, dst=j, weight=w))

    return Network(
        directed=directed,
        nodes=ns,
        edges=es,
        meta={"model": "erdos_renyi", "p": p, "weighted": weighted, "seed": seed},
    )
