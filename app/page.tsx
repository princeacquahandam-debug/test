import type { ReactNode } from "react";

const BOOKING_URL = "https://cal.com/madeea/discovery";
const CONTACT_EMAIL = "hello@madeea.io";

function Container({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full max-w-6xl px-6">{children}</div>;
}

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
};

function PrimaryButton({
  href,
  children,
  className = "",
  target,
  rel,
  ariaLabel,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
      className={
        "inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-medium tracking-wide text-black transition hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black " +
        className
      }
    >
      {children}
    </a>
  );
}

function SecondaryButton({
  href,
  children,
  className = "",
  target,
  rel,
  ariaLabel,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
      className={
        "inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium tracking-wide text-white/90 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black " +
        className
      }
    >
      {children}
    </a>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-medium tracking-[0.26em] text-cyan-200/70">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-pretty text-base leading-relaxed text-white/70">
        {description}
      </p>
    </div>
  );
}

function Card({
  title,
  description,
  bullets,
}: {
  title: string;
  description: string;
  bullets: string[];
}) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-white/15 hover:bg-white/[0.05]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-56 w-56 rounded-full bg-cyan-300/10 blur-3xl opacity-0 transition group-hover:opacity-100"
      />
      <h3 className="text-lg font-semibold tracking-tight text-white">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-white/70">
        {description}
      </p>
      <ul className="mt-5 space-y-2 text-sm text-white/75">
        {bullets.map((b) => (
          <li key={b} className="flex gap-3">
            <span
              aria-hidden="true"
              className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-cyan-200/70"
            />
            <span>{b}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <a
          href="#schedule"
          className="inline-flex items-center gap-2 text-sm font-medium text-cyan-200/80 transition hover:text-cyan-100"
        >
          Schedule a diagnostic call
          <span aria-hidden="true" className="transition group-hover:translate-x-0.5">
            →
          </span>
        </a>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-black text-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[60] focus:rounded-lg focus:bg-black focus:px-4 focus:py-2 focus:text-sm focus:text-white focus:ring-2 focus:ring-cyan-300/60"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur">
        <Container>
          <nav
            aria-label="Primary"
            className="flex items-center justify-between py-4"
          >
            <a href="#top" className="flex items-center gap-3">
              <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-lg border border-white/10 bg-white/5">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(103,232,249,0.18),transparent_60%)]"
                />
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="relative h-4 w-4 fill-none stroke-cyan-200/80"
                >
                  <path
                    d="M4 7h6m4 0h6M7 7v10m10-10v10M4 17h6m4 0h6"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-semibold tracking-wide">
                  Madeea
                </span>
                <span className="block text-xs text-white/60">madeea.io</span>
              </span>
            </a>

            <div className="hidden items-center gap-8 text-sm text-white/70 md:flex">
              <a
                href="#capabilities"
                className="transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Capabilities
              </a>
              <a
                href="#process"
                className="transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                How it works
              </a>
              <a
                href="#results"
                className="transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Results
              </a>
              <a
                href="#schedule"
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/90 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Schedule Discovery Call
              </a>
            </div>

            <a
              href="#schedule"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/90 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black md:hidden"
            >
              Schedule
            </a>
          </nav>
        </Container>
      </header>

      <main id="main">
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(103,232,249,0.12),transparent_55%),radial-gradient(circle_at_80%_20%,rgba(99,102,241,0.12),transparent_50%),radial-gradient(circle_at_50%_70%,rgba(255,255,255,0.06),transparent_60%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:72px_72px]"
          />

          <Container>
            <div className="relative grid gap-12 py-20 md:grid-cols-2 md:items-center md:py-28">
              <div>
                <p className="text-xs font-medium tracking-[0.26em] text-white/60">
                  CUSTOM AI INFRASTRUCTURE FOR OPERATIONS
                </p>
                <h1 className="mt-5 text-balance text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl">
                  Invisible AI systems quietly running your business better
                </h1>
                <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-white/70 md:text-lg">
                  We build and operate AI infrastructure that eliminates the day-to-day
                  friction across inventory, production, logistics, and distribution.
                  Your team gets accurate visibility, fewer handoffs, and smoother
                  execution—without adding a new tool everyone has to babysit.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <PrimaryButton href="#schedule">Schedule Discovery Call</PrimaryButton>
                  <SecondaryButton href="#capabilities">
                    Explore capabilities
                  </SecondaryButton>
                </div>

                <dl className="mt-10 grid grid-cols-2 gap-6 sm:max-w-md">
                  <div>
                    <dt className="text-xs font-medium tracking-wide text-white/60">
                      Delivery
                    </dt>
                    <dd className="mt-1 text-sm text-white/85">
                      Designed, deployed, supported
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium tracking-wide text-white/60">
                      Fit
                    </dt>
                    <dd className="mt-1 text-sm text-white/85">
                      Built around your systems
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="relative">
                <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(103,232,249,0.18),transparent_60%),radial-gradient(circle_at_70%_80%,rgba(99,102,241,0.16),transparent_55%)]"
                  />
                  <div className="relative p-6 sm:p-10">
                    <p className="text-xs font-medium tracking-[0.22em] text-white/55">
                      OPERATIONS CONTROL VIEW
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-white/70">
                      A quiet layer of intelligence that observes, predicts, and
                      coordinates—so your team spends less time chasing updates and
                      more time making decisions.
                    </p>

                    <div className="mt-8 grid grid-cols-2 gap-4">
                      {[
                        {
                          label: "Inventory signals",
                          value: "Real-time stock confidence",
                        },
                        {
                          label: "Production flow",
                          value: "Bottlenecks surfaced early",
                        },
                        {
                          label: "Logistics health",
                          value: "Routes adapt to reality",
                        },
                        {
                          label: "Distribution",
                          value: "Delivery performance tracked",
                        },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="rounded-2xl border border-white/10 bg-black/40 p-4"
                        >
                          <p className="text-xs font-medium text-white/60">
                            {item.label}
                          </p>
                          <p className="mt-2 text-sm font-semibold text-white">
                            {item.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 rounded-2xl border border-white/10 bg-black/40 p-4">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 640 140"
                        className="h-20 w-full"
                      >
                        <defs>
                          <linearGradient
                            id="flow"
                            x1="0"
                            y1="0"
                            x2="1"
                            y2="0"
                          >
                            <stop offset="0" stopColor="rgba(103,232,249,0.0)" />
                            <stop
                              offset="0.35"
                              stopColor="rgba(103,232,249,0.55)"
                            />
                            <stop
                              offset="0.7"
                              stopColor="rgba(99,102,241,0.45)"
                            />
                            <stop offset="1" stopColor="rgba(99,102,241,0.0)" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M30 90c70-60 150-60 220-10s150 70 360-35"
                          fill="none"
                          stroke="url(#flow)"
                          strokeWidth="2"
                        />
                        {[
                          { x: 30, y: 90 },
                          { x: 180, y: 40 },
                          { x: 320, y: 60 },
                          { x: 480, y: 95 },
                          { x: 610, y: 45 },
                        ].map((p, idx) => (
                          <g key={`${p.x}-${p.y}`}>
                            <circle
                              cx={p.x}
                              cy={p.y}
                              r={10}
                              fill="rgba(255,255,255,0.06)"
                              stroke="rgba(255,255,255,0.18)"
                            />
                            <circle
                              cx={p.x}
                              cy={p.y}
                              r={4}
                              fill={idx % 2 === 0 ? "rgba(103,232,249,0.7)" : "rgba(99,102,241,0.7)"}
                            />
                          </g>
                        ))}
                      </svg>
                      <p className="mt-3 text-xs text-white/55">
                        Signals flow across your stack—quietly, continuously.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <section id="capabilities" className="border-t border-white/10 py-20">
          <Container>
            <SectionHeading
              eyebrow="OPERATIONAL CAPABILITIES"
              title="Where invisible systems make the biggest difference"
              description="Designed to reduce operational noise and increase certainty—so teams can execute with fewer exceptions and clearer accountability."
            />

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <Card
                title="Inventory management"
                description="Stay ahead of stock-outs and dead stock with real-time visibility across locations and predictable replenishment."
                bullets={[
                  "Live inventory accuracy you can trust",
                  "Demand forecasting grounded in your data",
                  "Stock optimization without constant manual overrides",
                ]}
              />
              <Card
                title="Production optimization"
                description="Reduce delay and rework by surfacing bottlenecks early and automating routine coordination."
                bullets={[
                  "Fewer bottlenecks and clearer throughput",
                  "Automated exception handling",
                  "Decisions driven by real constraints",
                ]}
              />
              <Card
                title="Logistics automation"
                description="Align routing, tracking, and dispatch with what is actually happening on the ground—minute by minute."
                bullets={[
                  "Smarter routes and fewer late deliveries",
                  "Shipment tracking that updates automatically",
                  "Better utilization across carriers and fleets",
                ]}
              />
              <Card
                title="Distribution tracking"
                description="Measure delivery performance and close the loop with real-time confirmation and operational metrics."
                bullets={[
                  "Real-time delivery visibility",
                  "Confirmation and proof-of-delivery workflows",
                  "Performance reporting by lane, hub, and carrier",
                ]}
              />
              <div className="md:col-span-2">
                <Card
                  title="Integration layer"
                  description="Connect ERPs, WMS, TMS, and spreadsheets into a single operational picture—without ripping and replacing."
                  bullets={[
                    "Secure data pipelines built around your stack",
                    "Clean, consistent operational definitions",
                    "A foundation for real-time visibility and automation",
                  ]}
                />
              </div>
            </div>
          </Container>
        </section>

        <section id="process" className="border-t border-white/10 py-20">
          <Container>
            <SectionHeading
              eyebrow="HOW IT WORKS"
              title="A calm process that respects operations"
              description="We approach delivery as a partnership: understand the constraints, design around the real workflow, deploy safely, and stay responsible for outcomes."
            />

            <ol className="mt-12 grid gap-6 md:grid-cols-4">
              {[
                {
                  step: "01",
                  title: "Analysis",
                  text: "We map your current flow, where decisions break down, and what data is missing when it matters.",
                },
                {
                  step: "02",
                  title: "Design",
                  text: "We design the system around your stack—data pipelines, models, and automation points with clear ownership.",
                },
                {
                  step: "03",
                  title: "Deployment",
                  text: "We ship in controlled phases with monitoring, guardrails, and measurable operational outcomes.",
                },
                {
                  step: "04",
                  title: "Support",
                  text: "We operate what we build—continuous improvement, reliability, and a single accountable partner.",
                },
              ].map((s) => (
                <li
                  key={s.step}
                  className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <div
                    aria-hidden="true"
                    className="absolute -right-20 -top-20 h-44 w-44 rounded-full bg-cyan-300/10 blur-3xl"
                  />
                  <p className="relative text-xs font-medium tracking-[0.22em] text-white/60">
                    {s.step}
                  </p>
                  <h3 className="relative mt-3 text-lg font-semibold tracking-tight text-white">
                    {s.title}
                  </h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-white/70">
                    {s.text}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <PrimaryButton href="#schedule">Schedule Discovery Call</PrimaryButton>
              <SecondaryButton href="#results">See results</SecondaryButton>
            </div>
          </Container>
        </section>

        <section id="results" className="border-t border-white/10 py-20">
          <Container>
            <SectionHeading
              eyebrow="CREDIBILITY"
              title="Measured in operational outcomes"
              description="When invisible systems work, the signal is clear: fewer exceptions, faster cycles, and better decisions at every handoff."
            />

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  kpi: "94%",
                  label: "Inventory accuracy",
                  detail: "Improved visibility and fewer reconciliation cycles",
                },
                {
                  kpi: "40%",
                  label: "Faster fulfillment",
                  detail: "Reduced handoffs and real-time coordination",
                },
                {
                  kpi: "$2.5M",
                  label: "Annual savings",
                  detail: "Optimized production cycles and less rework",
                },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <p className="text-3xl font-semibold tracking-tight text-white">
                    {s.kpi}
                  </p>
                  <p className="mt-2 text-sm font-medium text-white/80">
                    {s.label}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  quote:
                    "They understood our operations before proposing anything. The system now runs quietly in the background and the team trusts the numbers.",
                  name: "Operations Director",
                  org: "Distribution",
                },
                {
                  quote:
                    "We stopped chasing updates across tools. Our planners get the signal they need, and the noise has dropped dramatically.",
                  name: "Head of Supply Chain",
                  org: "Manufacturing",
                },
                {
                  quote:
                    "The partnership mindset made the difference. Deployment was disciplined, and the support has been consistently reliable.",
                  name: "COO",
                  org: "Logistics",
                },
              ].map((t) => (
                <figure
                  key={t.quote}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <blockquote className="text-sm leading-relaxed text-white/75">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-5 text-sm">
                    <span className="block font-medium text-white">{t.name}</span>
                    <span className="block text-white/60">{t.org}</span>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-10">
              <div className="grid gap-10 md:grid-cols-3 md:items-center">
                <div className="md:col-span-2">
                  <h3 className="text-xl font-semibold tracking-tight text-white">
                    Built for long-term reliability
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">
                    We focus on secure infrastructure, observable systems, and clear
                    ownership—so the AI layer stays dependable when operations get busy.
                  </p>
                </div>
                <dl className="grid grid-cols-2 gap-6">
                  {[
                    { k: "Implementations", v: "Multiple production deployments" },
                    { k: "Focus", v: "Operations and supply chain" },
                    { k: "Approach", v: "Partnership, not vendor" },
                    { k: "Support", v: "Ongoing monitoring" },
                  ].map((i) => (
                    <div key={i.k}>
                      <dt className="text-xs font-medium tracking-wide text-white/60">
                        {i.k}
                      </dt>
                      <dd className="mt-2 text-sm text-white/85">{i.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Container>
        </section>

        <section
          id="schedule"
          className="border-t border-white/10 py-20"
        >
          <Container>
            <div className="grid gap-10 rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:grid-cols-2 md:items-center md:p-12">
              <div>
                <p className="text-xs font-medium tracking-[0.26em] text-white/60">
                  DISCOVERY AS DIAGNOSTIC
                </p>
                <h2 className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-tight text-white">
                  Schedule a discovery call
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/70">
                  A short, focused conversation to identify where operational signal is
                  leaking—inventory certainty, production flow, logistics health, or
                  distribution performance.
                </p>

                <ul className="mt-6 space-y-2 text-sm text-white/75">
                  {[
                    "Map the current workflow and where decisions stall",
                    "Identify the minimum data needed for real-time visibility",
                    "Define an implementation path with measurable outcomes",
                  ].map((b) => (
                    <li key={b} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-cyan-200/70"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <PrimaryButton
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noreferrer"
                    ariaLabel="Open calendar (opens in a new tab)"
                    className="gap-2"
                  >
                    <span>Open calendar</span>
                    <span aria-hidden="true">↗</span>
                  </PrimaryButton>
                  <SecondaryButton href={`mailto:${CONTACT_EMAIL}`} className="gap-2">
                    <span>Email us</span>
                    <span className="text-white/60">{CONTACT_EMAIL}</span>
                  </SecondaryButton>
                </div>

                <p className="mt-5 text-xs text-white/55">
                  Prefer to stay internal? Bookings open in a new tab. Email works too.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/40 p-6">
                <h3 className="text-sm font-semibold tracking-tight text-white">
                  What we typically need
                </h3>
                <div className="mt-4 grid gap-4">
                  {[
                    {
                      title: "Your operational goals",
                      text: "What needs to be more predictable in the next 90 days.",
                    },
                    {
                      title: "Where data lives",
                      text: "ERP, WMS, TMS, spreadsheets—whatever exists today.",
                    },
                    {
                      title: "Where time is lost",
                      text: "Reconciliation, missed handoffs, manual tracking, or escalations.",
                    },
                  ].map((i) => (
                    <div
                      key={i.title}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <p className="text-sm font-medium text-white">{i.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-white/65">
                        {i.text}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-xs font-medium tracking-[0.22em] text-white/60">
                    RESPONSE TIME
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    We respond within one business day.
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <footer className="border-t border-white/10 py-14">
        <Container>
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <p className="text-sm font-semibold tracking-wide text-white">
                Madeea.io
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/65">
                Invisible AI systems for operational clarity—designed, deployed, and
                supported as a long-term partner.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 text-sm">
              <div>
                <p className="text-xs font-medium tracking-[0.22em] text-white/60">
                  Navigate
                </p>
                <ul className="mt-4 space-y-3 text-white/70">
                  <li>
                    <a className="transition hover:text-white" href="#capabilities">
                      Capabilities
                    </a>
                  </li>
                  <li>
                    <a className="transition hover:text-white" href="#process">
                      How it works
                    </a>
                  </li>
                  <li>
                    <a className="transition hover:text-white" href="#results">
                      Results
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-xs font-medium tracking-[0.22em] text-white/60">
                  Contact
                </p>
                <ul className="mt-4 space-y-3 text-white/70">
                  <li>
                    <a
                      className="transition hover:text-white"
                      href={BOOKING_URL}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Schedule call
                    </a>
                  </li>
                  <li>
                    <a
                      className="transition hover:text-white"
                      href={`mailto:${CONTACT_EMAIL}`}
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="md:text-right">
              <PrimaryButton href="#schedule" className="w-full md:w-auto">
                Schedule Discovery Call
              </PrimaryButton>
              <p className="mt-4 text-xs text-white/50">
                © Madeea. All rights reserved.
              </p>
            </div>
          </div>
        </Container>
      </footer>
    </div>
  );
}
