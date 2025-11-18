from __future__ import annotations

from dataclasses import dataclass
from math import sqrt
from typing import List, Optional

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import async_session
from app.models.document import DocumentChunk
from app.services.gemini import GeminiClient


@dataclass
class RetrievedPassage:
    document_id: str
    paragraph_id: str
    text: str
    score: float


class RetrievalService:
    """
    Retrieval over document chunks using embeddings.

    If pgvector-backed chunks exist in Postgres, they are used for
    similarity search. Otherwise, this falls back to embedding-based
    comparison in Python (mainly useful for early development).
    """

    def __init__(self, gemini_client: Optional[GeminiClient] = None) -> None:
        self._gemini = gemini_client or GeminiClient()

    async def search(self, query: str, *, k: int = 5) -> List[RetrievedPassage]:
        # Try database-backed retrieval first.
        results = await self._search_pgvector(query, k=k)
        if results:
            return results
        # Fallback: no chunks in DB yet.
        return []

    async def _search_pgvector(self, query: str, *, k: int) -> List[RetrievedPassage]:
        query_vec = await self._gemini.embed_text(
            model="text-embedding-004",
            text=query,
        )
        async with async_session() as session:  # type: AsyncSession
            chunks = await self._fetch_chunks(session)
        if not chunks:
            return []
        scores = [self._cosine_similarity(query_vec, chunk.embedding) for chunk in chunks]
        ranked = sorted(
            zip(chunks, scores),
            key=lambda item: item[1],
            reverse=True,
        )
        top: List[RetrievedPassage] = []
        for chunk, score in ranked[:k]:
            top.append(
                RetrievedPassage(
                    document_id=str(chunk.document_id),
                    paragraph_id=chunk.paragraph_id,
                    text=chunk.text,
                    score=score,
                )
            )
        return top

    @staticmethod
    async def _fetch_chunks(session: AsyncSession) -> List[DocumentChunk]:
        result = await session.execute(select(DocumentChunk))
        rows = result.scalars().all()
        return list(rows)

    @classmethod
    def _cosine_similarity(cls, a: object, b: object) -> float:
        av = cls._coerce_vector(a)
        bv = cls._coerce_vector(b)
        if not av or not bv or len(av) != len(bv):
            return 0.0
        dot = sum(x * y for x, y in zip(av, bv))
        na = sqrt(sum(x * x for x in av))
        nb = sqrt(sum(y * y for y in bv))
        if na == 0.0 or nb == 0.0:
            return 0.0
        return dot / (na * nb)

    @staticmethod
    def _coerce_vector(vec: object) -> List[float]:
        """
        Accept vectors as list/tuple/memoryview/ndarray and return a plain list of floats.
        """
        if vec is None:
            return []
        if isinstance(vec, memoryview):
            return [float(x) for x in vec.tolist()]  # type: ignore[arg-type]
        if hasattr(vec, "tolist"):
            try:
                return [float(x) for x in vec.tolist()]  # type: ignore[arg-type]
            except Exception:
                pass
        if isinstance(vec, (list, tuple)):
            return [float(x) for x in vec]
        try:
            return [float(x) for x in vec]  # type: ignore[arg-type]
        except Exception:
            return []
