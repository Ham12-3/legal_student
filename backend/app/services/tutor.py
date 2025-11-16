from __future__ import annotations

import json
from textwrap import dedent
from typing import List

from app.schemas.tutor import Citation, TutorRequest, TutorResponse
from app.services.gemini import GeminiClient
from app.services.retrieval import RetrievalService, RetrievedPassage

SYSTEM_PROMPT = dedent(
    """
    You are a law tutor helping students understand doctrine.
    Respond with JSON containing:
    {
      "summary": "2-3 paragraph explanation citing retrieved sources",
      "human_reasoning": ["step-by-step outline"],
      "citations": [
        {
          "document_id": "...",
          "paragraph_id": "...",
          "text": "verbatim supporting text"
        }
      ]
    }
    Cite only provided passages; include paragraph_id for traceability.
    """
)


class TutorService:
    def __init__(
        self,
        gemini_client: GeminiClient | None = None,
        retrieval_service: RetrievalService | None = None,
    ) -> None:
        self._gemini = gemini_client or GeminiClient()
        self._retriever = retrieval_service or RetrievalService()

    async def generate_answer(self, payload: TutorRequest) -> TutorResponse:
        context = await self._retriever.search(payload.question, k=5)
        prompt = self._build_prompt(payload, context)
        try:
            gemini_response = await self._gemini.generate_content(
                model="gemini-1.5-flash",
                contents=[
                    {"role": "user", "parts": [{"text": SYSTEM_PROMPT}]},
                    {"role": "user", "parts": [{"text": prompt}]},
                ],
            )
            parsed = self._parse_response(gemini_response)
        except Exception:
            parsed = self._fallback_response(payload, context)
        if not parsed.citations and context:
            parsed.citations = [
                Citation(
                    document_id=ctx.document_id,
                    paragraph_id=ctx.paragraph_id,
                    text=ctx.text,
                )
                for ctx in context[:2]
            ]
        return parsed

    def _build_prompt(
        self,
        payload: TutorRequest,
        context: List[RetrievedPassage],
    ) -> str:
        sections = [
            f"Question: {payload.question}",
        ]
        if payload.topic:
            sections.append(f"Topic metadata: {payload.topic}")
        if context:
            formatted_chunks = []
            for chunk in context:
                formatted_chunks.append(
                    f"[Doc {chunk.document_id} ¶{chunk.paragraph_id}] {chunk.text}"
                )
            sections.append("Retrieved context:\n" + "\n".join(formatted_chunks))
        else:
            sections.append("No context retrieved; answer using general doctrine only.")
        sections.append("Return JSON only.")
        return "\n\n".join(sections)

    def _parse_response(self, response: dict) -> TutorResponse:
        candidates = response.get("candidates", [])
        if not candidates:
            return TutorResponse(summary="No response from model.", human_reasoning=[], citations=[])
        text_payload = ""
        for part in candidates[0].get("content", {}).get("parts", []):
            maybe_text = part.get("text")
            if maybe_text:
                text_payload += maybe_text
        try:
            data = json.loads(text_payload)
        except json.JSONDecodeError:
            # Fallback to plain text response
            return TutorResponse(summary=text_payload.strip(), human_reasoning=[], citations=[])
        citations = [Citation(**item) for item in data.get("citations", [])]
        return TutorResponse(
            summary=data.get("summary", ""),
            human_reasoning=data.get("human_reasoning", []),
            citations=citations,
        )

    def _fallback_response(
        self,
        payload: TutorRequest,
        context: List[RetrievedPassage],
    ) -> TutorResponse:
        if context:
            summary_parts = [
                "Here is a short overview based on retrieved passages:",
            ]
            for item in context[:2]:
                summary_parts.append(f"- {item.text}")
            summary = "\n".join(summary_parts)
        else:
            summary = "Unable to contact the model; please retry after configuring GEMINI_API_KEY."
        reasoning = [
            "Identify the governing rule and its elements.",
            "Apply each element to the key facts.",
            "State a grounded conclusion with any uncertainties flagged.",
        ]
        citations = [
            Citation(
                document_id=ctx.document_id,
                paragraph_id=ctx.paragraph_id,
                text=ctx.text,
            )
            for ctx in context[:2]
        ]
        return TutorResponse(summary=summary, human_reasoning=reasoning, citations=citations)
