from __future__ import annotations

import asyncio
import sys
from typing import AsyncGenerator

# On Windows, psycopg async requires a selector-based loop.
if sys.platform.startswith("win"):
    asyncio.set_event_loop_policy(asyncio.WindowsSelectorEventLoopPolicy())

from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine
from sqlmodel import SQLModel

from app.core.config import get_settings


def _build_async_database_url(raw_url: str) -> str:
    """
    Ensure the SQLAlchemy URL uses the psycopg3 driver.

    We keep using the `postgresql+psycopg` dialect so that connection
    options like `sslmode` work correctly (e.g. with Neon), while still
    leveraging SQLAlchemy's async engine.
    """
    if raw_url.startswith("postgresql+psycopg://"):
        return raw_url
    if raw_url.startswith("postgresql://"):
        return "postgresql+psycopg://" + raw_url[len("postgresql://") :]
    return raw_url


settings = get_settings()
ASYNC_DATABASE_URL = _build_async_database_url(settings.database_url)

engine = create_async_engine(
    ASYNC_DATABASE_URL,
    echo=False,
    future=True,
    pool_pre_ping=True,  # avoid stale connections after network drops
    pool_recycle=300,  # recycle connections periodically to keep SSL alive
    connect_args={
        # TCP keepalive settings for flaky networks/localhost SSL proxies
        "keepalives": 1,
        "keepalives_idle": 30,
        "keepalives_interval": 10,
        "keepalives_count": 5,
    },
)

async_session: async_sessionmaker[AsyncSession] = async_sessionmaker(
    bind=engine,
    expire_on_commit=False,
)


async def get_session() -> AsyncGenerator[AsyncSession, None]:
    async with async_session() as session:
        yield session


async def init_db() -> None:
    """
    Initialize database schema for SQLModel models.

    This helper is intended for ingestion scripts and local development.
    In production you should manage schema via migrations (e.g. Alembic).
    """
    async with engine.begin() as conn:
        await conn.run_sync(SQLModel.metadata.create_all)
