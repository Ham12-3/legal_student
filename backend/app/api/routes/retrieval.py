from fastapi import APIRouter, Depends

from app.schemas.retrieval import RetrievalResponse, SearchHit, SearchRequest
from app.services.retrieval import RetrievalService

router = APIRouter(prefix="/retrieval", tags=["retrieval"])


def get_retrieval_service() -> RetrievalService:
    return RetrievalService()


@router.post("/search", response_model=RetrievalResponse)
async def search(
    payload: SearchRequest,
    service: RetrievalService = Depends(get_retrieval_service),
) -> RetrievalResponse:
    results = await service.search(payload.query, k=payload.k)
    hits = [
        SearchHit(
            document_id=hit.document_id,
            paragraph_id=hit.paragraph_id,
            text=hit.text,
            score=hit.score,
        )
        for hit in results
    ]
    return RetrievalResponse(results=hits)
