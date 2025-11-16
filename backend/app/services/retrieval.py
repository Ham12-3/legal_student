from __future__ import annotations

from dataclasses import dataclass
from typing import List


@dataclass
class RetrievedPassage:
    document_id: str
    paragraph_id: str
    text: str
    score: float


SAMPLE_PASSAGES: List[RetrievedPassage] = [
    RetrievedPassage(
        document_id="restatement-contracts",
        paragraph_id="1",
        text="Consideration requires a bargained-for exchange where each party incurs a legal detriment.",
        score=0.92,
    ),
    RetrievedPassage(
        document_id="hadley-v-baxendale",
        paragraph_id="7",
        text="Damages for breach are limited to those reasonably foreseeable at the time of contracting.",
        score=0.88,
    ),
    RetrievedPassage(
        document_id="palsgraf",
        paragraph_id="3",
        text="Duty in negligence extends only to those risks reasonably within the zone of danger.",
        score=0.9,
    ),
    RetrievedPassage(
        document_id="equity-injunctions",
        paragraph_id="2",
        text="A preliminary injunction requires likelihood of success, irreparable harm, balance of equities, and public interest favoring relief.",
        score=0.85,
    ),
]


class RetrievalService:
    """Lightweight in-memory retrieval placeholder. Replace with pgvector."""

    async def search(self, query: str, *, k: int = 5) -> List[RetrievedPassage]:
        normalized = query.lower().strip()
        hits: List[RetrievedPassage] = []
        for passage in SAMPLE_PASSAGES:
            text_match = passage.text.lower()
            if normalized and normalized in text_match:
                match_score = passage.score + 0.1
            else:
                match_score = passage.score
            hits.append(
                RetrievedPassage(
                    document_id=passage.document_id,
                    paragraph_id=passage.paragraph_id,
                    text=passage.text,
                    score=round(match_score, 3),
                )
            )
        hits.sort(key=lambda p: p.score, reverse=True)
        return hits[:k]
