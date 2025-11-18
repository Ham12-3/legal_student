from fastapi import APIRouter
from sqlalchemy import text

from app.core.db import async_session

router = APIRouter(tags=["health"])


@router.get("/health")
async def health_check() -> dict[str, str]:
    return {"status": "ok"}


@router.get("/health/db")
async def health_check_db() -> dict[str, str]:
    """Verify database connectivity by running a lightweight query."""
    async with async_session() as session:
        await session.execute(text("SELECT 1"))
    return {"status": "ok", "db": "reachable"}
