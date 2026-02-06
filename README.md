# Nocturnal Labs — Trading Dashboards

Interactive dashboards for NEAR Intents market making analytics.

## Dashboards

- **`/`** — LP Filled Quotes Dashboard (18,935 trades, Jan 24 – Feb 6, 2026)
- **`/explorer`** — NEAR Intents Explorer Dashboard (60 days, Dec 8 – Feb 6)

Both dashboards include 1D / 1W / 1M / ALL time filters and full directional BTC buy/sell tracking.

## Deploy to Vercel

```bash
# 1. Push to GitHub
git init
git add .
git commit -m "Nocturnal Labs dashboards"
git remote add origin https://github.com/YOUR_USERNAME/nocturnal-dashboards.git
git push -u origin main

# 2. Go to vercel.com → New Project → Import your repo → Deploy
```

That's it. Vercel auto-detects Vite and handles the rest.

## Local Development

```bash
npm install
npm run dev
```

## Stack

- React 18 + Vite 5
- Recharts for visualizations
- React Router for navigation
- IBM Plex Mono typography
