from __future__ import annotations

from dataclasses import dataclass
from html.parser import HTMLParser
from typing import List, Optional

import httpx


@dataclass
class WebResult:
    title: str
    url: str
    snippet: str


class _DuckDuckGoParser(HTMLParser):
    """
    Very small HTML parser for DuckDuckGo HTML results (no API key required).

    This is a best-effort parser and may break if DuckDuckGo changes layout.
    """

    def __init__(self) -> None:
        super().__init__()
        self.in_result = False
        self.in_title = False
        self.current_title = ""
        self.current_url: Optional[str] = None
        self.current_snippet = ""
        self.results: List[WebResult] = []

    def handle_starttag(self, tag: str, attrs) -> None:
        if tag == "a":
            attr_dict = dict(attrs)
            classes = attr_dict.get("class", "")
            class_str = " ".join([classes] if isinstance(classes, str) else classes)
            is_result_link = "result__a" in class_str or "result__title" in class_str
            if is_result_link:
                self.in_result = True
                self.in_title = True
                self.current_title = ""
                self.current_url = attr_dict.get("href")
            elif self.in_result and "href" in attr_dict and not self.current_url:
                self.current_url = attr_dict["href"]
            if self.in_result:
                self.in_title = True

    def handle_endtag(self, tag: str) -> None:
        if tag == "a" and self.in_result and self.in_title:
            self.in_title = False
        if tag == "div" and self.in_result:
            self._flush_result()

    def handle_data(self, data: str) -> None:
        if self.in_result:
            if self.in_title:
                self.current_title += data
            else:
                self.current_snippet += data

    def _flush_result(self) -> None:
        if self.current_title and self.current_url:
            self.results.append(
                WebResult(
                    title=self.current_title.strip(),
                    url=self.current_url,
                    snippet=self.current_snippet.strip(),
                )
            )
        self.in_result = False
        self.in_title = False
        self.current_title = ""
        self.current_url = None
        self.current_snippet = ""


class WebSearchService:
    """
    Free web search via DuckDuckGo HTML endpoint.

    Note: This is best-effort and may be rate limited. For production, swap to a
    dedicated search API with a proper key.
    """

    def __init__(self, *, timeout: float = 10.0) -> None:
        self.timeout = timeout

    async def search(self, query: str, k: int = 5) -> List[WebResult]:
        url = "https://duckduckgo.com/html/"
        params = {"q": query}
        headers = {
            "User-Agent": "Mozilla/5.0 (compatible; legal-student-bot/0.1)",
        }
        async with httpx.AsyncClient(timeout=self.timeout, follow_redirects=True) as client:
            resp = await client.get(url, params=params, headers=headers)
        parser = _DuckDuckGoParser()
        parser.feed(resp.text)
        return parser.results[:k]
