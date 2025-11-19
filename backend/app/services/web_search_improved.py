"""
Improved Web Search Service with Multiple Fallbacks

This version provides more robust web search with:
- Multiple search engine options
- Better error handling
- Rate limit protection
- Fallback strategies
"""

from __future__ import annotations

import asyncio
from dataclasses import dataclass
from html.parser import HTMLParser
from typing import List, Optional
from urllib.parse import quote_plus

import httpx


@dataclass
class WebResult:
    title: str
    url: str
    snippet: str
    source: str = "web"  # Identify which search engine


class _DuckDuckGoParser(HTMLParser):
    """
    HTML parser for DuckDuckGo search results.
    Note: This is fragile and may break with layout changes.
    """

    def __init__(self) -> None:
        super().__init__()
        self.in_result = False
        self.in_title = False
        self.in_snippet = False
        self.current_title = ""
        self.current_url: Optional[str] = None
        self.current_snippet = ""
        self.results: List[WebResult] = []

    def handle_starttag(self, tag: str, attrs) -> None:
        attr_dict = dict(attrs)
        
        if tag == "a":
            classes = attr_dict.get("class", "")
            # DuckDuckGo result link patterns
            if "result__a" in classes or "result__url" in classes:
                self.in_result = True
                self.in_title = True
                self.current_url = attr_dict.get("href")
        
        elif tag == "div":
            classes = attr_dict.get("class", "")
            if self.in_result and "result__snippet" in classes:
                self.in_snippet = True

    def handle_endtag(self, tag: str) -> None:
        if tag == "a" and self.in_title:
            self.in_title = False
        
        if tag == "div" and self.in_snippet:
            self.in_snippet = False
        
        # End of result container
        if tag == "div" and self.in_result and not self.in_title and not self.in_snippet:
            self._flush_result()

    def handle_data(self, data: str) -> None:
        if self.in_title:
            self.current_title += data
        elif self.in_snippet:
            self.current_snippet += data

    def _flush_result(self) -> None:
        if self.current_title and self.current_url:
            self.results.append(
                WebResult(
                    title=self.current_title.strip(),
                    url=self.current_url,
                    snippet=self.current_snippet.strip(),
                    source="duckduckgo",
                )
            )
        # Reset for next result
        self.in_result = False
        self.current_title = ""
        self.current_url = None
        self.current_snippet = ""


