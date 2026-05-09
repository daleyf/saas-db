from __future__ import annotations

import argparse
import sys
from pathlib import Path

from .pipeline import discover_candidates, list_products, research_products
from .validation import validate_products_file


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        prog="saas-db",
        description="Research and validate startup/product pattern case studies.",
    )
    subparsers = parser.add_subparsers(dest="command", required=True)

    discover = subparsers.add_parser("discover", help="Find candidate products to research.")
    discover.add_argument(
        "--query",
        default="small team fast revenue SaaS products indie hackers AI builders developer tools",
        help="Research theme for product discovery.",
    )
    discover.add_argument("--count", type=int, default=5, help="Number of candidates to find.")
    discover.add_argument(
        "--out",
        type=Path,
        default=Path("data/candidates.json"),
        help="Where to write candidate JSON.",
    )

    research = subparsers.add_parser("research", help="Turn candidates into sourced case studies.")
    research.add_argument(
        "--candidates",
        type=Path,
        default=Path("data/candidates.json"),
        help="Candidate JSON from the discover command.",
    )
    research.add_argument("--count", type=int, default=5, help="Number of candidates to research.")
    research.add_argument(
        "--sources",
        type=int,
        default=3,
        help="Minimum target source count per product.",
    )
    research.add_argument(
        "--out",
        type=Path,
        default=Path("data/products.json"),
        help="Where to write product case study JSON.",
    )
    research.add_argument(
        "--force",
        action="store_true",
        help="Re-research products that already exist in the output file.",
    )
    research.add_argument(
        "--retries",
        type=int,
        default=2,
        help="Validation retries per product before failing.",
    )

    validate = subparsers.add_parser("validate", help="Validate generated product case studies.")
    validate.add_argument(
        "--products",
        type=Path,
        default=Path("data/products.json"),
        help="Product case study JSON to validate.",
    )
    validate.add_argument("--min-sources", type=int, default=3)

    list_cmd = subparsers.add_parser("list", help="List generated products.")
    list_cmd.add_argument(
        "--products",
        type=Path,
        default=Path("data/products.json"),
        help="Product case study JSON to list.",
    )

    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)

    try:
        if args.command == "discover":
            discover_candidates(query=args.query, count=args.count, out_path=args.out)
        elif args.command == "research":
            research_products(
                candidates_path=args.candidates,
                count=args.count,
                min_sources=args.sources,
                out_path=args.out,
                force=args.force,
                retries=args.retries,
            )
        elif args.command == "validate":
            validate_products_file(args.products, min_sources=args.min_sources)
        elif args.command == "list":
            list_products(args.products)
        else:
            raise ValueError(f"Unknown command: {args.command}")
    except Exception as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
