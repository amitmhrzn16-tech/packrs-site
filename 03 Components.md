# Components

Source files from `~/Documents/packrs-site`. Auto-copied into Obsidian for reading — the runnable project lives on disk outside the vault.

## `src/components/nav.tsx`

```tsx
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { site } from "@/lib/site";
import clsx from "clsx";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled
          ? "backdrop-blur-xl bg-background/70 border-b border-border"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2">
          <LogoMark />
          <span className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight">
            Packrs
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {site.nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "relative rounded-full px-4 py-2 text-sm transition-colors",
                  active
                    ? "text-brand-yellow"
                    : "text-foreground/80 hover:text-foreground"
                )}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-4 -bottom-px h-px bg-brand-yellow" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${site.phone}`}
            className="hidden items-center gap-2 rounded-full border border-border px-3 py-1.5 text-sm text-foreground/90 transition hover:border-brand-teal hover:text-brand-teal sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" />
            {site.phoneDisplay}
          </a>
          <Link
            href="/book"
            className="hidden rounded-full bg-brand-yellow px-4 py-2 text-sm font-semibold text-black transition hover:bg-brand-teal md:inline-block"
          >
            Book Pickup
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background/95 backdrop-blur-xl md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "rounded-lg px-3 py-2.5 text-sm",
                  pathname === item.href
                    ? "bg-surface text-brand-yellow"
                    : "text-foreground/90 hover:bg-surface"
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/book"
              className="mt-2 rounded-lg bg-brand-yellow px-3 py-2.5 text-center text-sm font-semibold text-black"
            >
              Book Pickup
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function LogoMark() {
  return (
    <span className="relative inline-flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-brand-yellow to-brand-teal">
      <span className="font-[family-name:var(--font-display)] text-base font-black text-black">
        P
      </span>
    </span>
  );
}

```

## `src/components/footer.tsx`

```tsx
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-yellow to-brand-teal font-[family-name:var(--font-display)] text-base font-black text-black">
              P
            </span>
            <span className="font-[family-name:var(--font-display)] text-lg font-bold">
              {site.name}
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-muted">{site.description}</p>
          <div className="mt-6 space-y-2 text-sm text-muted">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-brand-teal" />
              <a href={`tel:${site.phone}`} className="hover:text-foreground">
                {site.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-brand-teal" />
              <a href={`mailto:${site.email}`} className="hover:text-foreground">
                {site.email}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-brand-teal" />
              <span>
                {site.address.locality}, {site.address.region}, Nepal
              </span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Services</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {site.services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="hover:text-foreground"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Company</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>
              <Link href="/about" className="hover:text-foreground">
                About
              </Link>
            </li>
            <li>
              <Link href="/coverage" className="hover:text-foreground">
                Coverage Area
              </Link>
            </li>
            <li>
              <Link href="/book" className="hover:text-foreground">
                Book Pickup
              </Link>
            </li>
            <li>
              <Link href="/track" className="hover:text-foreground">
                Track Shipment
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-foreground">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-6 text-xs text-muted sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>Kathmandu · Lalitpur · Bhaktapur</p>
        </div>
      </div>
    </footer>
  );
}

```

## `src/components/hero.tsx`

```tsx
"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { site } from "@/lib/site";

