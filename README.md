# Muhammad Dairy: muhammaddairy.online

Website for Muhammad Dairy, Okara (est. 1975). Built with Next.js (static export) and deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Edit content
- **Prices, products, address, WhatsApp number:** `lib/config.js`
- **Homepage text:** `app/page.js`
- **Styles:** `app/globals.css`
- **Video and photos:** `public/media/`
- **Doodh & dahi (daily supply, weddings, hotels):** the two items are in `DAIRY_ITEMS` in `lib/config.js`; add a photo the same way as the herd photos below.
- **Herd photos (buffalo, cow, care):** put the photo in `public/media/herd/` and set its `image` in the `HERD` list in `lib/config.js`. Until then an illustrated placeholder shows. To show two photos side by side in one card, list both under `images` (see the care card). A photo that needs a credit line has a `credit`; remove it for photos that don't.

## Run locally
```bash
npm install
npm run dev
```

## How orders work
The cart and checkout run in the browser. On checkout, the order (items, total, customer name, phone, address) opens in WhatsApp, addressed to 0305 684 7007.
