from __future__ import annotations

import asyncio
import sys
from typing import List

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import init_db, async_session
from app.models.document import Document, DocumentChunk
from app.services.gemini import GeminiClient
if sys.platform.startswith("win"):
    # Ensure selector-based loop to satisfy psycopg async on Windows.
    asyncio.set_event_loop_policy(asyncio.WindowsSelectorEventLoopPolicy())

SAMPLE_CASES: List[tuple[str, str, str]] = [
    (
        "sample_case_caparo_v_dickman",
        "Caparo v Dickman – duty of care test",
        "In Caparo v Dickman the House of Lords reformulated the duty of care using a three-stage test of foreseeability, proximity, and whether it is fair, just and reasonable to impose a duty.",
    ),
    (
        "sample_case_donoghue_v_stevenson",
        "Donoghue v Stevenson – neighbour principle",
        "Donoghue v Stevenson established the modern law of negligence, introducing the neighbour principle as a general duty of care owed to those closely and directly affected by one’s actions.",
    ),
    (
        "sample_case_hedley_byrne_v_heller",
        "Hedley Byrne v Heller – negligent misstatement",
        "Hedley Byrne v Heller recognised that a duty of care in negligent misstatement can arise where there is an assumption of responsibility and reasonable reliance on the statement.",
    ),
]


async def upsert_sample_cases(session: AsyncSession, gemini: GeminiClient) -> None:
    for external_id, title, paragraph_text in SAMPLE_CASES:
        result = await session.execute(
            select(Document).where(Document.external_id == external_id)
        )
        doc = result.scalar_one_or_none()
        if doc is None:
            doc = Document(
                external_id=external_id,
                title=title,
                source="sample",
                jurisdiction="UK",
                topic="Tort / negligence",
            )
            session.add(doc)
            await session.flush()

        # Simple single-paragraph chunk per document.
        embedding = await gemini.embed_text(
            model="text-embedding-004",
            text=paragraph_text,
        )
        chunk = DocumentChunk(
            document_id=doc.id,  # type: ignore[arg-type]
            paragraph_id="1",
            text=paragraph_text,
            embedding=embedding,
        )
        session.add(chunk)


async def main() -> None:
    await init_db()
    gemini = GeminiClient()
    async with async_session() as session:
        await upsert_sample_cases(session, gemini)
        await session.commit()


if __name__ == "__main__":
    asyncio.run(main())