const HeroScene = dynamic(() => import("./hero-scene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="h-2 w-24 overflow-hidden rounded-full bg-surface-2">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-brand-teal" />
      </div>
    </div>
  ),
});

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pt-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-brand-teal/10 blur-3xl" />
        <div className="absolute right-0 top-40 h-[400px] w-[400px] rounded-full bg-brand-yellow/5 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6 lg:pt-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 text-xs text-muted backdrop-blur"
          >
            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-brand-teal" />
            Same-day delivery across Kathmandu Valley
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-6 font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Your parcels,
            <br />
            delivered <span className="text-brand-yellow">today</span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-6 max-w-xl text-base text-muted sm:text-lg"
          >
            Packrs Courier is Nepal's trusted same-day delivery service for
            Kathmandu, Lalitpur, and Bhaktapur. Cash-on-delivery, e-commerce
            fulfillment, and door-to-door pickup — built for Nepali sellers and
            shoppers who can't wait until tomorrow.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/book"
              className="group inline-flex items-center gap-2 rounded-full bg-brand-yellow px-5 py-3 text-sm font-semibold text-black transition hover:bg-brand-teal"
            >
              Book a Pickup
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Link>
            <a
              href={`tel:${site.phone}`}
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium text-foreground/90 transition hover:border-brand-teal hover:text-brand-teal"
            >
              <Phone className="h-4 w-4" />
              {site.phoneDisplay}
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-6"
          >
            <Stat value="Same-day" label="Valley delivery" />
            <Stat value="7 days" label="Open every day" />
            <Stat value="COD" label="Supported" />
          </motion.dl>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative mx-auto aspect-square w-full max-w-lg">
            <HeroScene />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <dt className="font-[family-name:var(--font-display)] text-xl font-bold text-brand-teal">
        {value}
      </dt>
      <dd className="mt-1 text-xs text-muted">{label}</dd>
    </div>
  );
}

```

## `src/components/hero-scene.tsx`

```tsx
"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Html, OrbitControls } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

function Package() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    group.current.rotation.y = t * 0.35;
    group.current.rotation.x = Math.sin(t * 0.4) * 0.08;
  });

  return (
    <group ref={group}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.6, 1.2, 1.2]} />
        <meshStandardMaterial
          color="#c9a227"
          roughness={0.55}
          metalness={0.1}
        />
      </mesh>

      <mesh position={[0, 0, 0.601]}>
        <planeGeometry args={[1.6, 0.12]} />
        <meshStandardMaterial color="#14dbad" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0, -0.601]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[1.6, 0.12]} />
        <meshStandardMaterial color="#14dbad" roughness={0.4} />
      </mesh>
      <mesh position={[0.801, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[1.2, 0.12]} />
        <meshStandardMaterial color="#14dbad" roughness={0.4} />
      </mesh>
      <mesh position={[-0.801, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[1.2, 0.12]} />
        <meshStandardMaterial color="#14dbad" roughness={0.4} />
      </mesh>

      <mesh position={[0, 0.601, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.5, 0.5]} />
        <meshStandardMaterial color="#dbd814" roughness={0.3} />
      </mesh>

      <mesh position={[0, 0.601, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.3, 0.32, 32]} />
        <meshStandardMaterial color="#07090d" />
      </mesh>
    </group>
  );
}

function OrbitingDot({ radius, speed, offset, color }: { radius: number; speed: number; offset: number; color: string }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime() * speed + offset;
    ref.current.position.x = Math.cos(t) * radius;
    ref.current.position.z = Math.sin(t) * radius;
    ref.current.position.y = Math.sin(t * 2) * 0.3;
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.06, 16, 16]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.5}
        toneMapped={false}
      />
    </mesh>
  );
}

function Scene() {
  const dots = useMemo(
    () => [
      { radius: 2.2, speed: 0.9, offset: 0, color: "#14dbad" },
      { radius: 2.5, speed: 0.7, offset: Math.PI * 0.5, color: "#dbd814" },
      { radius: 2.8, speed: 0.5, offset: Math.PI, color: "#14dbad" },
      { radius: 2.0, speed: 1.1, offset: Math.PI * 1.5, color: "#dbd814" },
    ],
    []
  );

  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 6, 5]} intensity={1.2} castShadow />
      <pointLight position={[-4, -2, -4]} intensity={0.6} color="#14dbad" />
      <pointLight position={[4, 2, -3]} intensity={0.4} color="#dbd814" />

      <Float speed={1.1} rotationIntensity={0.15} floatIntensity={0.6}>
        <Package />
      </Float>

      {dots.map((d, i) => (
        <OrbitingDot key={i} {...d} />
      ))}

      <Environment preset="city" />
    </>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.6, 4.8], fov: 45 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      className="!absolute inset-0"
    >
      <Suspense
        fallback={
          <Html center>
            <div className="text-xs text-muted">Loading scene…</div>
          </Html>
        }
      >
        <Scene />
      </Suspense>
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableRotate={false}
      />
    </Canvas>
  );
}

