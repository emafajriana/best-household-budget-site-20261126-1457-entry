# HomeLedger — The Rivera Household Budget

[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/emafajriana/best-household-budget-site-20261126-1457-entry/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/emafajriana/best-household-budget-site-20261126-1457-entry/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

**HomeLedger** is a household budget site for one family — the Riveras: Maya & Daniel, Sofia (9) and Leo (6). It runs entirely offline in a browser, on desktop and on a phone, from its own static files. Entry for the [make.fun best household budget site bounty](https://make.fun/bounty/best-household-budget-site-20261126-1457).

## What it does

- **Dashboard** — November at a glance: money in, spent, moved to savings, left to spend; where the money went (donut chart); budget pace; bills still to pay; latest transactions.
- **Transactions** — every November transaction with real figures, filterable by category, type and search; add a transaction or delete one (stored on the device only).
- **Budgets** — the monthly plan per category against what was actually spent, with pace bars, over-plan callouts and a way to change any plan.
- **Bills** — all 11 recurring bills with due days, amounts, autopay vs by-hand, and a mark-paid button.
- **Goals** — four savings goals (holiday, emergency cushion, kids' bikes, next car) with progress, deadlines and “needed a month” figures; add money to any goal.
- **Reports** — July to November side by side: spending bars, month-by-month income/spent/saved, November vs the usual month per category, and the household's own tips.

## How it is built

- Static files under `app/` — no build step, no network, no framework. Split into files with one clear job each: `data.js` (seed figures), `store.js` (state + localStorage), `format.js`, `charts.js` (hand-drawn SVG), one `views-*.js` per page, `main.js` (router).
- `main.ts` (Node 22, stdlib only) copies `app/` and `screenshots/` to `/output` and writes `dossier.json` with the vendored `vendor/makefun-frontend.ts`.
- Screenshots in `screenshots/` are real renders of this site in a browser: dashboard, transactions, budgets, and a phone-size dashboard.

## Run it locally

```sh
node serve.ts
# open http://localhost:8080
```

Build the hand-in output:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
