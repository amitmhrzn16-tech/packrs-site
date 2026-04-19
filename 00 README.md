# Packrs Courier — Website

Next.js 15 marketing site for **Packrs Courier**, a Kathmandu Valley parcel delivery company. Built with App Router + Tailwind v4 + react-three-fiber + framer-motion, and wired for aggressive on-page SEO.

## Dev

```bash
npm run dev       # http://localhost:3000
npm run build     # production build
npm run start     # serve production build
```

## Project layout

```
src/
  app/
    layout.tsx          # root layout, fonts, metadata, schema
    page.tsx            # home
    services/           # services index + [slug] pages
    coverage/           # Kathmandu Valley coverage map
    book/               # pickup booking form (mailto)
    track/              # mock tracking UI
    about/              # brand story
    contact/            # NAP + mailto
    sitemap.ts          # generated /sitemap.xml
    robots.ts           # generated /robots.txt
  components/
    hero.tsx            # home hero
    hero-scene.tsx      # react-three-fiber 3D scene
    nav.tsx / footer.tsx
    sections.tsx        # reusable home sections
    schema.tsx          # JSON-LD helpers
    book-form.tsx       # mailto-backed pickup form
    track-form.tsx      # mock tracking state machine
  lib/site.ts           # single source of truth for NAP, services, nav
public/
  og.svg                # Open Graph preview
  logo.svg              # wordmark (swap with real logo when ready)
```

All business info (phone, email, coverage, services) lives in `src/lib/site.ts`. Update it there and every page, schema, and metadata entry stays in sync.

## Swap in the real logo

Drop your logo at `public/logo.svg` (or `.png` — then change the reference in `src/components/schema.tsx`). The navbar wordmark lives in `src/components/nav.tsx`.

## Contact form

The booking form currently opens the user's email app via `mailto:` — no backend needed. When you're ready for a real form:

1. `npm install resend`
2. Add `RESEND_API_KEY` to `.env.local`
3. Create `src/app/api/book/route.ts` that POSTs via Resend
4. Switch `book-form.tsx` from `mailto:` to `fetch("/api/book")`

## Deployment

**Recommended: Vercel.** `vercel deploy` or connect the GitHub repo. Set these env vars later if you add a real backend.

Before you go live, change `site.url` in `src/lib/site.ts` to your real domain.

---

# Post-launch SEO action list — "rank #1 in Nepal"

The site itself is technically SEO-perfect (SSR, semantic HTML, `LocalBusiness` schema, sitemap, robots, Core Web Vitals). **That is step one.** Ranking #1 requires off-site work over months. Here's the concrete punch list:

## Week 1 — foundations

1. **Google Search Console** — verify the domain (`packrscourier.com.np`), submit `/sitemap.xml`.
2. **Google Business Profile (CRITICAL for local SEO)** — create/claim the listing with:
   - Exact NAP that matches the site: `Packrs Courier`, `+977 9801 367 205`, service area = Kathmandu Valley
   - Category: `Courier Service`
   - Photos: office, riders, vehicles, packaging
   - Service list matching `/services`
3. **Bing Webmaster Tools** — submit sitemap (Bing still matters for ~5% of traffic).
4. **Analytics** — add Google Analytics 4 *or* Plausible. Measure before you optimize.

## Week 2–4 — authority signals

5. **Local directories & backlinks** — list Packrs in:
   - Yellow Pages Nepal
   - Nepal Chamber of Commerce
   - Daraz seller partner directory
   - ThulohitBazar, SastoDeal partner lists
   - Hamrobazar (business profile)
   - Facebook Business Page + regular posts
   - Instagram business page + link in bio
6. **Review velocity** — after every successful delivery, send customers a Google review link via SMS. Aim for **50 reviews in 90 days**. This is the single biggest local-ranking lever.
7. **Citations consistency** — make sure the exact phone/address format is identical everywhere (Google, Facebook, directories, site footer). Inconsistent NAP kills local rank.

## Month 2–6 — content moat

8. **Blog** — add `/blog` with 1 post per week targeting long-tail searches:
   - "how to send a parcel in Kathmandu"
   - "best courier in Lalitpur for ecommerce"
   - "COD delivery Nepal guide"
   - "Daraz seller shipping Nepal"
   - "same day delivery Bhaktapur"
9. **Internal linking** — every blog post links to the relevant service page.
10. **Location pages** — consider `/coverage/kathmandu`, `/coverage/lalitpur`, `/coverage/bhaktapur` with unique copy per city. (Scaffold exists; add city landing pages when ready.)

## Ongoing — what actually moves rank

11. **Core Web Vitals** — run PageSpeed Insights monthly. Target LCP <2.5s, INP <200ms, CLS <0.1. The 3D hero is the biggest risk — if mobile scores dip, swap the hero for a poster image on mobile only.
12. **Backlinks from Nepali sites** — pitch guest posts to `techlekh.com`, `onlinekhabar.com`, `ict.com.np`. A single editorial link from a high-DA Nepali site outperforms 50 directory listings.
13. **Content cadence > content volume**. 1 solid post/week beats 10 thin posts.

## What "rank #1" realistically looks like

- **Month 1**: ranked for your brand name ("Packrs Courier", "Packrs Nepal").
- **Month 3**: top 10 for "courier Lalitpur", "same day delivery Kathmandu" if reviews & GBP are active.
- **Month 6+**: competing with established players for "courier Kathmandu" — depends entirely on review count, backlinks, and content.

There is no shortcut. But the site won't be what holds you back — the build is done correctly.
