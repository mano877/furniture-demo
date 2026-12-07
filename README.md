# Oak & Form (Demo)

A responsive website for a contemporary furniture showroom, built as a portfolio piece by EB Web Studio.

> **This is a demo.** Oak & Form is a fictional brand and all contact details are placeholders. Forms check their fields and show a confirmation, but nothing is sent. There is no backend, login or payment.

## Features

- **Homepage**: three rooms to explore, with hotspots that open the piece pictured. Also expanding room panels, a feature spread and a rail of new pieces.
- **Catalogue**: 30 products. Filter by type, room and price, and sort. Switch between a gallery and a compact index. Filters are kept in the URL.
- **Product pages**: finishes, dimensions, lead time and a "Will it fit?" checker that draws the piece against your wall to scale.
- **Shortlist**: saved in `localStorage`, with finishes, a guide total and a quote request.
- **Workshop and Visit** pages, showroom visit and question forms, and a 404 page.
- Keyboard-friendly menus and dialogs, and motion that respects the visitor's reduced-motion setting.

## Tech stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · React Router 7 · lucide-react · Vitest + Testing Library. Fonts (Familjen Grotesk) are bundled through `@fontsource`.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5183
npm test           # unit and component tests
npm run build      # type-check and production build to dist/
```

## Project structure

```
src/
  config/site.ts   Brand name, navigation and placeholder contact details
  data/            Typed catalogue and helpers
  components/      Reusable UI
  context/         Shared state
  hooks/  lib/     Small helpers
  pages/           One file per route
  test/            Vitest suite
```

## Customising

- **Brand and contact details**: `src/config/site.ts`, plus the title and description in `index.html`. Some page copy also mentions the brand.
- **Colours and fonts**: the `@theme` block in `src/index.css`.
- **Content**: `src/data/catalog.ts` holds the products, rooms and hotspots. Hotspot positions are percentages of the full photo. Each image needs `name.webp` and a smaller `name-sm.webp` in `public/images/`.
- **Forms**: connect a form service or API where the code says "Demo only".

## Image credits

Photography is from [Unsplash](https://unsplash.com), used under the [Unsplash License](https://unsplash.com/license), then cropped and converted to WebP. The photographers and items shown have no connection to this demo. Sources are at `https://images.unsplash.com/photo-<id>`.

| File | Unsplash photo |
| --- | --- |
| saddle-sofa | 1540574163026-643ea20ade25 |
| velvet-sofa | 1555041469-a586c61ea9bc |
| dune-sofa | 1578500494198-246f612d3b3d |
| harbour-armchair | 1586023492125-27b2c045efd7 |
| pivot-chair | 1580480055273-228ff5388ef8 |
| reading-chair | 1634712282287-14ed57b9cc89 |
| dining-chair | 1598300042247-d088f8ab3a91 |
| refectory-table | 1615066390971-03e4e1c36ddf |
| loft-table | 1577140917170-285929fb55b7 |
| round-table | 1544457070-4cd773b4d71e |
| trestle-desk | 1611269154421-4e27233ac5c7 |
| console-desk | 1530018607912-eff2daa1bac4 |
| plank-coffee-table | 1581428982868-e410dd047a90 |
| side-table | 1611486212557-88be5ff6f941 |
| bedside | 1532372320572-cda25653a26d |
| wardrobe | 1558997519-83ea9252edf8 |
| library-wall | 1594620302200-9a762244a156 |
| platform-bed | 1617325247661-675ab4b64ae2 |
| upholstered-bed | 1588046130717-0eb0c9a3ba15 |
| brass-pendant | 1540932239986-30128078f3c5 |
| task-lamp | 1507473885765-e6ed057f782c |
| woven-pendant | 1615529182904-14819c35db37 |
| credenza | 1616046229478-9901c5536a45 |
| kitchen-stool | 1565538810643-b5bdb714032a |
| room-pavilion | 1618221195710-dd6b41faaea6 |
| room-sunlit | 1600210492486-724fe5c67fb0 |
| room-loft | 1589834390005-5d4fb9bf3d32 |
| room-neutral | 1631679706909-1844bbd07221 |
| room-tower | 1564078516393-cf04bd966897 |
| room-bedroom | 1556020685-ae41abfc9365 |
| workshop | 1590880795696-20c7dfadacde |
| chisel | 1497219055242-93359eeed651 |
| tarn-sofa | 1618221195710-dd6b41faaea6 |
| baulk-table | 1618221195710-dd6b41faaea6 |
| kestrel-chair | 1618221195710-dd6b41faaea6 |
| quarter-chair | 1600210492486-724fe5c67fb0 |
| orbit-table | 1600210492486-724fe5c67fb0 |
| cane-credenza | 1616046229478-9901c5536a45 |
| spool-stool | 1616046229478-9901c5536a45 |

## Deploying

`vercel.json` includes the rewrite that makes deep links work on Vercel.
