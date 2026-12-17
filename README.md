# marceloxf.dev

Source code for my personal website, live at [marceloxf.dev](https://marceloxf.dev).

## Overview

Built with [Astro](https://astro.build) (static output) and zero runtime frameworks.

- Monochrome editorial layout with dark / light theme persistence
- Bilingual support (English default, European Portuguese toggle)
- Keyboard-driven command palette (`Ctrl+K`)
- Live project sync via the GitHub API
- Self-hosted on Ubuntu with Caddy (`dist/`) and Cloudflare

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm ci
npm run build
```

Static output is generated in `dist/` and deployed directly to Caddy's web root.
