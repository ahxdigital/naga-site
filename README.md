# Naga — Indian & Bangladeshi Takeaway

A branded restaurant ordering website. It's a **reusable JAMstack React front-end**
that pulls **live data from the wotFood API** (shop details, menu, prices and
opening times) and lets customers build a basket. The basket is designed to be
handed over to wotFood's secure checkout.

Because the shop is configurable (see [Configuration](#configuration)), the same
codebase can be re-pointed at a different restaurant without code changes.

## Tech stack

- **React** (with [Vite](https://vite.dev/) for the dev server and build)
- **Vitest** for unit tests
- Plain CSS with brand variables (no UI framework)

## Requirements

- [Node.js](https://nodejs.org/) 18 or newer (includes `npm`)

## Getting started

```bash
# 1. Install the dependencies
npm install

# 2. Start the dev server and view it in your browser
npm run dev
```

`npm run dev` prints a local address (usually <http://localhost:5173>) — open it
in your browser. The page reloads automatically as you edit the code.

## Running the tests

The basket/money logic is covered by unit tests. Run them with:

```bash
npm test
```

This runs the test suite once and reports pass/fail.

## Building for production

```bash
npm run build      # outputs a static site into dist/
npm run preview    # serves the built site locally to check it
```

The result in `dist/` is plain static files, ready to host anywhere (Netlify,
Vercel, GitHub Pages, etc.) — the "static site" part of JAMstack.

## Configuration

Two values are configurable: the API base URL and the shop (company) ID. They
live in [`src/config.js`](src/config.js) with **safe defaults**, so the app runs
with no setup.

To override them (e.g. to point at production or a different shop), copy the
example file and edit it:

```bash
cp .env.example .env
```

| Variable             | What it is                          | Default                      |
| -------------------- | ----------------------------------- | ---------------------------- |
| `VITE_API_BASE_URL`  | Base URL of the wotFood API         | `https://neo.wotfood.co.uk`  |
| `VITE_COMPANY_ID`    | Which shop to load                  | `10`                         |

> `.env` is gitignored (not uploaded). The wotFood staging API used here is
> public and keyless, so these are not secrets — they're kept out of the repo so
> each deployment can target its own shop.

After changing `.env`, restart `npm run dev`.

## Project structure

```
src/
  api.js              Talks to the wotFood API (one function per endpoint)
  config.js           Base URL + company ID (reads .env, falls back to defaults)
  basket.js           Basket logic (pure functions, all money in pence)
  basket.test.js      Unit tests for the basket logic
  menu.js             Display helpers (price formatting, grouping)
  options.js          Groups item-extra-options into pick-one / pick-many groups
  BasketContext.jsx   Shares one basket across the app
  components/         UI sections (TopBar, Hero, FullMenu, Basket, OptionsModal, …)
```

## A note on money

All prices from the API are in **pence** (e.g. `375` = £3.75). The app does every
calculation in pence and only converts to pounds for display, to avoid the
rounding errors that come from doing money maths with decimals.
