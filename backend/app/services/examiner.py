from __future__ import annotations

from textwrap import dedent
from typing import List

from app.schemas.examiner import (
    CriterionScore,
    FactPatternResponse,
    GradingResponse,
    PromptRequest,
    RubricItem,
    SubmissionRequest,
)


class ExaminerService:
    """Generates practice prompts and lightweight rubric-driven grading."""

    async def generate_prompt(self, payload: PromptRequest) -> FactPatternResponse:
        rubric = [
            RubricItem(
                criterion="Issue",
                weight=0.25,
                expectation="Identify the primary legal issues raised by the facts.",
            ),
            RubricItem(
                criterion="Rule",
                weight=0.25,
                expectation="State the controlling rule with the correct elements and limitations.",
            ),
            RubricItem(
                criterion="Application",
                weight=0.35,
                expectation="Apply each rule element to key facts and address counterarguments.",
            ),
            RubricItem(
                criterion="Conclusion",
                weight=0.15,
                expectation="Reach a clear, justified conclusion on each issue.",
            ),
        ]
        fact_pattern = dedent(
            f"""
            You are advising a client in a {payload.topic.lower()} matter.
            Opposing counsel sent a demand letter alleging breach and hinting at injunctive relief.
            Draft a short memorandum analyzing the client's exposure and best arguments.
            Address jurisdiction, likely claims, defenses, and remedial posture.
            """
        ).strip()
        return FactPatternResponse(fact_pattern=fact_pattern, rubric=rubric)

    async def grade_submission(self, payload: SubmissionRequest) -> GradingResponse:
        answer_quality = min(max(len(payload.answer) / 800, 0.2), 1.0)
        criterion_scores: List[CriterionScore] = [
            CriterionScore(
                criterion="Issue",
                score=round(answer_quality * 0.9, 2),
                feedback="Spotted core dispute; consider flagging jurisdictional hooks.",
            ),
            CriterionScore(
                criterion="Rule",
                score=round(answer_quality * 0.85, 2),
                feedback="Rules stated; add elements and limitations explicitly.",
            ),
            CriterionScore(
                criterion="Application",
                score=round(answer_quality * 0.95, 2),
                feedback="Link facts to each element and address counterarguments.",
            ),
            CriterionScore(
                criterion="Conclusion",
                score=round(answer_quality * 0.8, 2),
                feedback="Reach a firm conclusion with hedging where appropriate.",
            ),
        ]
        overall = round(sum(item.score for item in criterion_scores) / len(criterion_scores), 2)
        follow_ups = [
            "Add a damages discussion referencing foreseeability and mitigation.",
            "Tighten rule statements with citations to controlling authority.",
        ]
        return GradingResponse(
            overall_score=overall,
            criterion_scores=criterion_scores,
            follow_ups=follow_ups,
        )
