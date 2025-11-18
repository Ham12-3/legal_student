from __future__ import annotations

from typing import List, Optional

from pgvector.sqlalchemy import Vector
from sqlalchemy import Column
from sqlalchemy.orm import relationship
from sqlmodel import Field, Relationship, SQLModel


class Document(SQLModel, table=True):
    """
    A source document such as a case, statute, or textbook chapter.

    This model is intentionally minimal; additional metadata can be
    added later (course, firm, confidentiality tier, etc.).
    """

    id: Optional[int] = Field(default=None, primary_key=True)
    external_id: str = Field(index=True)
    title: str
    source: str = Field(
        default="unknown",
        description="Where the document came from, e.g. 'sample', 'upload', 'case-law-db'.",
    )
    jurisdiction: Optional[str] = Field(default=None, index=True)
    topic: Optional[str] = Field(default=None, index=True)

    chunks: List["DocumentChunk"] = Relationship(
        sa_relationship=relationship(
            "DocumentChunk",
            back_populates="document",
        )
    )


class DocumentChunk(SQLModel, table=True):
    """
    A semantically meaningful chunk (often a paragraph) with an embedding.
    """

    id: Optional[int] = Field(default=None, primary_key=True)
    document_id: int = Field(foreign_key="document.id", index=True)
    paragraph_id: str = Field(index=True)
    text: str
    embedding: List[float] = Field(
        sa_column=Column(Vector(dim=768)),  # text-embedding-004 default dimension
        description="Vector embedding used for pgvector similarity search.",
    )

    document: Optional["Document"] = Relationship(
        sa_relationship=relationship(
            "Document",
            back_populates="chunks",
        )
    )
