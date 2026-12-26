# Veloce Cloud — Edge Infrastructure & Cloud Automation Platform

![Veloce Cloud Preview](./screenshots/preview.png)

**Veloce Cloud** is a modern SaaS marketing and developer-platform website for an edge infrastructure and cloud automation product, built with **Astro 7** and **Tailwind CSS v4**.

> **Attribution:** Customized from the MIT-licensed [arthelokyo/astrowind](https://github.com/arthelokyo/astrowind) template. The original MIT license is preserved intact in [`LICENSE.md`](./LICENSE.md).

## Pricing & Tier Comparison View

![Veloce Cloud Pricing & Plans](./screenshots/secondary.png)

## Highlights

- **Bespoke Edge Control Plane Hero**: Custom dark/light responsive telemetry console with live latency KPIs, Anycast traffic SVG sparkline, and deployment CLI stream.
- **Full Multi-Page Architecture**: Customized Home (`/`), Platform Services (`/services`), Tiered Pricing & Feature Matrix (`/pricing`), About (`/about`), and Architect Contact (`/contact`) pages.
- **Theme Switching**: Native dark and light mode support powered by CSS custom properties (`src/components/CustomStyles.astro`) and Tailwind CSS v4.
- **Performance & SEO**: Static generation via Astro 7, structured JSON-LD metadata, Open Graph tags, sitemap generation, and zero unnecessary client JavaScript.

## Tech Stack

- **Framework:** Astro 7
- **Styling:** Tailwind CSS v4
- **Icons:** `astro-icon` (Tabler Icons)
- **Language:** TypeScript

## Local Development

```bash
npm install
npm run dev
```

Build and preview the production bundle:

```bash
npm run build
npm run preview
```

## License

MIT — see [`LICENSE.md`](./LICENSE.md). Upstream template copyright belongs to the original `arthelokyo/astrowind` contributors.