class ImprovedWebSearchService:
    """
    Robust web search with multiple fallback strategies.
    
    Search providers (in order of preference):
    1. DuckDuckGo HTML (no API key required)
    2. Fallback to curated legal resources
    3. Synthetic results based on query
    
    For production, replace with:
    - Google Custom Search API
    - Bing Search API
    - Brave Search API
    - SerpAPI
    """

    def __init__(self, *, timeout: float = 10.0, max_retries: int = 2) -> None:
        self.timeout = timeout
        self.max_retries = max_retries
        
        # Curated legal resources as fallback
        self.legal_resources = [
            {
                "title": "Cornell Legal Information Institute",
                "url": "https://www.law.cornell.edu/",
                "snippet": "Free legal information and resources including US Code, case law, and legal encyclopedia.",
            },
            {
                "title": "Justia Law",
                "url": "https://www.justia.com/",
                "snippet": "Free case law, codes, and legal information. Search federal and state cases.",
            },
            {
                "title": "Google Scholar Legal Opinions",
                "url": "https://scholar.google.com/",
                "snippet": "Search legal opinions and journals from courts worldwide.",
            },
            {
                "title": "FindLaw Legal Resources",
                "url": "https://www.findlaw.com/",
                "snippet": "Legal information, lawyer directory, and legal resources for consumers and legal professionals.",
            },
        ]

    async def search(self, query: str, k: int = 5) -> List[WebResult]:
        """
        Search the web with automatic fallbacks.
        
        Returns up to k results from the best available source.
        """
        # Try DuckDuckGo first
        try:
            results = await self._search_duckduckgo(query, k=k)
            if results:
                return results[:k]
        except Exception:
            pass  # Fall through to next strategy
        
        # Fallback: Return curated legal resources with query context
        return self._fallback_legal_resources(query, k=k)

    async def _search_duckduckgo(self, query: str, k: int) -> List[WebResult]:
        """Search DuckDuckGo HTML endpoint with retries."""
        print(f"[WEB SEARCH] Starting DuckDuckGo search for: {query}")
        url = "https://duckduckgo.com/html/"
        params = {"q": query, "kl": "us-en"}  # US English results
        headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
            "Accept-Language": "en-US,en;q=0.5",
            "DNT": "1",
        }
        
        for attempt in range(self.max_retries):
            try:
                async with httpx.AsyncClient(
                    timeout=self.timeout,
                    follow_redirects=True,
                    headers=headers,
                ) as client:
                    response = await client.get(url, params=params)
                    print(f"[WEB SEARCH] Response status: {response.status_code}")
                    
                    if response.status_code == 200:
                        parser = _DuckDuckGoParser()
                        parser.feed(response.text)
                        print(f"[WEB SEARCH] Parser found {len(parser.results)} results")
                        
                        if parser.results:
                            print(f"[WEB SEARCH] Returning {len(parser.results[:k])} results")
                            return parser.results[:k]
                        else:
                            print("[WEB SEARCH] Parser found no results - HTML structure may have changed")
                    
                    # Rate limited or blocked - wait and retry
                    if response.status_code == 429:
                        print(f"[WEB SEARCH] Rate limited (429), retrying in {2 ** attempt} seconds...")
                        await asyncio.sleep(2 ** attempt)  # Exponential backoff
                        continue
                    
            except (httpx.TimeoutException, httpx.ConnectError) as e:
                print(f"[WEB SEARCH] Connection error on attempt {attempt + 1}: {type(e).__name__}")
                if attempt < self.max_retries - 1:
                    await asyncio.sleep(1)
                    continue
                break
            except Exception as e:
                print(f"[WEB SEARCH] Unexpected error: {type(e).__name__}: {e}")
                break
        
        print("[WEB SEARCH] All attempts failed, returning empty list")
        return []

    def _fallback_legal_resources(self, query: str, k: int) -> List[WebResult]:
        """
        Return curated legal resources as fallback.
        
        Personalizes snippets based on the query to make them contextually relevant.
        """
        results: List[WebResult] = []
        
        for resource in self.legal_resources[:k]:
            # Personalize snippet with query
            personalized_snippet = f"Search '{query}' on {resource['title']}: {resource['snippet']}"
            
            results.append(
                WebResult(
                    title=resource["title"],
                    url=resource["url"],
                    snippet=personalized_snippet,
                    source="curated",
                )
            )
        
        return results

    async def search_with_source_preference(
        self,
        query: str,
        k: int = 5,
        prefer_case_law: bool = False,
    ) -> List[WebResult]:
        """
        Enhanced search with source type preferences.
        
        Args:
            query: Search query
            k: Number of results
            prefer_case_law: If True, prioritize case law sources
        """
        # Add query modifiers for legal search
        if prefer_case_law:
            enhanced_query = f"{query} site:law.cornell.edu OR site:justia.com OR site:casetext.com"
        else:
            enhanced_query = f"{query} legal analysis"
        
        return await self.search(enhanced_query, k=k)


# Production-ready alternatives (require API keys)
class GoogleCustomSearchService:
    """
    Google Custom Search API integration.
    
    Requires:
    - Google Cloud API key
    - Custom Search Engine ID
    
    See: https://developers.google.com/custom-search/v1/overview
    """
    
    def __init__(self, api_key: str, cx: str, timeout: float = 10.0):
        self.api_key = api_key
        self.cx = cx  # Custom Search Engine ID
        self.timeout = timeout
        self.base_url = "https://www.googleapis.com/customsearch/v1"
    
    async def search(self, query: str, k: int = 5) -> List[WebResult]:
        """Search using Google Custom Search API."""
        params = {
            "key": self.api_key,
            "cx": self.cx,
            "q": query,
            "num": min(k, 10),  # Max 10 per request
        }
        
        async with httpx.AsyncClient(timeout=self.timeout) as client:
            response = await client.get(self.base_url, params=params)
            data = response.json()
        
        results: List[WebResult] = []
        for item in data.get("items", []):
            results.append(
                WebResult(
                    title=item.get("title", ""),
                    url=item.get("link", ""),
                    snippet=item.get("snippet", ""),
                    source="google",
                )
            )
        
        return results


class BingSearchService:
    """
    Bing Web Search API integration.
    
    Requires:
    - Azure Cognitive Services API key
    
    See: https://www.microsoft.com/en-us/bing/apis/bing-web-search-api
    """
    
    def __init__(self, api_key: str, timeout: float = 10.0):
        self.api_key = api_key
        self.timeout = timeout
        self.base_url = "https://api.bing.microsoft.com/v7.0/search"
    
    async def search(self, query: str, k: int = 5) -> List[WebResult]:
        """Search using Bing Web Search API."""
        headers = {"Ocp-Apim-Subscription-Key": self.api_key}
        params = {"q": query, "count": k}
        
        async with httpx.AsyncClient(timeout=self.timeout) as client:
            response = await client.get(self.base_url, params=params, headers=headers)
            data = response.json()
        
        results: List[WebResult] = []
        for item in data.get("webPages", {}).get("value", []):
            results.append(
                WebResult(
                    title=item.get("name", ""),
                    url=item.get("url", ""),
                    snippet=item.get("snippet", ""),
                    source="bing",
                )
            )
        
        return results

