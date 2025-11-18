from __future__ import annotations

from typing import List

from pydantic import BaseModel, Field


class TutorRequest(BaseModel):
    question: str = Field(..., max_length=2000)
    topic: str | None = Field(default=None, max_length=200)
    use_web_fallback: bool = Field(
        default=False,
        description="If true, allow web search when local retrieval lacks context.",
    )


class Citation(BaseModel):
    document_id: str
    paragraph_id: str
    text: str
    url: str | None = None


class TutorResponse(BaseModel):
    summary: str
    human_reasoning: List[str] = Field(default_factory=list)
    citations: List[Citation] = Field(default_factory=list)
