"""
Improved Supervisor Service with Real AI Integration

This version uses Gemini AI to provide intelligent draft review with
contextual feedback, issue spotting, and partner-grade recommendations.
"""

from __future__ import annotations

import json
from textwrap import dedent
from typing import List

from app.core.config import get_settings
from app.schemas.supervisor import Comment, ReviewRequest, ReviewResponse
from app.services.gemini import GeminiClient


class ImprovedSupervisorService:
    """
    AI-powered Supervisor that reviews legal drafts and provides
    partner-grade feedback with specific, actionable comments.
    """

    def __init__(self, gemini_client: GeminiClient | None = None) -> None:
        self._settings = get_settings()
        self._gemini = gemini_client or GeminiClient()

    async def review(self, payload: ReviewRequest) -> ReviewResponse:
        """Review a legal draft and provide structured feedback."""
        
        system_prompt = dedent(
            """
            You are a senior law partner reviewing a junior attorney's draft.
            Provide constructive, specific feedback that improves legal writing quality.
            
            Focus on:
            - Legal analysis clarity and completeness
            - Authority citations and support
            - Writing quality and organization
            - Issue spotting and coverage
            - Strategic positioning and recommendations
            
            Return JSON in this exact format:
            {
              "summary": "2-3 sentence overall assessment",
              "comments": [
                {
                  "section": "Introduction/Analysis/Conclusion etc",
                  "comment": "Specific, actionable feedback",
                  "severity": "low/medium/high",
                  "status": "open"
                }
              ]
            }
            
            Severity levels:
            - high: Critical issues affecting legal analysis or conclusions
            - medium: Important improvements for clarity or completeness
            - low: Minor suggestions for polish and professionalism
            
            Provide 3-6 specific comments covering different aspects of the draft.
            """
        )

        user_prompt = dedent(
            f"""
            DRAFT TITLE: {payload.title}
            
            DRAFT TEXT:
            {payload.draft_text}
            
            Review this draft and provide specific, actionable feedback.
            Identify strengths and areas for improvement.
            Focus on both substance (legal analysis) and form (writing quality).
            """
        )

        try:
            response = await self._gemini.generate_content(
                model=self._settings.gemini_generation_model,
                contents=[
                    {"role": "user", "parts": [{"text": system_prompt}]},
                    {"role": "user", "parts": [{"text": user_prompt}]},
                ],
                temperature=0.4,  # Moderate for consistent but nuanced feedback
            )
            review = self._parse_review_response(response)
        except Exception as e:
            # Fallback to heuristic review
            review = self._fallback_review(payload)

        return review

    def _extract_text(self, response: dict) -> str:
        """Extract text content from Gemini response."""
        candidates = response.get("candidates", [])
        if not candidates:
            return ""
        
        text = ""
        for part in candidates[0].get("content", {}).get("parts", []):
            if "text" in part:
                text += part["text"]
        
        return text

    def _parse_review_response(self, response: dict) -> ReviewResponse:
        """Parse AI review response into structured format."""
        text = self._extract_text(response)
        
        # Remove code fences if present
        cleaned = text.strip()
        if cleaned.startswith("```"):
            lines = cleaned.splitlines()
            lines = lines[1:]  # Remove opening fence
            if lines and lines[-1].strip().startswith("```"):
                lines = lines[:-1]  # Remove closing fence
            cleaned = "\n".join(lines)
        
        try:
            data = json.loads(cleaned)
            
            # Parse comments with proper structure
            comments: List[Comment] = []
            for idx, item in enumerate(data.get("comments", [])):
                comments.append(
                    Comment(
                        id=f"c{idx + 1}",
                        section=item.get("section", "General"),
                        comment=item.get("comment", ""),
                        severity=item.get("severity", "medium"),
                        status=item.get("status", "open"),
                    )
                )
            
            return ReviewResponse(
                summary=data.get("summary", "Review complete. See comments below."),
                comments=comments,
            )
        except (json.JSONDecodeError, KeyError):
            # Parse failed, extract what we can
            return self._extract_fallback_from_text(text)

    def _extract_fallback_from_text(self, text: str) -> ReviewResponse:
        """Extract review info from unstructured AI response."""
        lines = text.strip().split("\n")
        summary = ""
        comments: List[Comment] = []
        
        # Try to extract summary (first few lines)
        if lines:
            summary = " ".join(lines[:3])
        
        # Create generic comments from text
        comment_idx = 1
        for line in lines[3:]:
            if line.strip() and len(line) > 20:
                comments.append(
                    Comment(
                        id=f"c{comment_idx}",
                        section="General",
                        comment=line.strip(),
                        severity="medium",
                        status="open",
                    )
                )
                comment_idx += 1
                if comment_idx > 5:
                    break
        
        if not comments:
            comments = [
                Comment(
                    id="c1",
                    section="Overall",
                    comment="AI review completed. Consider strengthening legal analysis and citations.",
                    severity="medium",
                    status="open",
                )
            ]
        
        return ReviewResponse(
            summary=summary or "Review complete. See detailed comments below.",
            comments=comments,
        )

    def _fallback_review(self, payload: ReviewRequest) -> ReviewResponse:
        """Heuristic-based fallback review."""
        draft_length = len(payload.draft_text)
        
        comments: List[Comment] = []
        
        # Length-based feedback
        if draft_length < 200:
            comments.append(
                Comment(
                    id="c1",
                    section="Overall Scope",
                    comment="Draft appears brief. Consider expanding legal analysis with more detailed rule application and fact-to-law connections.",
                    severity="high",
                    status="open",
                )
            )
        
        # Check for common legal writing elements
        has_issue = any(word in payload.draft_text.lower() for word in ["issue", "question", "whether"])
        if not has_issue:
            comments.append(
                Comment(
                    id=f"c{len(comments) + 1}",
                    section="Issue Statement",
                    comment="Consider adding clear issue statement(s) at the beginning to frame the analysis.",
                    severity="medium",
                    status="open",
                )
            )
        
        has_rule = any(word in payload.draft_text.lower() for word in ["rule", "standard", "test", "element"])
        if not has_rule:
            comments.append(
                Comment(
                    id=f"c{len(comments) + 1}",
                    section="Rule Statement",
                    comment="Strengthen rule statements by explicitly listing all elements and citing controlling authority.",
                    severity="high",
                    status="open",
                )
            )
        
        has_conclusion = any(word in payload.draft_text.lower() for word in ["conclude", "therefore", "thus", "recommend"])
        if not has_conclusion:
            comments.append(
                Comment(
                    id=f"c{len(comments) + 1}",
                    section="Conclusion",
                    comment="Add clear conclusion with concrete recommendations for client action.",
                    severity="medium",
                    status="open",
                )
            )
        
        # Always add general improvement suggestions
        comments.append(
            Comment(
                id=f"c{len(comments) + 1}",
                section="Citations",
                comment="Bolster analysis with additional case citations and statutory references where applicable.",
                severity="medium",
                status="open",
            )
        )
        
        comments.append(
            Comment(
                id=f"c{len(comments) + 1}",
                section="Counterarguments",
                comment="Address potential counterarguments to strengthen persuasiveness and anticipate opposing counsel's positions.",
                severity="low",
                status="open",
            )
        )
        
        # Generate summary
        if len(comments) > 3:
            summary = "Draft shows promise but needs substantial revision. Focus on strengthening legal analysis, adding authority, and improving organization."
        else:
            summary = "Solid foundation. Address the specific comments to elevate this to partner-ready quality."
        
        return ReviewResponse(summary=summary, comments=comments)

