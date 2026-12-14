# Pokédex

Next.js 16 App Router, JavaScript/JSX and SCSS Modules.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Client component

`CatchButton` uses `useState` and `onClick`, so it requires the `"use client"` directive. Each button has its own local state.

## Images

The eight PNG sprites are stored locally in `public/pokemon`. The original source is `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/<id>.png`.

## Checks

- Eight cards with colored types and unique keys.
- Click a card to open `/pokemon/<id>` and use the back link.
- Click the catch button twice to toggle its state without navigation.
- Change `useJSX` in `app/page.jsx` to compare both heading implementations.
- An unknown ID displays a 404 page.
