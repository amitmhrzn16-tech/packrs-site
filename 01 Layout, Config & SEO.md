# Layout, Config & SEO

Source files from `~/Documents/packrs-site`. Auto-copied into Obsidian for reading — the runnable project lives on disk outside the vault.

## `src/app/layout.tsx`

```tsx
import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { OrganizationSchema } from "@/components/schema";
import { site } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "courier Nepal",
    "Kathmandu courier",
    "same day delivery Kathmandu",
    "parcel delivery Nepal",
    "cash on delivery Nepal",
    "ecommerce fulfillment Nepal",
    "Lalitpur courier",
    "Bhaktapur delivery",
    "Packrs",
    "Packrs Courier",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NP",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: [{ url: "/og.svg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.tagline,
    images: ["/og.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "logistics",
};

export const viewport: Viewport = {
  themeColor: "#07090d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NP" className={`${inter.variable} ${display.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <OrganizationSchema />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-brand-yellow focus:px-4 focus:py-2 focus:text-black"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

```

## `src/app/globals.css`

```css
@import "tailwindcss";

:root {
  --background: #07090d;
  --surface: #0d1117;
  --surface-2: #131a22;
  --foreground: #f5f7fa;
  --muted: #9aa4b2;
  --border: #1c2530;
  --brand-yellow: #dbd814;
  --brand-teal: #14dbad;
}

@theme inline {
  --color-background: var(--background);
  --color-surface: var(--surface);
  --color-surface-2: var(--surface-2);
  --color-foreground: var(--foreground);
  --color-muted: var(--muted);
  --color-border: var(--border);
  --color-brand-yellow: var(--brand-yellow);
  --color-brand-teal: var(--brand-teal);
  --font-sans: var(--font-sans);
  --font-display: var(--font-display);
}

html {
  scroll-behavior: smooth;
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans), ui-sans-serif, system-ui, -apple-system, sans-serif;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

::selection {
  background: var(--brand-yellow);
  color: #07090d;
}

.grain {
  position: relative;
}
.grain::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: radial-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px);
  background-size: 3px 3px;
  mix-blend-mode: overlay;
}

.glow-teal {
  box-shadow: 0 0 0 1px rgba(20, 219, 173, 0.2), 0 10px 40px -10px rgba(20, 219, 173, 0.35);
}
.glow-yellow {
  box-shadow: 0 0 0 1px rgba(219, 216, 20, 0.25), 0 10px 40px -10px rgba(219, 216, 20, 0.35);
}

@keyframes marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
.animate-marquee {
  animation: marquee 30s linear infinite;
}

```

## `src/lib/site.ts`

```tsx
export const site = {
  name: "Packrs Courier",
  legalName: "Packrs Courier",
  tagline: "Same-day parcel delivery across the Kathmandu Valley",
  description:
    "Packrs Courier is Nepal's trusted same-day parcel delivery service across Kathmandu, Lalitpur, and Bhaktapur. Cash-on-delivery, e-commerce fulfillment, and door-to-door pickup.",
  url: "https://packrscourier.com.np",
  phone: "+977-9801367205",
  phoneDisplay: "+977 9801 367 205",
  email: "packrs24@gmail.com",
  address: {
    street: "Kathmandu Valley",
    locality: "Kathmandu",
    region: "Bagmati Province",
    country: "NP",
    postalCode: "44600",
  },
  coords: { lat: 27.7172, lng: 85.324 },
  hours: "Mo-Su 08:00-20:00",
  coverage: ["Kathmandu", "Lalitpur", "Bhaktapur", "Kirtipur", "Madhyapur Thimi"],
  nav: [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/coverage", label: "Coverage" },
    { href: "/book", label: "Book Pickup" },
    { href: "/track", label: "Track" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
  services: [
    {
      slug: "same-day-delivery",
      name: "Same-Day Delivery",
      short: "Pick up and deliver within the Kathmandu Valley the same day.",
      description:
        "Urgent parcels picked up from your door and delivered across Kathmandu, Lalitpur, or Bhaktapur on the same day — most orders placed before 2 PM arrive by evening.",
    },
    {
      slug: "cash-on-delivery",
      name: "Cash on Delivery (COD)",
      short: "Collect cash from your customers at the doorstep.",
      description:
        "We collect payment on your behalf at the point of delivery and remit it to you on a fixed schedule — built for Nepali e-commerce sellers who need cash flow that actually flows.",
    },
    {
      slug: "ecommerce-fulfillment",
      name: "E-commerce Fulfillment",
      short: "Pick, pack, and ship orders from your storefront.",
      description:
        "From Daraz resellers to Instagram boutiques — we handle order pickup, packing, and last-mile delivery so you can focus on sales instead of logistics.",
    },
    {
      slug: "door-to-door-pickup",
      name: "Door-to-Door Pickup",
      short: "Schedule a pickup from any address in the valley.",
      description:
        "Book a pickup online and our rider arrives at your doorstep. No trip to a drop-off center, no waiting in line.",
    },
    {
      slug: "intra-valley-transport",
      name: "Intra-Valley Transport",
      short: "Bulk and fragile parcels moved safely within the valley.",
      description:
        "Larger shipments, documents, and fragile items transported between any two points inside the Kathmandu Valley with careful handling.",
    },
  ],
} as const;

export type Service = (typeof site.services)[number];

```

## `src/components/schema.tsx`

```tsx
import { site } from "@/lib/site";

export function OrganizationSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "PostalService", "Organization"],
    "@id": `${site.url}#organization`,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: `${site.url}/logo.svg`,
    image: `${site.url}/og.svg`,
    description: site.description,
    telephone: site.phone,
    email: site.email,
    priceRange: "₨₨",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.coords.lat,
      longitude: site.coords.lng,
    },
    openingHours: site.hours,
    areaServed: site.coverage.map((city) => ({
      "@type": "City",
      name: city,
    })),
    serviceType: site.services.map((s) => s.name),
    sameAs: [],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function BreadcrumbSchema({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.url}`,
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ServiceSchema({
  name,
  description,
  slug,
}: {
  name: string;
  description: string;
  slug: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}/services/${slug}`,
    name,
    description,
    provider: { "@id": `${site.url}#organization` },
    areaServed: site.coverage.map((city) => ({ "@type": "City", name: city })),
    serviceType: name,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function FaqSchema({
  items,
}: {
  items: { q: string; a: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

```

## `src/app/sitemap.ts`

```tsx
import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "",
    "/services",
    "/coverage",
    "/about",
    "/book",
    "/track",
    "/contact",
  ];

  const serviceRoutes = site.services.map((s) => `/services/${s.slug}`);

  return [...staticRoutes, ...serviceRoutes].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}

```

## `src/app/robots.ts`

```tsx
import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}

```

