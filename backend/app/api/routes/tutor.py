from fastapi import APIRouter, Depends

from app.schemas.tutor import TutorRequest, TutorResponse
from app.services.tutor import TutorService

router = APIRouter(prefix="/tutor", tags=["tutor"])


def get_tutor_service() -> TutorService:
    return TutorService()


@router.post("/query", response_model=TutorResponse)
async def tutor_query(
    payload: TutorRequest,
    service: TutorService = Depends(get_tutor_service),
) -> TutorResponse:
    return await service.generate_answer(payload)
