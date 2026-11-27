# Hoomen Been

Premium men's fashion showcase. React, Vite, and Tailwind.

```bash
npm install
npm run dev
```

This folder did not include a backend. Products come from `src/data/catalog.js`.

To use an existing API instead, copy `.env.example` to `.env` and set `VITE_API_URL`. The storefront then calls `GET /api/products`. There is no contact API; the contact form prepares an email to the studio address.
