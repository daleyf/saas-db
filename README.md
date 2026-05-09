# SaaS DB

Startup Pattern Database: a CLI-verified research pipeline plus a local Next.js app for browsing startup/product case studies and generating buildable ideas.

## Setup

```bash
python3 -m pip install -r requirements.txt
npm install
cp .env.example .env
```

Add `OPENAI_API_KEY` to `.env`. The `.env` file is ignored by git.

## App

```bash
npm run dev
```

Open `http://localhost:3000`.

Useful checks:

```bash
npm run lint
npm run typecheck
npm run build
```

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
