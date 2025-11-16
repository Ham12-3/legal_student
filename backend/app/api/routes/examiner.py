from fastapi import APIRouter, Depends

from app.schemas.examiner import FactPatternResponse, GradingResponse, PromptRequest, SubmissionRequest
from app.services.examiner import ExaminerService

router = APIRouter(prefix="/examiner", tags=["examiner"])


def get_examiner_service() -> ExaminerService:
    return ExaminerService()


@router.post("/generate", response_model=FactPatternResponse)
async def generate_prompt(
    payload: PromptRequest,
    service: ExaminerService = Depends(get_examiner_service),
) -> FactPatternResponse:
    return await service.generate_prompt(payload)


@router.post("/grade", response_model=GradingResponse)
async def grade_submission(
    payload: SubmissionRequest,
    service: ExaminerService = Depends(get_examiner_service),
) -> GradingResponse:
    return await service.grade_submission(payload)
