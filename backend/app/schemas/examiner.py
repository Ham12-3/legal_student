from __future__ import annotations

from typing import List

from pydantic import BaseModel, Field


class PromptRequest(BaseModel):
    topic: str = Field(..., max_length=300)
    time_limit_minutes: int | None = Field(default=None, ge=1, le=180)


class RubricItem(BaseModel):
    criterion: str
    weight: float
    expectation: str


class FactPatternResponse(BaseModel):
    fact_pattern: str
    rubric: List[RubricItem]


class SubmissionRequest(BaseModel):
    fact_pattern: str
    answer: str


class CriterionScore(BaseModel):
    criterion: str
    score: float
    feedback: str


class GradingResponse(BaseModel):
    overall_score: float
    criterion_scores: List[CriterionScore]
    follow_ups: List[str] = Field(default_factory=list)
