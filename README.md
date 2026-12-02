# Marena — Coastal Dining

A demo website for a fictional upscale San Diego restaurant, built with React, TypeScript, Vite, Tailwind CSS, and GSAP with ScrollTrigger.

## Features

- Animated entrance, scroll reveals, parallax, and desktop horizontal storytelling
- Responsive navigation and interactive seasonal menu
- Demo reservation form; no real bookings and no data sent externally
- Generated restaurant and food photography
- Reduced-motion support and keyboard-friendly controls

## Run locally

Use Node.js 24 and pnpm. From the repository root:

```sh
pnpm install
PORT=3000 BASE_PATH=/ pnpm --filter @workspace/marena run dev
```

## Build

```sh
PORT=3000 BASE_PATH=/ pnpm --filter @workspace/marena run build
```

Static files are generated in `artifacts/marena/dist/public`. Configure your static host to serve `index.html` for application routes.

The site lives in `artifacts/marena`. Shared workspace packages and the original API scaffold are included to preserve dependency resolution; this restaurant demo does not require a backend, database, or credentials.

This is a fictional restaurant demonstration, not a real business or reservation service.
