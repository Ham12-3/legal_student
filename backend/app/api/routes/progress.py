from fastapi import APIRouter, Depends

from app.schemas.progress import ProgressSummary
from app.services.progress import ProgressService

router = APIRouter(prefix="/progress", tags=["progress"])


def get_progress_service() -> ProgressService:
    return ProgressService()


@router.get("/summary", response_model=ProgressSummary)
async def summary(
    learner: str = "guest",
    service: ProgressService = Depends(get_progress_service),
) -> ProgressSummary:
    return await service.summary(learner)
