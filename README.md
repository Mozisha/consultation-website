# Seven Oceans Solutions — Website

Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · Lucide · Framer Motion

```bash
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Where to edit content

| What | File |
| --- | --- |
| Phone, WhatsApp, email, address, hours, social links, site URL | `lib/site.ts` |
| Flyer claims (9 working days, 3–5 working days, free counselling) | `lib/site.ts`: set `publishFlyerClaims: true` once the client confirms them |
| Service titles, descriptions, "what this involves", documents | `lib/services.ts` |
| FAQ questions and answers | `lib/faqs.ts` |
| Logo (placeholder built from the flyer) | `components/Logo.tsx`, plus `app/icon.svg` for the favicon |
| Photography | `public/images/` (replace files, keeping the same names) |
| Brand colours and fonts | `app/globals.css` (`@theme`) and `app/layout.tsx` |

Content still waiting on the client shows as a dashed gold "Client to provide" or "to be confirmed" box. To find every one, search the code for `<Placeholder`, `PendingValue` and `null` in `lib/site.ts`. The TC Document service has a `pendingNote` in `lib/services.ts`.

## Contact form

The form is validated in the browser and again on the server (`app/contact/actions.ts`). To deliver enquiries, set `CONTACT_WEBHOOK_URL` to an endpoint that accepts JSON, such as Formspree, Make, Zapier or a Slack webhook. Without it, enquiries are only logged on the server.

Set `NEXT_PUBLIC_SITE_URL` to the live domain so canonical URLs, the sitemap and robots.txt are correct.

## Photography

The photographs are from Unsplash (free to use under the Unsplash License). Replace them with the client's own imagery when it is available.
