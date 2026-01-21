# SmartBay — Monitoring Dashboard

>A lightweight React dashboard for real-time monitoring and control of SmartBay charging bays.

![Demo Screenshot](./docs/image.png)

This project provides a visual interface that shows bay status, realtime power consumption, historical data, and system-level metrics. It connects to a backend via REST and a WebSocket feed for live updates.

## Key features

- Real-time bay updates over WebSocket
- REST calls for initial data and control actions
- Live power chart and per-bay energy accounting
- Responsive UI built with React + Vite and Material UI
- Recharts used for visualizations

## Tech stack

- React 18 (Vite)
- Material UI (MUI)
- Recharts for charts
- WebSocket + REST for live data and control

## Quick start

Prerequisites:

- Node.js (>=16) and npm

Install and run the dev server:

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

Available scripts (from `package.json`):

- `dev` — start Vite dev server
- `build` — build production app
- `preview` — preview production build
- `lint` — run ESLint

## Backend / API

The frontend expects a backend providing:

- REST endpoint to fetch bay metadata: `GET http://127.0.0.1:8000/bays`
- REST endpoint to control a bay: `POST http://127.0.0.1:8000/bays/:id/control`
- WebSocket feed for live updates: `ws://127.0.0.1:8000/ws/bays`

The base URL is configured in `src/api.jsx` (variable `API_BASE`). If your backend runs elsewhere, update that file accordingly.

## Project structure (selected)

- `src/main.jsx` — app entry, React Router setup
- `src/App.jsx` — top-level layout and routes (Dashboard, LivePower, History)
- `src/api.jsx` — REST helpers + WebSocket connection and subscription helpers
- `src/context/BayProvider.jsx` — React context that holds bay data, history, and weather
- `src/pages/Dashboard.jsx` — main dashboard page (cards and overview)
- `src/components/` — UI components (Sidebar, RealtimePowerChart, Energy cards, etc.)

Important components:

- `Sidebar.jsx` — navigation
- `RealtimePowerChart.jsx` — live power line chart (uses Recharts)
- `BayProvider.jsx` — computes energy accumulation and feeds components

## How it works (brief)

1. On startup the app loads bay metadata via REST (`fetchBays`).
2. The app opens a WebSocket (`/ws/bays`) and subscribes to messages. Incoming messages update bay state and append a small history buffer.
3. Energy accumulation is computed in `BayProvider` using the time delta between messages.
4. UI components consume the `BayContext` to render dashboards, charts, and controls.

## Configuration & environment

- Edit `src/api.jsx` to point `API_BASE` to your backend.
- WebSocket endpoint is hardcoded to the same host in `src/api.jsx` — change if needed.

## Contributing

1. Fork the repo and create a branch for your feature/fix.
2. Follow the existing code style (ESLint configured). Run `npm run lint` before submitting PRs.
3. Open a PR describing your changes.

## Troubleshooting

- If the dashboard shows no data, ensure the backend REST endpoint is reachable and the WebSocket is running at the configured URL.
- Check the browser console for WebSocket or fetch errors.

## License

This repository does not include a license file. If you intend to publish this project, add a `LICENSE` file (e.g. MIT) and update this section.

---

If you'd like, I can also add a short `CONTRIBUTING.md`, a default `LICENSE`, or wire an environment variable mechanism for the API base URL.

