# Pages (App Router)

Source files from `~/Documents/packrs-site`. Auto-copied into Obsidian for reading — the runnable project lives on disk outside the vault.

## `src/app/page.tsx`

```tsx
import { Hero } from "@/components/hero";
import {
  ServicesSection,
  WhyUsSection,
  CoverageSection,
  CtaSection,
} from "@/components/sections";
import { FaqSchema } from "@/components/schema";

const faqs = [
  {
    q: "Do you deliver across the entire Kathmandu Valley?",
    a: "Yes. Packrs Courier delivers across Kathmandu, Lalitpur, Bhaktapur, Kirtipur, and Madhyapur Thimi — every major municipality in the valley.",
  },
  {
    q: "How fast is same-day delivery?",
    a: "Most parcels booked before 2 PM are delivered the same evening. Urgent pickups placed earlier in the day can often be delivered within a few hours.",
  },
  {
    q: "Do you support cash on delivery (COD)?",
    a: "Yes. We collect cash from your customers at the door and remit it to you on a fixed schedule — built for Nepali e-commerce sellers.",
  },
  {
    q: "How do I book a pickup?",
    a: "You can book online from the Book Pickup page, or call us directly at +977 9801 367 205.",
  },
];

export default function HomePage() {
  return (
    <>
      <FaqSchema items={faqs} />
      <Hero />
      <ServicesSection />
      <WhyUsSection />
      <CoverageSection />
      <CtaSection />
    </>
  );
}

```

## `src/app/services/page.tsx`

```tsx
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";
import { PageHeader } from "@/components/page-header";
import { BreadcrumbSchema } from "@/components/schema";

export const metadata: Metadata = {
  title: "Courier Services in Kathmandu Valley",
  description:
    "Same-day delivery, cash on delivery, e-commerce fulfillment, door-to-door pickup, and intra-valley transport across Kathmandu, Lalitpur, and Bhaktapur.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
        ]}
      />
      <PageHeader
        eyebrow="Services"
        title="Everything we deliver."
        description="Five core services covering every common parcel-logistics need across the Kathmandu Valley."
      />
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {site.services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition hover:border-brand-teal/50 hover:bg-surface-2"
              >
                <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold">
                  {s.name}
                </h2>
                <p className="mt-2 flex-1 text-sm text-muted">{s.description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm text-brand-teal">
                  Learn more
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

```

## `src/app/services/[slug]/page.tsx`

```tsx
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { site } from "@/lib/site";
import { PageHeader } from "@/components/page-header";
import { BreadcrumbSchema, ServiceSchema } from "@/components/schema";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return site.services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = site.services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: `${service.name} in Kathmandu Valley`,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.name} — ${site.name}`,
      description: service.description,
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = site.services.find((s) => s.slug === slug);
  if (!service) notFound();

  const benefits = [
    "Same-day delivery across Kathmandu Valley",
    "Door-to-door pickup from any address",
    "Trained riders with careful handling",
    "Transparent, per-parcel pricing",
    "Live status updates by phone",
    "Seven days a week, including holidays",
  ];

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
          { name: service.name, url: `/services/${service.slug}` },
        ]}
      />
      <ServiceSchema
        name={service.name}
        description={service.description}
        slug={service.slug}
      />
      <PageHeader
        eyebrow="Service"
        title={service.name}
        description={service.description}
      />
      <section className="pb-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-border bg-surface p-8 sm:p-12">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold">
              What&apos;s included
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-teal" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-5 py-3 text-sm font-semibold text-black transition hover:bg-brand-teal"
              >
                Book this service
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${site.phone}`}
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium hover:border-brand-teal hover:text-brand-teal"
              >
                Call {site.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="mt-12">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-muted">
              Other services
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {site.services
                .filter((s) => s.slug !== service.slug)
                .map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3 text-sm hover:border-brand-teal/50"
                  >
                    <span>{s.name}</span>
                    <ArrowRight className="h-4 w-4 text-brand-teal" />
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

```

## `src/app/coverage/page.tsx`

