from __future__ import annotations

from pydantic import BaseModel


class Settings(BaseModel):
    app_name: str = "BaseNet API"
    api_prefix: str = "/api"
    cors_allow_origins: list[str] = ["http://localhost:5173", "http://127.0.0.1:5173"]


settings = Settings()
