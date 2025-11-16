from __future__ import annotations

from app.schemas.progress import ProgressSummary


class ProgressService:
    """Returns a lightweight mastery snapshot."""

    async def summary(self, learner: str = "guest") -> ProgressSummary:
        return ProgressSummary(
            learner=learner,
            mastery_by_topic={
                "Contracts": 0.72,
                "Torts": 0.65,
                "Civil Procedure": 0.58,
                "Evidence": 0.61,
            },
            recent_attempts=[
                "Hypo on promissory estoppel",
                "Negligence duty analysis practice",
                "Preliminary injunction checklist",
            ],
            recommended_next_steps=[
                "Drill foreseeability and mitigation rules",
                "Add citations for PJ/SMJ distinctions",
                "Practice IRAC pacing for 30-minute essays",
            ],
        )
