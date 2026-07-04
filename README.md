# Delta Cement Products Company – Website

A modern, responsive business website built with **React**, **Tailwind CSS**, and **Lucide React** icons.

## Tech stack

- **React 18** + **Vite**
- **React Router** for navigation
- **Tailwind CSS** for styling (Royal Blue primary, minimalist/corporate)
- **Lucide React** for icons

## Getting started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run the dev server**
   ```bash
   npm run dev
   ```
   Open the URL shown in the terminal (e.g. `http://localhost:5173`).

3. **Build for production**
   ```bash
   npm run build
   ```

## Project structure

- `src/pages/` – Home, Products, About, Contact
- `src/components/` – Layout, Navbar, Footer, ProductCard, ProductModal
- `src/data/products.json` – **Edit this file** to update product images, titles, descriptions, prices, and specifications
- `src/data/products.js` – Re-exports product data and helpers (`featuredProducts`, `getProductById`)

## Updating product data

Edit **`src/data/products.json`**. Each product can have:

- `id`, `title`, `description`, `price`, `currency`
- `image` – URL to the product image
- `specifications` – array of strings (shown in the product detail modal)
- `featured` – `true` to show on the Home page

Keep the same structure so the Products page and modal continue to work.

## Features

- **Sticky, mobile-friendly navigation** with a hamburger menu on small screens
- **Smooth scroll** (e.g. anchor links, “View Details” from Home to product modal)
- **Light scroll animations** (fade-in / slide-up) with reduced-motion support
- **Product modal** – “View Details” opens a modal with full specs; supports deep link via `#product-<id>`
- **Contact form** – front-end only; connect to your backend or form service as needed
- **Footer** with quick links, contact info, and social links (update URLs in `src/components/Footer.jsx`)

## Customization

- **Primary color**: defined in `tailwind.config.js` under `theme.extend.colors.primary` (Royal Blue by default).
- **Footer** address, email, phone, and social links: edit `src/components/Footer.jsx` and the Contact page.
- **Map on Contact**: replace the placeholder image in `src/pages/Contact.jsx` with a Google Maps iframe or your preferred map embed.
