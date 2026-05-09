# SaaS DB

CLI-first startup pattern research pipeline.

## Setup

```bash
python3 -m pip install -r requirements.txt
cp .env.example .env
```

Add `OPENAI_API_KEY` to `.env`. The `.env` file is ignored by git.

## CLI

Discover candidate products:

```bash
python3 -m saas_db_cli discover --query "small team fast revenue SaaS products" --count 5
```

Research candidates into case studies:

```bash
python3 -m saas_db_cli research --candidates data/candidates.json --count 5 --sources 3
```

Validate generated case studies:

```bash
python3 -m saas_db_cli validate --products data/products.json --min-sources 3
```

List generated products:

```bash
python3 -m saas_db_cli list --products data/products.json
```
