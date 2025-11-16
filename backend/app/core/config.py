from functools import lru_cache
from typing import List

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "Legal Student Backend"
    gemini_api_key: str
    database_url: str
    redis_url: str = "redis://localhost:6379/0"
    allowed_origins: List[str] = ["http://localhost:3000"]
    log_level: str = "info"

    model_config = {
        "env_file": ".env",
        "env_file_encoding": "utf-8",
    }


@lru_cache
def get_settings() -> Settings:
    return Settings()
