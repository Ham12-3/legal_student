from __future__ import annotations

from typing import List

from pydantic import BaseModel, Field


class TutorRequest(BaseModel):
    question: str = Field(..., max_length=2000)
    topic: str | None = Field(default=None, max_length=200)


class Citation(BaseModel):
    document_id: str
    paragraph_id: str
    text: str


class TutorResponse(BaseModel):
    summary: str
    human_reasoning: List[str] = Field(default_factory=list)
    citations: List[Citation] = Field(default_factory=list)
