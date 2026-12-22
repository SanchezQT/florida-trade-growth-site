# Florida Trade Growth

One-page site for Florida Trade Growth, a remote local SEO and AI-search visibility service for independent residential HVAC and plumbing companies across Florida. Run by Derek Fiegelman.

The page is a static Vite + React + TypeScript build. It can be published as-is, then deployed to Cloudflare Pages after a custom domain is registered.

## Contact email

The public email lives in one place:

```ts
// src/config.ts
export const CONTACT_EMAIL = 'derek.floridatradegrowth@gmail.com'
```

When the custom-domain business email is ready, change that constant and rebuild. Navigation, the form, the mailto fallback, and the footer all read from it.

The JSON-LD email in `index.html` should be updated in the same pass.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production files are written to `dist/`.

## Cloudflare Pages

1. Connect this repository in Cloudflare Pages.
2. Set the build command to `npm run build`.
3. Set the output directory to `dist`.
4. After the domain is registered, add it as a custom domain on the Pages project.

`public/_headers` adds basic security headers on Cloudflare Pages.

## Audit request form

The form validates in the browser and then shows a confirmation state. There is no backend and no secret keys. The shop owner can open a mailto draft or copy the request details and send them to the contact email.
