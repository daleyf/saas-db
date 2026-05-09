from __future__ import annotations

from pathlib import Path

from .json_utils import read_json, write_json
from .normalization import normalize_product
from .openai_client import run_research_prompt
from .prompts import discover_prompt, research_prompt
from .validation import validate_products


def discover_candidates(query: str, count: int, out_path: Path) -> None:
    result = run_research_prompt(discover_prompt(query=query, count=count))
    candidates = result.get("candidates")
    if not isinstance(candidates, list) or not candidates:
        raise ValueError("Discovery response did not include candidates.")

    result["candidates"] = candidates[:count]
    write_json(out_path, result)
    print(f"Wrote {len(result['candidates'])} candidates to {out_path}")


def research_products(
    candidates_path: Path,
    count: int,
    min_sources: int,
    out_path: Path,
    force: bool = False,
    retries: int = 2,
) -> None:
    candidate_data = read_json(candidates_path)
    candidates = candidate_data.get("candidates")
    if not isinstance(candidates, list) or not candidates:
        raise ValueError(f"No candidates found in {candidates_path}")

    selected = candidates[:count]
    existing_products: list[dict] = []
    if out_path.exists():
        existing_data = read_json(out_path)
        existing_products = existing_data.get("products", [])
        if not isinstance(existing_products, list):
            existing_products = []

    products_by_slug = {
        product.get("slug"): product
        for product in existing_products
        if isinstance(product, dict) and product.get("slug")
    }

    for index, candidate in enumerate(selected, start=1):
        slug = candidate.get("slug")
        name = candidate.get("name", slug or f"candidate {index}")
        if slug in products_by_slug and not force:
            print(f"Skipping {index}/{len(selected)}: {name} already exists.")
            continue

        print(f"Researching {index}/{len(selected)}: {name}", flush=True)

        product = None
        issues: list[str] = []
        for attempt in range(1, retries + 2):
            result = run_research_prompt(
                research_prompt(candidates=[candidate], count=1, min_sources=min_sources)
            )
            product_list = result.get("products")
            if not isinstance(product_list, list) or len(product_list) != 1:
                issues = [f"{name}: research response did not include exactly one product."]
            else:
                product = normalize_product(product_list[0])
                issues = validate_products({"products": [product]}, min_sources=min_sources)

            if not issues:
                break

            if attempt <= retries:
                print(
                    f"Retrying {name}; validation issue: {issues[0]}",
                    flush=True,
                )

        if product is None or issues:
            formatted = "\n".join(f"- {issue}" for issue in issues)
            raise ValueError(f"{name}: generated product failed validation:\n{formatted}")

        products_by_slug[product["slug"]] = product
        write_json(out_path, {"products": list(products_by_slug.values())})
        print(
            f"Saved {product['name']} with {len(product.get('sources', []))} sources.",
            flush=True,
        )

    payload = read_json(out_path)
    issues = validate_products(payload, min_sources=min_sources)
    if issues:
        formatted = "\n".join(f"- {issue}" for issue in issues)
        raise ValueError(f"Saved products failed validation:\n{formatted}")

    print(f"Wrote {len(payload['products'])} products to {out_path}")


def list_products(products_path: Path) -> None:
    data = read_json(products_path)
    products = data.get("products", [])
    if not products:
        print("No products found.")
        return

    for product in products:
        name = product.get("name", "Unknown")
        category = product.get("category", "Unknown")
        sources = len(product.get("sources", []))
        print(f"- {name} ({category}) — {sources} sources")
