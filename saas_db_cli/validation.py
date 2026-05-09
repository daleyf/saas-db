from __future__ import annotations

from pathlib import Path
from typing import Any
from urllib.parse import urlparse

from .json_utils import read_json

CONFIDENCE_LEVELS = {"confirmed", "claimed_by_founder", "estimated", "unknown"}
TAG_TYPES = {
    "category",
    "distribution",
    "revenue",
    "product_pattern",
    "founder_pattern",
    "market",
    "risk",
}

REQUIRED_PRODUCT_FIELDS = [
    "slug",
    "name",
    "one_line_description",
    "category",
    "business_model",
    "revenue_model",
    "traction_summary",
    "confidence_score",
    "case_study",
    "sources",
    "tags",
]

REQUIRED_CASE_STUDY_FIELDS = [
    "customer_pain",
    "killer_feature",
    "why_now",
    "how_it_got_users",
    "distribution_strategy",
    "revenue_model_detail",
    "what_made_it_spread",
    "what_builders_can_copy",
    "what_to_avoid",
    "buildable_idea",
    "suggested_mvp",
    "four_week_launch_plan",
    "confidence_notes",
]


def validate_products_file(products_path: Path, min_sources: int) -> None:
    data = read_json(products_path)
    issues = validate_products(data, min_sources=min_sources)
    if issues:
        print("Validation failed:")
        for issue in issues:
            print(f"- {issue}")
        raise SystemExit(1)

    products = data.get("products", [])
    print(f"Validation passed for {len(products)} products.")


def validate_products(data: dict[str, Any], min_sources: int) -> list[str]:
    issues: list[str] = []
    products = data.get("products")
    if not isinstance(products, list) or not products:
        return ["Root object must contain a non-empty products array."]

    seen_slugs: set[str] = set()
    for index, product in enumerate(products):
        label = product.get("name") or f"product[{index}]"
        issues.extend(_validate_product(product, label, min_sources))
        slug = product.get("slug")
        if slug in seen_slugs:
            issues.append(f"{label}: duplicate slug '{slug}'.")
        if isinstance(slug, str):
            seen_slugs.add(slug)

    return issues


def _validate_product(product: dict[str, Any], label: str, min_sources: int) -> list[str]:
    issues: list[str] = []

    for field in REQUIRED_PRODUCT_FIELDS:
        if _empty(product.get(field)):
            issues.append(f"{label}: missing required field '{field}'.")

    slug = product.get("slug")
    if isinstance(slug, str) and (slug.lower() != slug or " " in slug):
        issues.append(f"{label}: slug must be lowercase kebab-case.")

    score = product.get("confidence_score")
    if not isinstance(score, int) or score < 1 or score > 100:
        issues.append(f"{label}: confidence_score must be an integer from 1 to 100.")

    website_url = product.get("website_url")
    if website_url and not _valid_url(website_url):
        issues.append(f"{label}: website_url is not a valid URL.")

    case_study = product.get("case_study")
    if isinstance(case_study, dict):
        for field in REQUIRED_CASE_STUDY_FIELDS:
            if _empty(case_study.get(field)):
                issues.append(f"{label}: case_study missing '{field}'.")
    elif case_study is not None:
        issues.append(f"{label}: case_study must be an object.")

    tags = product.get("tags")
    if isinstance(tags, list):
        if not tags:
            issues.append(f"{label}: at least one tag is required.")
        for tag in tags:
            if not isinstance(tag, dict):
                issues.append(f"{label}: each tag must be an object.")
                continue
            if _empty(tag.get("name")):
                issues.append(f"{label}: tag missing name.")
            tag_type = tag.get("type")
            if tag_type not in TAG_TYPES:
                issues.append(f"{label}: invalid tag type '{tag_type}'.")
    elif tags is not None:
        issues.append(f"{label}: tags must be an array.")

    sources = product.get("sources")
    if isinstance(sources, list):
        if len(sources) < min_sources:
            issues.append(f"{label}: needs at least {min_sources} sources.")
        for source in sources:
            issues.extend(_validate_source(source, label))
    elif sources is not None:
        issues.append(f"{label}: sources must be an array.")

    return issues


def _validate_source(source: Any, label: str) -> list[str]:
    issues: list[str] = []
    if not isinstance(source, dict):
        return [f"{label}: each source must be an object."]

    if _empty(source.get("title")):
        issues.append(f"{label}: source missing title.")
    if not _valid_url(source.get("url")):
        issues.append(f"{label}: source has invalid URL.")
    if source.get("confidence_level") not in CONFIDENCE_LEVELS:
        issues.append(f"{label}: source has invalid confidence_level.")

    return issues


def _empty(value: Any) -> bool:
    return value is None or value == "" or value == [] or value == {}


def _valid_url(value: Any) -> bool:
    if not isinstance(value, str):
        return False
    parsed = urlparse(value)
    return parsed.scheme in {"http", "https"} and bool(parsed.netloc)
