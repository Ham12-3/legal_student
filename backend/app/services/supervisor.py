from __future__ import annotations

from textwrap import dedent
from typing import List

from app.schemas.supervisor import Comment, ReviewRequest, ReviewResponse


class SupervisorService:
    """Mock supervisor that returns partner-style comments."""

    async def review(self, payload: ReviewRequest) -> ReviewResponse:
        comments: List[Comment] = [
            Comment(
                id="c1",
                section="Introduction",
                comment="Clarify client posture and objective in the first paragraph.",
                severity="medium",
                status="open",
            ),
            Comment(
                id="c2",
                section="Analysis",
                comment="Add authority for the injunctive relief standard and tie facts to each factor.",
                severity="high",
                status="open",
            ),
            Comment(
                id="c3",
                section="Conclusion",
                comment="Provide a concise recommendation on settlement posture.",
                severity="low",
                status="open",
            ),
        ]
        summary = dedent(
            """
            Overall structure is solid, but expand the rule statements and bolster citations for the requested relief.
            Prioritize grounding the recommendation with likely outcomes and risks.
            """
        ).strip()
        return ReviewResponse(summary=summary, comments=comments)
