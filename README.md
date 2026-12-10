# Alpha Jewellery

A responsive jewellery storefront and product enquiry experience built with React, TypeScript and Vite.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

## Cloudflare Workers deployment

The project is configured for Cloudflare Workers Static Assets.

- Worker name: `alphajewellery`
- Static asset output: `./dist`
- Client-side routes use single-page application fallback.
- `wrangler.jsonc` runs `bun run build` as its build hook.

For a Git-connected Cloudflare deployment, leave the dashboard Build command empty and use `npx wrangler deploy` as the deploy command. This avoids running the Vite build twice. Do not add a second `npm run build` to the deploy command while the Wrangler build hook is active.

## Content notes

The supplied image collection is used as visual direction for the catalogue and campaign sections. Product names are descriptive placeholders. Confirm actual stock, product specifications, materials and pricing with Alpha Jewellery before accepting orders.

The current contact actions link to Alpha Jewellery's Instagram and Facebook profiles. No payment gateway, inventory system or order management integration is configured yet.
