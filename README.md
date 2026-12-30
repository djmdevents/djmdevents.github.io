# DJ MD EVENTS — React website

A responsive, animated single-page website for DJ MD EVENTS. Built with React, TypeScript, Vite, Tailwind CSS, Framer Motion and Lucide icons.

## Run locally

1. Install Node.js 20 or newer.
2. In this folder run `npm install`.
3. Run `npm run dev` and open the local URL printed by Vite.
4. Run `npm run build` to create the production site in `dist/`.

## Publish

Deploy the project to Vercel, Netlify or another static hosting provider. Use the default Vite build command `npm run build` and output folder `dist`.

## Editable brand assets

- `src/assets/dj-md-logo.png` — original uploaded transparent logo, used in header, hero and footer.
- `src/assets/dj-md-promo-reference.webp` — uploaded promotional poster retained in the project as a reference asset.

## Functional features

- Package buttons preselect the package in the booking form.
- Booking form validates required fields and opens WhatsApp with a preformatted enquiry to +91 79046 54036.
- Phone links use `tel:`, email uses `mailto:`, Instagram opens the supplied profile, and location opens the supplied Google Maps search.
- Phone copy buttons use the Clipboard API.
- Gallery opens images in a lightbox.
- No audio autoplays and no music is embedded. Add licensed audio only if you want a real opt-in sound control.

## Notes

Photography is loaded from Unsplash image URLs and therefore requires an internet connection. Replace those URLs with licensed event photographs before production if you have them. Prices and package details follow the supplied brief. The separate ₹20,000 Honeycomb Setup card intentionally directs customers to enquire for specifications, as requested.