```tsx
import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { site } from "@/lib/site";
import { PageHeader } from "@/components/page-header";
import { BreadcrumbSchema } from "@/components/schema";

export const metadata: Metadata = {
  title: "Delivery Coverage Area — Kathmandu Valley",
  description:
    "Packrs Courier delivers across Kathmandu, Lalitpur, Bhaktapur, Kirtipur, and Madhyapur Thimi. Check if we cover your neighborhood.",
  alternates: { canonical: "/coverage" },
};

const neighborhoods: Record<string, string[]> = {
  Kathmandu: [
    "Thamel",
    "New Road",
    "Baneshwor",
    "Koteshwor",
    "Maharajgunj",
    "Basundhara",
    "Chabahil",
    "Boudha",
    "Kalanki",
    "Kalimati",
    "Sinamangal",
    "Gongabu",
  ],
  Lalitpur: [
    "Patan",
    "Jawalakhel",
    "Pulchowk",
    "Kupondole",
    "Satdobato",
    "Lagankhel",
    "Ekantakuna",
    "Sanepa",
    "Imadol",
  ],
  Bhaktapur: [
    "Bhaktapur Durbar Square",
    "Suryabinayak",
    "Kaushaltar",
    "Sallaghari",
    "Jagati",
    "Balkot",
  ],
  Kirtipur: ["Kirtipur Old Town", "Naya Bazar", "Panga"],
  "Madhyapur Thimi": ["Thimi", "Bode", "Nagadesh"],
};

export default function CoveragePage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Coverage", url: "/coverage" },
        ]}
      />
      <PageHeader
        eyebrow="Coverage Area"
        title="We deliver across the entire Kathmandu Valley."
        description="Five municipalities, dozens of neighborhoods, one call. If you're inside the valley, we can almost certainly reach you today."
      />
      <section className="pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Object.entries(neighborhoods).map(([city, hoods]) => (
              <div
                key={city}
                className="rounded-2xl border border-border bg-surface p-6"
              >
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-brand-teal" />
                  <h2 className="font-[family-name:var(--font-display)] text-lg font-bold">
                    {city}
                  </h2>
                </div>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {hoods.map((h) => (
                    <li
                      key={h}
                      className="rounded-full border border-border bg-surface-2 px-2.5 py-1 text-xs text-muted"
                    >
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-border bg-surface p-8 text-center sm:p-12">
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold">
              Don&apos;t see your area?
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm text-muted">
              Coverage is constantly expanding. Call us and we&apos;ll tell you
              right away whether we can pick up from your address.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={`tel:${site.phone}`}
                className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-5 py-3 text-sm font-semibold text-black transition hover:bg-brand-teal"
              >
                Call {site.phoneDisplay}
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium hover:border-brand-teal hover:text-brand-teal"
              >
                Send a message
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

```

## `src/app/about/page.tsx`

```tsx
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { PageHeader } from "@/components/page-header";
import { BreadcrumbSchema } from "@/components/schema";

export const metadata: Metadata = {
  title: "About Packrs Courier",
  description:
    "Packrs Courier is a Nepal-based parcel logistics company built for Kathmandu Valley's sellers, shops, and residents. Learn our story and values.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "About", url: "/about" },
        ]}
      />
      <PageHeader
        eyebrow="About"
        title="Logistics built for Nepal, by Nepal."
        description="Packrs Courier was founded on a simple idea: same-day delivery inside the Kathmandu Valley shouldn't be a luxury. It should be the default."
      />
      <section className="pb-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6 text-base leading-relaxed text-muted">
            <p>
              We started Packrs because Nepali e-commerce sellers were spending
              more time worrying about delivery than growing their business.
              Orders lost in transit. COD amounts delayed for weeks. Customers
              calling to ask where their parcel was. Riders who couldn&apos;t
              find the right gali.
            </p>
            <p>
              So we built a courier service designed around the valley&apos;s
              actual geography, its actual payment habits, and its actual
              sellers. Same-day as a standard, not a premium. COD remittance on
              a fixed schedule you can plan around. Riders who know every back
              road from Kalanki to Suryabinayak.
            </p>
            <p>
              Today Packrs Courier delivers across Kathmandu, Lalitpur,
              Bhaktapur, Kirtipur, and Madhyapur Thimi — and we&apos;re
              expanding. Whether you&apos;re a one-person Instagram boutique or
              a full-scale Daraz reseller, we&apos;ll treat every parcel like it
              matters. Because to your customer, it does.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              { k: "Valley", v: "Built exclusively for Kathmandu Valley logistics" },
              { k: "Same-day", v: "Our default speed, not a premium add-on" },
              { k: "Transparent", v: "Flat per-parcel pricing, no hidden fees" },
            ].map((item) => (
              <div
                key={item.k}
                className="rounded-2xl border border-border bg-surface p-6"
              >
                <p className="font-[family-name:var(--font-display)] text-xl font-bold text-brand-teal">
                  {item.k}
                </p>
                <p className="mt-2 text-sm text-muted">{item.v}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-5 py-3 text-sm font-semibold text-black transition hover:bg-brand-teal"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

```

