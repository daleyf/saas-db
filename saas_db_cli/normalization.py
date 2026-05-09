from __future__ import annotations

import re
from typing import Any


def normalize_product(product: dict[str, Any]) -> dict[str, Any]:
    normalized = dict(product)
    if isinstance(normalized.get("slug"), str):
        normalized["slug"] = _slugify(normalized["slug"])
    elif isinstance(normalized.get("name"), str):
        normalized["slug"] = _slugify(normalized["name"])

    normalized["confidence_score"] = _score(normalized.get("confidence_score"))

    tags = normalized.get("tags")
    if isinstance(tags, list):
        normalized["tags"] = [_normalize_tag(tag) for tag in tags]

    sources = normalized.get("sources")
    if isinstance(sources, list):
        normalized["sources"] = [_normalize_source(source) for source in sources]

    return normalized


def _normalize_tag(tag: Any) -> Any:
    if not isinstance(tag, dict):
        return tag
    normalized = dict(tag)
    tag_type = normalized.get("type")
    if isinstance(tag_type, str):
        normalized["type"] = tag_type.strip().lower().replace("-", "_").replace(" ", "_")
    return normalized


def _normalize_source(source: Any) -> Any:
    if not isinstance(source, dict):
        return source
    normalized = dict(source)
    confidence = normalized.get("confidence_level")
    if isinstance(confidence, str):
        normalized["confidence_level"] = (
            confidence.strip().lower().replace("-", "_").replace(" ", "_")
        )
    return normalized


def _score(value: Any) -> int:
    if isinstance(value, bool):
        return 1
    if isinstance(value, (int, float)):
        return max(1, min(100, round(value)))
    if isinstance(value, str):
        match = re.search(r"\d+(\.\d+)?", value)
        if match:
            return _score(float(match.group(0)))
    return 1


def _slugify(value: str) -> str:
    slug = value.strip().lower()
    slug = re.sub(r"[^a-z0-9]+", "-", slug)
    slug = re.sub(r"-+", "-", slug).strip("-")
    return slug
