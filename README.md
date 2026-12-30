# Nilam Estates

A bilingual Next.js preview for browsing residential layouts and requesting a plot-specific site visit.

## Local preview

Use Node.js 20.9 or newer. Run `npm ci`, then `npm run dev` and open `http://localhost:3000`. Run `npm test` to check inventory filtering, sales updates and enquiry links.

## Deployment and inventory

Deploy this folder as a standalone Next.js project on a Node host. Use `npm ci`, `npm run build` and `npm start`. Set `NEXT_PUBLIC_SALES_WHATSAPP` before building to the verified sales number with country code, digits only. Without a number, a visit opens WhatsApp’s recipient picker.

Edit the separate layout and plot collections in `lib/inventory.mjs`. Preserve layout slugs and plot numbers after a reservation or sale. Prices are total rupees and measurements are feet and square feet. Set the plot’s `verified` field to its last verification date (YYYY-MM-DD). Rebuild and deploy after inventory changes.

All four layouts are samples. The images illustrate the preview, the Vellore Sri Sai Nagar drawing is a sample schematic, and the maps open locality searches. Before launch, replace the samples with verified prices, availability, features, photos, drawings and entrance pins. Confirm the sales number and complete one enquiry with the sales team.

## GitHub Pages

The destination is `Seshajalam/nilamrealestate`. Enable **GitHub Actions** in the repository's **Settings → Pages** and run **Deploy Nilam Estates to Pages**. The workflow tests and builds the static site, uses the repository path reported by Pages, and publishes the contents of `out/`. For a local Pages build, set `GITHUB_PAGES=true` and `NEXT_PUBLIC_BASE_PATH=/nilamrealestate` before running `npm run build`.

When publishing the prebuilt ZIP through branch-based Pages, extract its contents, including `.nojekyll` and `_next/`, to the root of a dedicated publishing branch. Select that branch and `/(root)` in Pages settings.
