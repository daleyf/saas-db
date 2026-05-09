from __future__ import annotations

import json


def discover_prompt(query: str, count: int) -> str:
    return f"""
You are a startup research scout for a product called Startup Pattern Database.

Find {count} real products that match this theme:
{query}

Prefer products that:
- were built by small teams or started small,
- had fast user or revenue traction,
- teach a repeatable product/distribution pattern,
- are useful inspiration for indie hackers, AI builders, CS students, or solo founders.

Avoid scams, dropshipping schemes, vague newsletters, and products without credible public sources.

Use web search. Return JSON only.

Schema:
{{
  "query": "string",
  "candidates": [
    {{
      "name": "string",
      "slug": "kebab-case-string",
      "one_line_description": "string",
      "why_candidate": "string",
      "likely_category": "string",
      "likely_patterns": ["string"],
      "search_queries": ["string"]
    }}
  ]
}}
"""


def research_prompt(candidates: list[dict], count: int, min_sources: int) -> str:
    selected = candidates[:count]
    return f"""
You are a careful startup research analyst. Be concise and practical.

Research these candidate products and create concise case studies for Startup Pattern Database.

Candidate products:
{json.dumps(selected, indent=2)}

Rules:
- Use web search.
- Return JSON only.
- Create exactly {len(selected)} products.
- Include {min_sources}-5 credible sources per product.
- Do not invent revenue, traction, founder names, dates, or pricing.
- Label every uncertain claim in confidence_notes.
- Revenue or traction can only be confirmed if a reliable source supports it.
- If a fact is unknown, use null or "Unknown".
- Write for builders who want repeatable patterns, not generic inspiration.
- Keep each long text field to 1-3 sentences.
- The product object must include a non-empty "sources" array.
- The case_study object must include a non-empty "confidence_notes" string.

Allowed confidence levels:
- confirmed
- claimed_by_founder
- estimated
- unknown

Return this exact shape:
{{
  "products": [
    {{
      "slug": "kebab-case-string",
      "name": "string",
      "one_line_description": "string",
      "website_url": "https://...",
      "logo_url": null,
      "category": "string",
      "is_ai_product": true,
      "business_model": "string",
      "revenue_model": "string",
      "pricing_summary": "string",
      "founder_count": 1,
      "founded_year": 2023,
      "time_to_mvp": "string or Unknown",
      "traction_summary": "string",
      "confidence_score": 1,
      "founders": [
        {{
          "name": "string",
          "twitter_url": null,
          "linkedin_url": null,
          "personal_site_url": null
        }}
      ],
      "tags": [
        {{
          "name": "string",
          "type": "category|distribution|revenue|product_pattern|founder_pattern|market|risk"
        }}
      ],
      "case_study": {{
        "customer_pain": "string",
        "killer_feature": "string",
        "why_now": "string",
        "how_it_got_users": "string",
        "distribution_strategy": "string",
        "revenue_model_detail": "string",
        "timeline": "string",
        "what_made_it_spread": "string",
        "what_builders_can_copy": "string",
        "what_to_avoid": "string",
        "buildable_idea": "string",
        "suggested_mvp": "string",
        "four_week_launch_plan": "string",
        "confidence_notes": "string"
      }},
      "sources": [
        {{
          "title": "string",
          "url": "https://...",
          "source_type": "official_site|pricing|founder_post|interview|product_hunt|news|docs|other",
          "publication": "string or null",
          "published_at": "YYYY-MM-DD or null",
          "notes": "string",
          "confidence_level": "confirmed|claimed_by_founder|estimated|unknown"
        }}
      ]
    }}
  ]
}}
"""
