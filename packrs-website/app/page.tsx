export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-white dark:from-black dark:to-zinc-950 text-zinc-900 dark:text-zinc-50">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-black">
            <span className="text-lg font-bold">P</span>
          </div>
          <span className="text-xl font-semibold tracking-tight">Packrs</span>
        </div>
        <nav className="hidden gap-8 text-sm text-zinc-600 dark:text-zinc-400 sm:flex">
          <a href="#services" className="hover:text-zinc-900 dark:hover:text-zinc-50">Services</a>
          <a href="#how" className="hover:text-zinc-900 dark:hover:text-zinc-50">How it works</a>
          <a href="#contact" className="hover:text-zinc-900 dark:hover:text-zinc-50">Contact</a>
        </nav>
        <a
          href="#quote"
          className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
        >
          Get a quote
        </a>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-6 py-24 text-center sm:py-32">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-zinc-500">
            Moving made simple
          </p>
          <h1 className="mx-auto max-w-3xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
            Pack, move, settle in — without the stress.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
            Packrs handles the heavy lifting so you can focus on what comes next.
            Reliable movers, transparent pricing, zero surprises.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#quote"
              className="w-full rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200 sm:w-auto"
            >
              Book your move
            </a>
            <a
              href="#how"
              className="w-full rounded-full border border-zinc-300 px-6 py-3 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900 sm:w-auto"
            >
              See how it works
            </a>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="mb-12 text-center text-3xl font-bold tracking-tight">What we do</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              { title: "Packing", body: "We bring the boxes, tape, and team. Fragile to bulky — handled." },
              { title: "Moving", body: "Local or long-distance. On-time pickup, careful transport, safe delivery." },
              { title: "Storage", body: "Climate-controlled units, flexible terms, easy in-and-out access." },
            ].map((s) => (
              <div
                key={s.title}
                className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950"
              >
                <h3 className="mb-2 text-lg font-semibold">{s.title}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="how" className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="mb-12 text-center text-3xl font-bold tracking-tight">How it works</h2>
          <ol className="grid gap-6 sm:grid-cols-3">
            {[
              { n: "1", t: "Tell us your move", d: "Share your dates, locations, and inventory in under 2 minutes." },
              { n: "2", t: "Get a fixed quote", d: "Transparent pricing — no hidden fees, no day-of surprises." },
              { n: "3", t: "We handle the rest", d: "Our team packs, loads, transports, and unloads. You unpack at home." },
            ].map((step) => (
              <li
                key={step.n}
                className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950"
              >
                <div className="mb-3 grid h-8 w-8 place-items-center rounded-full bg-zinc-900 text-sm font-semibold text-white dark:bg-white dark:text-black">
                  {step.n}
                </div>
                <h3 className="mb-1 text-lg font-semibold">{step.t}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{step.d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="quote" className="mx-auto max-w-3xl px-6 py-24 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Ready to move?</h2>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400">
            Get a no-obligation quote in minutes.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-block rounded-full bg-zinc-900 px-8 py-3 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
          >
            Request a quote
          </a>
        </section>
      </main>

      <footer
        id="contact"
        className="border-t border-zinc-200 dark:border-zinc-800"
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-zinc-500 sm:flex-row">
          <span>© {new Date().getFullYear()} Packrs.</span>
          <span>hello@packrs.example</span>
        </div>
      </footer>
    </div>
  );
}
