# Personal portfolio

A responsive portfolio built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and Lucide.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run lint`, `npm run typecheck`, and `npm run build` to validate changes.

## Make it yours

Edit contact information, navigation, projects, and interests in `lib/site-data.ts`. The biography is in `app/about/page.tsx`. The profile illustration and project artwork in `public` are placeholders; replace them with a portrait and project screenshots when available, and update the image paths and alt text. Project links only appear when URLs are provided.

The contact form validates input and opens a prefilled email draft addressed to the configured email. It does not send email or store submissions; the visitor must send the draft from their email application. To accept submissions directly on the site, integrate a trusted form service or a server-side email provider.