```

## `src/components/sections.tsx`

```tsx
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Package,
  Wallet,
  Store,
  Home as HomeIcon,
  Truck,
  ArrowRight,
  Clock,
  ShieldCheck,
  MapPin,
  Zap,
} from "lucide-react";
import { site } from "@/lib/site";

const icons = {
  "same-day-delivery": Zap,
  "cash-on-delivery": Wallet,
  "ecommerce-fulfillment": Store,
  "door-to-door-pickup": HomeIcon,
  "intra-valley-transport": Truck,
} as const;

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="What we do"
          title="Logistics that move at the speed of Kathmandu."
          description="Five core services covering every common delivery need across the valley — whether you're an individual sending a parcel across town or a seller shipping 200 orders a day."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {site.services.map((s, i) => {
            const Icon = icons[s.slug as keyof typeof icons] ?? Package;
            return (
              <motion.div
                key={s.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Link
                  href={`/services/${s.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-6 transition hover:border-brand-teal/50 hover:bg-surface-2"
                >
                  <div
                    aria-hidden
                    className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-brand-teal/5 blur-2xl transition group-hover:bg-brand-teal/10"
                  />
                  <div className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-yellow/20 to-brand-teal/20 ring-1 ring-inset ring-border">
                    <Icon className="h-5 w-5 text-brand-teal" />
                  </div>
                  <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg font-semibold">
                    {s.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-muted">{s.short}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm text-brand-teal">
                    Learn more
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function WhyUsSection() {
  const items = [
    {
      icon: Clock,
      title: "Same-day as standard",
      desc: "Most parcels placed before 2 PM are delivered the same evening — no premium fee for speed.",
    },
    {
      icon: ShieldCheck,
      title: "Careful hands",
      desc: "Trained riders, fragile-item handling, and real accountability on every pickup.",
    },
    {
      icon: Wallet,
      title: "COD that actually flows",
      desc: "Cash collected from your customers is remitted on a fixed, reliable schedule you can plan around.",
    },
    {
      icon: MapPin,
      title: "Built for the valley",
      desc: "We know every back gali in Kathmandu, Lalitpur, and Bhaktapur. Your parcel isn't a tracking number to us.",
    },
  ];

  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Why Packrs"
          title="Nepal-first logistics, engineered for trust."
          description="We built Packrs for the realities of Nepali e-commerce — crowded streets, cash-heavy customers, and sellers who can't afford a single delayed delivery."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="relative rounded-2xl border border-border bg-surface p-6"
              >
                <Icon className="h-6 w-6 text-brand-yellow" />
                <h3 className="mt-4 text-base font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function CoverageSection() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHeader
            eyebrow="Coverage"
            title="Anywhere in the Kathmandu Valley."
            description="We cover every major municipality in the valley with a single call. Planning to expand? Tell us where you're selling from — we'll tell you if we can reach it today."
            align="left"
          />
          <div className="mt-8 flex flex-wrap gap-2">
            {site.coverage.map((city) => (
              <span
                key={city}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-sm"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brand-teal" />
                {city}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/coverage"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:border-brand-teal hover:text-brand-teal"
            >
              View coverage map
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-border bg-surface">
          <svg
            viewBox="0 0 400 400"
            className="absolute inset-0 h-full w-full"
            aria-hidden
          >
            <defs>
              <radialGradient id="gl" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#14dbad" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#14dbad" stopOpacity="0" />
              </radialGradient>
              <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
                <path d="M32 0H0V32" fill="none" stroke="#1c2530" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="400" height="400" fill="url(#grid)" />
            <circle cx="200" cy="200" r="180" fill="url(#gl)" />
            <circle cx="200" cy="200" r="140" fill="none" stroke="#1c2530" strokeDasharray="4 6" />
            <circle cx="200" cy="200" r="90" fill="none" stroke="#1c2530" strokeDasharray="4 6" />
            {[
              { x: 200, y: 200, label: "Kathmandu" },
              { x: 235, y: 265, label: "Lalitpur" },
              { x: 295, y: 185, label: "Bhaktapur" },
              { x: 155, y: 245, label: "Kirtipur" },
              { x: 275, y: 205, label: "Thimi" },
            ].map((p) => (
              <g key={p.label}>
                <circle cx={p.x} cy={p.y} r="5" fill="#dbd814" />
                <circle cx={p.x} cy={p.y} r="10" fill="none" stroke="#dbd814" strokeOpacity="0.3">
                  <animate attributeName="r" from="6" to="16" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="stroke-opacity" from="0.5" to="0" dur="2s" repeatCount="indefinite" />
                </circle>
                <text
                  x={p.x + 12}
                  y={p.y + 4}
                  fill="#f5f7fa"
                  fontSize="11"
                  fontFamily="system-ui"
                >
                  {p.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}

export function CtaSection() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-surface to-surface-2 p-10 sm:p-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-brand-yellow/10 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -left-40 -bottom-40 h-96 w-96 rounded-full bg-brand-teal/10 blur-3xl"
          />
          <div className="relative max-w-2xl">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to move your first parcel?
            </h2>
            <p className="mt-4 text-base text-muted sm:text-lg">
              Book a pickup in under a minute. No contracts, no minimums — pay
              per parcel, scale when you're ready.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-5 py-3 text-sm font-semibold text-black transition hover:bg-brand-teal"
              >
                Book a Pickup
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium hover:border-brand-teal hover:text-brand-teal"
              >
                Talk to us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-teal">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-base text-muted">{description}</p>}
    </div>
  );
}

```

## `src/components/page-header.tsx`

```tsx
export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-0 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-brand-teal/8 blur-3xl" />
      </div>
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-teal">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mx-auto mt-6 max-w-2xl text-base text-muted sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}

```

## `src/components/book-form.tsx`

```tsx
"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";

export function BookForm() {
  const [sending, setSending] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    const form = e.currentTarget;
    const data = new FormData(form);
    const body = [
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      ``,
      `Pickup Address: ${data.get("pickup")}`,
      `Delivery Address: ${data.get("delivery")}`,
      ``,
      `Parcel Type: ${data.get("type")}`,
      `Weight (kg): ${data.get("weight")}`,
      `COD Amount (NPR): ${data.get("cod") || "N/A"}`,
      ``,
      `Preferred Pickup Time: ${data.get("time")}`,
      ``,
      `Notes: ${data.get("notes") || "—"}`,
    ].join("\n");

    const subject = `Pickup request — ${data.get("name")}`;
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setTimeout(() => setSending(false), 1500);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-6 rounded-3xl border border-border bg-surface p-6 sm:p-10"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="name" label="Your name" required />
        <Field name="phone" label="Phone number" type="tel" required />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          name="pickup"
          label="Pickup address"
          placeholder="e.g. Pulchowk, Lalitpur"
          required
        />
        <Field
          name="delivery"
          label="Delivery address"
          placeholder="e.g. Boudha, Kathmandu"
          required
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Select
          name="type"
          label="Parcel type"
          options={[
            "Documents",
            "Small package",
            "Large package",
            "Fragile",
            "E-commerce order",
          ]}
          required
        />
        <Field
          name="weight"
          label="Approx. weight (kg)"
          type="number"
          placeholder="2"
          required
        />
        <Field
          name="cod"
          label="COD amount (NPR)"
          type="number"
          placeholder="Optional"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          name="time"
          label="Preferred pickup time"
          options={[
            "ASAP",
            "Within 1 hour",
            "Morning (8–12)",
            "Afternoon (12–4)",
            "Evening (4–8)",
          ]}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Notes</label>
        <textarea
          name="notes"
          rows={3}
          className="mt-1.5 w-full rounded-xl border border-border bg-surface-2 px-4 py-3 text-sm outline-none focus:border-brand-teal"
          placeholder="Landmarks, fragile handling, etc."
        />
      </div>

      <button
        type="submit"
        disabled={sending}
        className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-6 py-3 text-sm font-semibold text-black transition hover:bg-brand-teal disabled:opacity-60"
      >
        {sending ? "Opening email…" : "Submit request"}
        <ArrowRight className="h-4 w-4" />
      </button>

      <p className="text-xs text-muted">
        Submitting opens your email app with the pickup details pre-filled.
        Prefer to call? {site.phoneDisplay}
      </p>
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  placeholder,
  required,
}: {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium">
        {label}
        {required && <span className="ml-0.5 text-brand-yellow">*</span>}
      </label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="mt-1.5 w-full rounded-xl border border-border bg-surface-2 px-4 py-3 text-sm outline-none focus:border-brand-teal"
      />
    </div>
  );
}

function Select({
  name,
  label,
  options,
  required,
}: {
  name: string;
  label: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium">
        {label}
        {required && <span className="ml-0.5 text-brand-yellow">*</span>}
      </label>
      <select
        name={name}
        required={required}
        className="mt-1.5 w-full rounded-xl border border-border bg-surface-2 px-4 py-3 text-sm outline-none focus:border-brand-teal"
        defaultValue=""
      >
        <option value="" disabled>
          Select…
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

```

## `src/components/track-form.tsx`

```tsx
"use client";

import { useState } from "react";
import { CheckCircle2, Circle, Loader2, Package, Truck } from "lucide-react";
import { site } from "@/lib/site";

type Status = {
  id: string;
  stage: number;
  location: string;
  eta: string;
};

const stages = [
  { key: "booked", label: "Pickup booked", icon: Package },
  { key: "picked", label: "Picked up", icon: Package },
  { key: "transit", label: "In transit", icon: Truck },
  { key: "delivered", label: "Delivered", icon: CheckCircle2 },
];

export function TrackForm() {
  const [id, setId] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Status | null>(null);
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setResult(null);
    const clean = id.trim().toUpperCase();
    if (!clean) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (!/^PK[A-Z0-9]{4,}$/.test(clean)) {
        setError(
          "We couldn't find a shipment with that ID. Tracking IDs start with 'PK'. Call us if you'd like us to look it up."
        );
        return;
      }
      const hash = [...clean].reduce((a, c) => a + c.charCodeAt(0), 0);
      setResult({
        id: clean,
        stage: hash % 4,
        location: ["Lalitpur hub", "Kathmandu hub", "On route", "Destination"][
          hash % 4
        ],
        eta: ["Today, 4–6 PM", "Today, 6–8 PM", "Within 1 hour", "Delivered"][
          hash % 4
        ],
      });
    }, 900);
  }

  return (
    <div>
      <form
        onSubmit={onSubmit}
        className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 sm:flex-row"
      >
        <input
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="e.g. PK1024"
          className="flex-1 rounded-xl border border-border bg-surface-2 px-4 py-3 text-sm outline-none focus:border-brand-teal"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-yellow px-5 py-3 text-sm font-semibold text-black transition hover:bg-brand-teal disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Looking up…
            </>
          ) : (
            "Track"
          )}
        </button>
      </form>

      {error && (
        <p className="mt-4 rounded-xl border border-border bg-surface p-4 text-sm text-muted">
          {error}
        </p>
      )}

      {result && (
        <div className="mt-6 rounded-2xl border border-border bg-surface p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted">
                Tracking ID
              </p>
              <p className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold">
                {result.id}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs uppercase tracking-widest text-muted">
                ETA
              </p>
              <p className="mt-1 text-sm font-medium text-brand-teal">
                {result.eta}
              </p>
            </div>
          </div>

          <ol className="mt-8 space-y-4">
            {stages.map((s, i) => {
              const done = i < result.stage;
              const current = i === result.stage;
              const Icon = s.icon;
              return (
                <li key={s.key} className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full border ${
                      done
                        ? "border-brand-teal bg-brand-teal/10 text-brand-teal"
                        : current
                          ? "border-brand-yellow bg-brand-yellow/10 text-brand-yellow"
                          : "border-border text-muted"
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : current ? (
                      <Icon className="h-4 w-4" />
                    ) : (
                      <Circle className="h-4 w-4" />
                    )}
                  </span>
                  <div>
                    <p
                      className={`text-sm ${current ? "font-semibold" : "text-muted"}`}
                    >
                      {s.label}
                    </p>
                    {current && (
                      <p className="text-xs text-muted">{result.location}</p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>

          <p className="mt-6 border-t border-border pt-4 text-xs text-muted">
            This is a demo tracking view. For live updates on real shipments,
            call us at {site.phoneDisplay}.
          </p>
        </div>
      )}
    </div>
  );
}

```

