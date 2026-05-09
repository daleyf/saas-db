from __future__ import annotations

from openai import OpenAI

from .config import load_settings
from .json_utils import parse_json_object


def run_research_prompt(prompt: str) -> dict:
    settings = load_settings()
    client = OpenAI(api_key=settings.openai_api_key, timeout=settings.openai_timeout_seconds)
    response = client.responses.create(
        model=settings.openai_model,
        input=prompt,
        tools=[{"type": "web_search_preview"}],
    )
    return parse_json_object(response.output_text)
