# Aura Skin

Frontend showcase for **Aura Skin**, an organic skincare store. English UI. Cream, gold, and olive brand.

This is a **client-side demo**. There is no backend, payment gateway, or user accounts. Cart and favorites are saved in the browser.

## Features

- Home, collection, shop, categories, offers, and journal
- Product detail pages
- Search in the header
- Favorites with a count badge
- Bag and checkout form (front-end only)
- Loader on first visit, then a short skeleton before content
- Instant navigation between store, product, favorites, and checkout

## Stack

- React 19
- Vite 8
- CSS (no UI library)
- Local JSON catalog (`src/data/products.json`)

## Setup

Node.js 18 or later.

```bash
git clone https://github.com/YOUR_USERNAME/aura-skin-ecommerce.git
cd aura-skin-ecommerce
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Scripts

| Command         | What it does              |
| --------------- | ------------------------- |
| `npm run dev`   | Local development server  |
| `npm run build` | Production build in `dist` |
| `npm run preview` | Preview the production build |
| `npm run lint`  | ESLint                    |

## Project layout

```
src/
  components/     Pages and UI sections
  context/        Cart and favorites
  data/           Product catalog
  utils/          Local storage helpers
public/           Images, fonts, icons
```

Hash routes:

- `#home` `#shop` `#categories` `#offers` `#blog`
- `#favorites` `#checkout`
- `#product-slug` for a product (example: `#aura-glow-vitamin-c-serum`)

## Publish on GitHub

1. Create a new empty repository on GitHub (no README, if this folder already has one).
2. In the project folder:

```bash
git init
git add .
git commit -m "Initial commit: Aura Skin storefront"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/aura-skin-ecommerce.git
git push -u origin main
```

Do not commit `node_modules` or `dist`. They are ignored.

### GitHub Pages (optional)

In `vite.config.js` set `base` to your repo name, then build and deploy `dist`:

```js
export default defineConfig({
  plugins: [react()],
  base: '/aura-skin-ecommerce/',
})
```

```bash
npm run build
```

## Notes

- Checkout does not process real payments.
- Newsletter, privacy, and terms are display-only.
- Product data lives in `src/data/products.json`.
