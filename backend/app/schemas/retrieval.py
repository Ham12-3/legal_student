from __future__ import annotations

from typing import List

from pydantic import BaseModel, Field


class SearchRequest(BaseModel):
    query: str = Field(..., max_length=2000)
    k: int = Field(default=5, ge=1, le=20)


class SearchHit(BaseModel):
    document_id: str
    paragraph_id: str
    text: str
    score: float


class RetrievalResponse(BaseModel):
    results: List[SearchHit]
