from fastapi import APIRouter, Depends

from app.schemas.supervisor import ReviewRequest, ReviewResponse
from app.services.supervisor import SupervisorService

router = APIRouter(prefix="/supervisor", tags=["supervisor"])


def get_supervisor_service() -> SupervisorService:
    return SupervisorService()


@router.post("/review", response_model=ReviewResponse)
async def review(
    payload: ReviewRequest,
    service: SupervisorService = Depends(get_supervisor_service),
) -> ReviewResponse:
    return await service.review(payload)
