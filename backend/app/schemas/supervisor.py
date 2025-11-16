from __future__ import annotations

from typing import List

from pydantic import BaseModel, Field


class ReviewRequest(BaseModel):
    title: str = Field(..., max_length=200)
    draft_text: str = Field(..., max_length=8000)


class Comment(BaseModel):
    id: str
    section: str
    comment: str
    severity: str
    status: str


class ReviewResponse(BaseModel):
    summary: str
    comments: List[Comment]
