from __future__ import annotations

from typing import Any, Dict, List, Optional

import httpx
from fastapi import HTTPException, status

from app.core.config import get_settings

GEMINI_BASE_URL = "https://generativelanguage.googleapis.com/v1beta"


class GeminiClient:
    """Thin wrapper for Gemini REST endpoints used by the agents."""

    def __init__(
        self,
        api_key: Optional[str] = None,
        *,
        base_url: str = GEMINI_BASE_URL,
        timeout: float = 30.0,
    ) -> None:
        settings = get_settings()
        self.api_key = api_key or settings.gemini_api_key
        self.base_url = base_url.rstrip("/")
        self.timeout = timeout

    def _build_url(self, path: str) -> str:
        return f"{self.base_url}/{path.lstrip('/')}"

    async def generate_content(
        self,
        *,
        model: str,
        contents: List[Dict[str, Any]],
        temperature: float = 0.3,
    ) -> Dict[str, Any]:
        """Call `models.generateContent` endpoint."""
        params = {"key": self.api_key}
        payload = {
            "contents": contents,
            "generationConfig": {"temperature": temperature},
        }
        url = self._build_url(f"models/{model}:generateContent")
        async with httpx.AsyncClient(timeout=self.timeout) as client:
            response = await client.post(url, params=params, json=payload)
        if response.status_code >= 400:
            raise HTTPException(
                status_code=status.HTTP_502_BAD_GATEWAY,
                detail={
                    "message": "Gemini request failed",
                    "status_code": response.status_code,
                    "payload": response.json(),
                },
            )
        return response.json()

    async def embed_text(
        self,
        *,
        model: str,
        text: str,
    ) -> List[float]:
        """
        Call `models.embedContent` to obtain a single embedding vector.

        This is intentionally simple and can be swapped for batch requests later.
        """
        params = {"key": self.api_key}
        payload: Dict[str, Any] = {
            "content": {"parts": [{"text": text}]},
        }
        url = self._build_url(f"models/{model}:embedContent")
        async with httpx.AsyncClient(timeout=self.timeout) as client:
            response = await client.post(url, params=params, json=payload)
        if response.status_code >= 400:
            raise HTTPException(
                status_code=status.HTTP_502_BAD_GATEWAY,
                detail={
                    "message": "Gemini embedding request failed",
                    "status_code": response.status_code,
                    "payload": response.json(),
                },
            )
        data = response.json()
        # Response shape: { "embedding": { "values": [...] } }
        embedding = data.get("embedding", {})
        values = embedding.get("values")
        if not isinstance(values, list):
            raise HTTPException(
                status_code=status.HTTP_502_BAD_GATEWAY,
                detail={"message": "Invalid embedding response from Gemini"},
            )
        return [float(v) for v in values]
