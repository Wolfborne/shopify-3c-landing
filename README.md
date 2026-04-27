# VoltNest — Shopify-Style Cross-Border 3C Accessories Landing Page

A modern, mobile-friendly landing page for selling 3C accessories such as power banks, USB-C cables, wireless earbuds, and travel tech bundles.
Built with **React + Vite + Tailwind CSS**, designed for cross-border e-commerce, and ready to deploy on **Vercel**.

> This is a demo landing page template. Replace all product data, pricing, policies, images, and tracking IDs before using it in production.

---

## Preview

This project includes a clean Shopify-inspired layout with:

* Hero section with strong conversion CTA
* English / Simplified Chinese language switcher
* Featured product cards
* Bundle promotion section
* Trust signals and shipping highlights
* Customer reviews
* FAQ section
* Mobile-first responsive design
* Google Analytics placeholder
* Meta Pixel placeholder

---

## Tech Stack

* [React](https://react.dev/)
* [Vite](https://vite.dev/)
* [Tailwind CSS](https://tailwindcss.com/)
* [Framer Motion](https://www.framer.com/motion/)
* [Lucide React](https://lucide.dev/)
* [Vercel](https://vercel.com/) for deployment

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Wolfborne/shopify-3c-landing.git
cd shopify-3c-landing
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the local development server

```bash
npm run dev
```

Then open the local URL shown in your terminal, usually:

```bash
http://localhost:5173/
```

---

## Build for Production

```bash
npm run build
```

The production files will be generated in the `dist` folder.

To preview the production build locally:

```bash
npm run preview
```

---

## Deploy to Vercel

### Option 1: Deploy from GitHub

1. Push this project to a GitHub repository.
2. Go to [Vercel](https://vercel.com/).
3. Click **Add New Project**.
4. Import your GitHub repository.
5. Keep the default Vite settings:

   * Framework Preset: `Vite`
   * Build Command: `npm run build`
   * Output Directory: `dist`
6. Click **Deploy**.

### Option 2: Deploy with Vercel CLI

Install the Vercel CLI:

```bash
npm install -g vercel
```

Login and deploy:

```bash
vercel login
vercel
```

For production deployment:

```bash
vercel --prod
```

---

## Analytics Setup

This project includes placeholders for Google Analytics and Meta Pixel.

Before launching, replace the placeholder IDs:

```js
const GA_MEASUREMENT_ID = "G-XXXXXXXXXX";
const META_PIXEL_ID = "META_PIXEL_ID";
```

Or place the tracking scripts directly inside `index.html` before the closing `</head>` tag.

### Google Analytics

Replace:

```txt
G-XXXXXXXXXX
```

with your real Google Analytics Measurement ID.

### Meta Pixel

Replace:

```txt
META_PIXEL_ID
```

with your real Meta Pixel ID.

---

## Recommended Project Structure

```txt
shopify-3c-landing/
├── public/
├── src/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## Customization Guide

### Change products

Edit the product data inside `src/App.jsx`:

```js
const productData = {
  en: [...],
  zh: [...],
};
```

You can update:

* Product name
* Product description
* Price
* Compare-at price
* Tag
* Product icon or image

### Change page copy

Edit the copy object inside `src/App.jsx`:

```js
const copy = {
  en: {...},
  zh: {...},
};
```

### Add real product images

The current version uses icon-based product placeholders.
For a production store, replace them with real product images from your product photography or supplier assets.

### Connect checkout

This template currently focuses on the landing page UI.
To make it a real store, you can connect it with:

* Shopify Buy Button
* Shopify Hydrogen / Storefront API
* Stripe Checkout
* Lemon Squeezy
* WooCommerce API
* Custom backend checkout flow

---

## Before Launch Checklist

* [ ] Replace product names, descriptions, and prices
* [ ] Add real product images
* [ ] Replace Google Analytics ID
* [ ] Replace Meta Pixel ID
* [ ] Update shipping policy
* [ ] Update refund and return policy
* [ ] Add privacy policy and terms links
* [ ] Test mobile layout
* [ ] Test CTA buttons
* [ ] Run production build successfully
* [ ] Deploy to Vercel
* [ ] Test live website speed and tracking events

---

## Useful Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

---

## License

This project is for learning, testing, and landing page prototyping.
Update the license according to your own commercial usage needs.

---

## Author

Created as a Shopify-style cross-border e-commerce landing page template for 3C accessories.