## `src/app/book/page.tsx`

```tsx
import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { BookForm } from "@/components/book-form";
import { BreadcrumbSchema } from "@/components/schema";

export const metadata: Metadata = {
  title: "Book a Pickup — Same-Day Courier",
  description:
    "Schedule a parcel pickup anywhere in the Kathmandu Valley. Fast, door-to-door, and often same-day.",
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Book Pickup", url: "/book" },
        ]}
      />
      <PageHeader
        eyebrow="Book a pickup"
        title="Schedule in under a minute."
        description="Fill out the details below and we'll confirm your pickup. No account required."
      />
      <section className="pb-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <BookForm />
        </div>
      </section>
    </>
  );
}

```

## `src/app/track/page.tsx`

```tsx
import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { TrackForm } from "@/components/track-form";
import { BreadcrumbSchema } from "@/components/schema";

export const metadata: Metadata = {
  title: "Track Your Shipment",
  description:
    "Track your Packrs Courier parcel anywhere in the Kathmandu Valley. Enter your tracking ID to see status.",
  alternates: { canonical: "/track" },
};

export default function TrackPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Track", url: "/track" },
        ]}
      />
      <PageHeader
        eyebrow="Track shipment"
        title="Where's my parcel?"
        description="Enter your tracking ID to see the latest status. Don't have an ID? Call us and we'll look it up."
      />
      <section className="pb-24">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <TrackForm />
        </div>
      </section>
    </>
  );
}

```

## `src/app/contact/page.tsx`

```tsx
import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { site } from "@/lib/site";
import { PageHeader } from "@/components/page-header";
import { BreadcrumbSchema } from "@/components/schema";

export const metadata: Metadata = {
  title: "Contact Packrs Courier",
  description:
    "Call, email, or message Packrs Courier for pickups, deliveries, and business partnerships across the Kathmandu Valley.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Contact", url: "/contact" },
        ]}
      />
      <PageHeader
        eyebrow="Contact"
        title="Talk to a human."
        description="We answer calls and messages seven days a week. For urgent pickups, calling is fastest."
      />
      <section className="pb-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <Card
              icon={Phone}
              title="Call us"
              value={site.phoneDisplay}
              href={`tel:${site.phone}`}
              note="Fastest for urgent pickups"
            />
            <Card
              icon={Mail}
              title="Email us"
              value={site.email}
              href={`mailto:${site.email}`}
              note="We reply within a few hours"
            />
            <Card
              icon={MapPin}
              title="Service area"
              value="Kathmandu Valley, Nepal"
              note="Kathmandu · Lalitpur · Bhaktapur"
            />
            <Card
              icon={Clock}
              title="Hours"
              value="8:00 AM – 8:00 PM"
              note="Seven days a week"
            />
          </div>

          <div className="mt-10 rounded-3xl border border-border bg-surface p-8 text-center sm:p-12">
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold">
              Have a business or bulk enquiry?
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm text-muted">
              E-commerce sellers, bulk senders, and recurring-delivery clients —
              email us for a tailored plan and volume-friendly pricing.
            </p>
            <a
              href={`mailto:${site.email}?subject=Business%20enquiry`}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-yellow px-5 py-3 text-sm font-semibold text-black transition hover:bg-brand-teal"
            >
              Email {site.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function Card({
  icon: Icon,
  title,
  value,
  href,
  note,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  value: string;
  href?: string;
  note?: string;
}) {
  const inner = (
    <>
      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-yellow/20 to-brand-teal/20 ring-1 ring-inset ring-border">
        <Icon className="h-5 w-5 text-brand-teal" />
      </div>
      <p className="mt-4 text-xs uppercase tracking-widest text-muted">
        {title}
      </p>
      <p className="mt-1 font-[family-name:var(--font-display)] text-lg font-semibold">
        {value}
      </p>
      {note && <p className="mt-1 text-xs text-muted">{note}</p>}
    </>
  );

  const cls =
    "block rounded-2xl border border-border bg-surface p-6 transition hover:border-brand-teal/50";

  return href ? (
    <a href={href} className={cls}>
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

```

