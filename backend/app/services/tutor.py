from __future__ import annotations

import json
from textwrap import dedent
from typing import List

from app.core.config import get_settings
from app.schemas.tutor import Citation, TutorRequest, TutorResponse
from app.services.gemini import GeminiClient
from app.services.retrieval import RetrievalService, RetrievedPassage
from app.services.web_search_improved import WebResult, ImprovedWebSearchService as WebSearchService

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
          "text": "verbatim supporting text",
          "url": "https://..." (if available)
        }
      ]
    }
    Cite only provided passages; include paragraph_id for traceability.
    If you use web results (they include URLs), keep the URL on each citation.
    """
)


class TutorService:
    def __init__(
        self,
        gemini_client: GeminiClient | None = None,
        retrieval_service: RetrievalService | None = None,
        web_search_service: WebSearchService | None = None,
    ) -> None:
        self._settings = get_settings()
        self._gemini = gemini_client or GeminiClient()
        self._retriever = retrieval_service or RetrievalService()
        self._web_search = web_search_service or WebSearchService()

    async def generate_answer(self, payload: TutorRequest) -> TutorResponse:
        print(f"[TUTOR] Question: {payload.question}")
        print(f"[TUTOR] Web fallback enabled: {payload.use_web_fallback}")
        
        context = await self._retriever.search(payload.question, k=5)
        print(f"[TUTOR] Retrieved {len(context)} RAG results")
        
        web_results: List[WebResult] = []
        if payload.use_web_fallback:
            print("[TUTOR] Attempting web search...")
            try:
                web_results = await self._web_search.search(payload.question, k=3)
                print(f"[TUTOR] Web search returned {len(web_results)} results")
            except Exception as e:
                # Log error but don't fail the request
                print(f"[TUTOR] Web search failed: {e}")
                # Continue without web results

        prompt = self._build_prompt(payload, context, web_results)
        try:
            gemini_response = await self._gemini.generate_content(
                model=self._settings.gemini_generation_model,
                contents=[
                    {"role": "user", "parts": [{"text": SYSTEM_PROMPT}]},
                    {"role": "user", "parts": [{"text": prompt}]},
                ],
            )
            parsed = self._parse_response(gemini_response)
        except Exception:
            parsed = self._fallback_response(payload, context)

        # If web fallback was requested, ALWAYS add external links
        # This ensures users always see external links when they enable web search
        if payload.use_web_fallback:
            print(f"[TUTOR] Adding web citations (web_results count: {len(web_results)})")
            if web_results:
                # Add actual web search results with URLs
                web_citations = [
                    Citation(
                        document_id=wr.title or "Web Search",
                        paragraph_id="web",
                        text=wr.snippet or wr.title or "See external source",
                        url=wr.url,
                    )
                    for wr in web_results[:3]  # Top 3 web results
                ]
                print(f"[TUTOR] Adding {len(web_citations)} web search citations")
                parsed.citations.extend(web_citations)
            else:
                # Fallback: Provide curated legal resources with search hints
                print("[TUTOR] No web results, using fallback legal resources")
                topic_keywords = payload.topic or payload.question
                fallback_resources = self._generate_fallback_resources(topic_keywords)
                print(f"[TUTOR] Adding {len(fallback_resources)} fallback resources")
                parsed.citations.extend(fallback_resources)
        if not parsed.citations and context:
            parsed.citations = [
                Citation(
                    document_id=ctx.document_id,
                    paragraph_id=ctx.paragraph_id,
                    text=ctx.text,
                )
                for ctx in context[:2]
            ]
        if not parsed.citations and web_results:
            parsed.citations = [
                Citation(
                    document_id=wr.title or "web",
                    paragraph_id="url",
                    text=wr.snippet,
                    url=wr.url,
                )
                for wr in web_results
            ]
        
        print(f"[TUTOR] Returning response with {len(parsed.citations)} total citations")
        for idx, citation in enumerate(parsed.citations):
            print(f"[TUTOR] Citation {idx + 1}: {citation.document_id} - Has URL: {bool(citation.url)}")
        
        return parsed

    def _build_prompt(
        self,
        payload: TutorRequest,
        context: List[RetrievedPassage],
        web_results: List[WebResult],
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
        if web_results:
            formatted_web = []
            for res in web_results:
                formatted_web.append(f"{res.title} ({res.url}) -- {res.snippet}")
            sections.append("Web results:\n" + "\n".join(formatted_web))
        if not context and not web_results:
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
        cleaned = self._strip_code_fences(text_payload)
        try:
            data = json.loads(cleaned)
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

    def _generate_fallback_resources(self, query: str) -> List[Citation]:
        """
        Generate curated legal resource citations when web search fails.
        Provides helpful links to major legal research sites WITH the search pre-filled.
        """
        from urllib.parse import quote_plus
        
        # Clean query for URL encoding
        query_clean = quote_plus(query)
        
        # Make the text more descriptive and action-oriented
        resources = [
            Citation(
                document_id="🔍 Search Cornell LII",
                paragraph_id="web",
                text=f"Cornell's Legal Information Institute: Click to search their comprehensive database for '{query}'. Includes US Code, Supreme Court decisions, CFR, and Wex legal encyclopedia.",
                url=f"https://www.law.cornell.edu/search/site/{query_clean}",
            ),
            Citation(
                document_id="📚 Google Scholar Case Law",
                paragraph_id="web",
                text=f"Google Scholar Legal Opinions: Click to find case law, legal opinions, and journals about '{query}'. Access federal and state court decisions from all US jurisdictions.",
                url=f"https://scholar.google.com/scholar?q={query_clean}",
            ),
            Citation(
                document_id="⚖️ Justia Legal Search",
                paragraph_id="web",
                text=f"Justia Free Legal Database: Click to search for '{query}' across case law, statutes, regulations, and legal news. Includes federal and all 50 state jurisdictions.",
                url=f"https://law.justia.com/search?q={query_clean}",
            ),
        ]
        
        print(f"[TUTOR] Generated {len(resources)} fallback resources with query: {query}")
        
        return resources

    @staticmethod
    def _strip_code_fences(text: str) -> str:
        """
        Remove leading/trailing Markdown code fences so JSON can be parsed.
        """
        stripped = text.strip()
        if stripped.startswith("```"):
            lines = stripped.splitlines()
            # Drop first fence line
            lines = lines[1:]
            # Drop trailing fence line if present
            if lines and lines[-1].strip().startswith("```"):
                lines = lines[:-1]
            stripped = "\n".join(lines)
        return stripped
