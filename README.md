# 🐾 PawHaven — Pet Store

A polished, responsive pet-store storefront built with **React**, **TypeScript**, **Vite** and **Ant Design**.

![PawHaven desktop preview](docs/preview.png)

## Features

- **Curated pet catalog** — 14 listings across dogs, cats, birds, fish and small pets, with photos, ratings, badges, traits and adoption fees.
- **Search, filter and sort** — filter by species with an Ant Design `Segmented` control, search by name/breed, and sort by price or rating.
- **Quick-view modal** — full pet profile with health perks, traits and one-click add to cart.
- **Cart drawer** — quantity controls, remove/clear, live subtotal, delivery fee and a free-delivery progress meter.
- **Demo checkout** — validated Ant Design form, order confirmation screen and generated order number. No payment is taken.
- **Dark mode** — Ant Design theme algorithm plus a matching custom palette, remembered in `localStorage`.
- **Persistent cart** — cart contents survive refreshes.
- **Responsive layout** — tuned for desktop, tablet and mobile, with reduced-motion support.

![PawHaven mobile preview](docs/preview-mobile.png)

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | [Ant Design 6](https://ant.design/) + `@ant-design/icons` |
| Framework | React 19 + TypeScript |
| Build | Vite 8 |
| Linting | Oxlint |
| Runtime / package manager | Bun |

## Getting started

```bash
bun install
bun run dev
```

Open the printed local URL (Vite defaults to `http://localhost:5173`).

### Scripts

| Command | Description |
| --- | --- |
| `bun run dev` | Start the Vite dev server |
| `bun run build` | Type-check and create a production build in `dist/` |
| `bun run preview` | Preview the production build locally |
| `bun run lint` | Run Oxlint |

## Project structure

```text
src/
├── components/
│   ├── Header.tsx          # Sticky nav, theme toggle, cart button
│   ├── Hero.tsx            # Landing hero with social proof
│   ├── PetCard.tsx         # Catalog card
│   ├── PetDetailModal.tsx  # Quick-view profile
│   ├── CartDrawer.tsx      # Cart + checkout flow
│   ├── Newsletter.tsx      # Email capture band
│   └── Footer.tsx
├── data/pets.ts            # Catalog data and types
├── App.tsx                 # Theme, filtering, cart state, layout
├── App.css                 # Design tokens and component styling
└── index.css               # Base styles and fonts
```

## Notes

- Pet photography comes from [Unsplash](https://unsplash.com/). Images load from the Unsplash CDN, so an internet connection is needed for photos.
- Checkout is a front-end demo: it validates the form, clears the cart and shows a confirmation, but never charges a card.
- Cart and theme preferences are stored locally in the browser.

---

Built with care for pets and their people.
