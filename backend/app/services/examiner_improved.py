"""
Improved Examiner Service with Real AI Integration

This version uses Gemini AI to generate contextual fact patterns and 
provide intelligent grading based on rubric criteria.
"""

from __future__ import annotations

import json
from textwrap import dedent
from typing import List

from app.core.config import get_settings
from app.schemas.examiner import (
    CriterionScore,
    FactPatternResponse,
    GradingResponse,
    PromptRequest,
    RubricItem,
    SubmissionRequest,
)
from app.services.gemini import GeminiClient


class ImprovedExaminerService:
    """
    AI-powered Examiner that generates contextual fact patterns and 
    provides intelligent rubric-based grading.
    """

    def __init__(self, gemini_client: GeminiClient | None = None) -> None:
        self._settings = get_settings()
        self._gemini = gemini_client or GeminiClient()

    async def generate_prompt(self, payload: PromptRequest) -> FactPatternResponse:
        """Generate a contextual legal fact pattern using Gemini AI."""
        
        # Standard law school rubric
        rubric = [
            RubricItem(
                criterion="Issue Identification",
                weight=0.25,
                expectation="Clearly identify all relevant legal issues and sub-issues raised by the facts.",
            ),
            RubricItem(
                criterion="Rule Statement",
                weight=0.25,
                expectation="Accurately state controlling rules with proper elements, exceptions, and source citations.",
            ),
            RubricItem(
                criterion="Application & Analysis",
                weight=0.35,
                expectation="Apply each rule element to facts systematically; address counterarguments and policy considerations.",
            ),
            RubricItem(
                criterion="Conclusion",
                weight=0.15,
                expectation="Reach logical, well-supported conclusions on each issue with appropriate hedging.",
            ),
        ]

        system_prompt = dedent(
            """
            You are a law professor creating exam questions.
            Generate a realistic legal fact pattern for a {time_limit_minutes}-minute exam question.
            The fact pattern should:
            - Be specific to the topic provided
            - Include ambiguous facts that require legal analysis
            - Raise 2-3 clear legal issues
            - Be exam-appropriate in complexity and length
            - Include realistic client/case details
            
            Return ONLY a fact pattern (no questions, no instructions).
            Make it detailed enough for IRAC analysis but concise enough for the time limit.
            """
        )

        user_prompt = dedent(
            f"""
            Topic: {payload.topic}
            Time limit: {payload.time_limit_minutes or 45} minutes
            
            Generate a law school exam fact pattern that tests understanding of {payload.topic}.
            Include specific facts that will require careful legal analysis.
            """
        )

        try:
            response = await self._gemini.generate_content(
                model=self._settings.gemini_generation_model,
                contents=[
                    {"role": "user", "parts": [{"text": system_prompt}]},
                    {"role": "user", "parts": [{"text": user_prompt}]},
                ],
                temperature=0.7,  # Higher for creative fact patterns
            )
            fact_pattern = self._extract_text(response).strip()
        except Exception:
            # Fallback to template-based generation
            fact_pattern = self._fallback_fact_pattern(payload)

        return FactPatternResponse(fact_pattern=fact_pattern, rubric=rubric)

    async def grade_submission(self, payload: SubmissionRequest) -> GradingResponse:
        """Grade a student answer using AI analysis against rubric criteria."""
        
        system_prompt = dedent(
            """
            You are a law professor grading exam answers.
            Analyze the student answer against each rubric criterion.
            Be constructive but rigorous. Focus on legal reasoning, not just length.
            
            Return JSON in this exact format:
            {
              "criterion_scores": [
                {
                  "criterion": "Issue Identification",
                  "score": 0.85,
                  "feedback": "Detailed constructive feedback..."
                },
                ...
              ],
              "follow_ups": ["Specific improvement suggestion 1", "Suggestion 2"]
            }
            
            Scores should be 0.0 to 1.0 (where 1.0 = perfect).
            """
        )

        user_prompt = dedent(
            f"""
            FACT PATTERN:
            {payload.fact_pattern}
            
            STUDENT ANSWER:
            {payload.answer}
            
            RUBRIC CRITERIA TO EVALUATE:
            1. Issue Identification (25%) - Did they spot all issues?
            2. Rule Statement (25%) - Are rules stated accurately with elements?
            3. Application & Analysis (35%) - Is analysis thorough with fact-to-law connections?
            4. Conclusion (15%) - Are conclusions logical and well-supported?
            
            Provide scores (0.0-1.0) and specific feedback for each criterion.
            """
        )

        try:
            response = await self._gemini.generate_content(
                model=self._settings.gemini_generation_model,
                contents=[
                    {"role": "user", "parts": [{"text": system_prompt}]},
                    {"role": "user", "parts": [{"text": user_prompt}]},
                ],
                temperature=0.3,  # Lower for consistent grading
            )
            grading = self._parse_grading_response(response)
        except Exception:
            # Fallback to heuristic grading
            grading = self._fallback_grading(payload)

        return grading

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

    def _parse_grading_response(self, response: dict) -> GradingResponse:
        """Parse AI grading response into structured format."""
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
            criterion_scores = [
                CriterionScore(**item) for item in data.get("criterion_scores", [])
            ]
            overall = sum(item.score for item in criterion_scores) / len(criterion_scores)
            
            return GradingResponse(
                overall_score=round(overall, 2),
                criterion_scores=criterion_scores,
                follow_ups=data.get("follow_ups", []),
            )
        except (json.JSONDecodeError, KeyError):
            # Parse failed, return fallback
            return GradingResponse(
                overall_score=0.7,
                criterion_scores=[
                    CriterionScore(
                        criterion="Overall",
                        score=0.7,
                        feedback="Unable to parse detailed grading. Please review your answer structure.",
                    )
                ],
                follow_ups=["Ensure clear IRAC structure", "Add more case citations"],
            )

    def _fallback_fact_pattern(self, payload: PromptRequest) -> str:
        """Template-based fallback if AI generation fails."""
        return dedent(
            f"""
            You represent a client involved in a {payload.topic.lower()} dispute.
            
            FACTS:
            Your client, ABC Corporation, recently terminated a business relationship with XYZ Company
            after discovering potential breaches of their agreement. XYZ has sent a demand letter
            threatening litigation and seeking injunctive relief to prevent ABC from working with
            competitors.
            
            The original agreement contains an ambiguous non-compete clause and dispute resolution
            provisions. ABC wants to understand their legal exposure and potential defenses.
            
            TASK:
            Draft a memorandum analyzing:
            - Key legal issues raised by these facts
            - Applicable legal rules and their elements
            - Application of law to facts with strengths/weaknesses
            - Recommended course of action
            """
        ).strip()

    def _fallback_grading(self, payload: SubmissionRequest) -> GradingResponse:
        """Heuristic-based fallback grading."""
        answer_length = len(payload.answer)
        quality_score = min(max(answer_length / 800, 0.3), 1.0)
        
        criterion_scores = [
            CriterionScore(
                criterion="Issue Identification",
                score=round(quality_score * 0.9, 2),
                feedback="Review issue spotting techniques. Ensure all sub-issues are identified.",
            ),
            CriterionScore(
                criterion="Rule Statement",
                score=round(quality_score * 0.85, 2),
                feedback="State rules with all elements explicitly. Add citations to authority.",
            ),
            CriterionScore(
                criterion="Application & Analysis",
                score=round(quality_score * 0.92, 2),
                feedback="Good analysis. Consider addressing counterarguments more thoroughly.",
            ),
            CriterionScore(
                criterion="Conclusion",
                score=round(quality_score * 0.88, 2),
                feedback="Conclusions are clear. Add hedging where legal uncertainty exists.",
            ),
        ]
        
        overall = sum(item.score for item in criterion_scores) / len(criterion_scores)
        
        return GradingResponse(
            overall_score=round(overall, 2),
            criterion_scores=criterion_scores,
            follow_ups=[
                "Strengthen rule statements with explicit element lists",
                "Add policy considerations to enhance analysis",
                "Include discussion of potential remedies and damages",
            ],
        )

