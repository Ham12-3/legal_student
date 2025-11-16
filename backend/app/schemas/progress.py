from __future__ import annotations

from typing import Dict, List

from pydantic import BaseModel


class ProgressSummary(BaseModel):
    learner: str
    mastery_by_topic: Dict[str, float]
    recent_attempts: List[str]
    recommended_next_steps: List[str]
