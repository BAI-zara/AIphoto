export const dynamic = "force-dynamic";

import { AgeGenerator } from "@/components/AgeGenerator";
import { AuthNav } from "@/components/AuthNav";

const exampleImages = [
  {
    name: "Younger",
    age: "Age 20",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
    filter: "brightness(1.08) saturate(1.08) contrast(1.02)"
  },
  {
    name: "Future",
    age: "Age 60",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
    filter: "grayscale(0.32) sepia(0.18) contrast(1.08)"
  },
  {
    name: "Timeline",
    age: "Ages 20-80",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80",
    filter: "contrast(1.05) saturate(0.92)"
  }
];

const pricingPlans = [
  {
    title: "Free",
    price: "$0",
    features: [
      "1 low-resolution generation",
      "Watermarked preview",
      "AI-generated demo result"
    ],
    cta: "Try it free",
    href: "#try",
    featured: false
  },
  {
    title: "Unlock",
    price: "$5",
    features: ["HD download", "No watermark", "One-time unlock"],
    cta: "Unlock HD",
    href: "#try",
    featured: true
  },
  {
    title: "Plus",
    price: "$9",
    features: [
      "Unlimited generations",
      "Timeline variations",
      "Future add-ons"
    ],
    cta: "Choose Plus",
    href: "#try",
    featured: false
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />

      <section className="relative overflow-hidden bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 pb-8 pt-10 sm:px-6 sm:pb-10 sm:pt-14 lg:grid-cols-[1fr_0.92fr] lg:px-8">
          <div className="flex flex-col justify-center">
            <div className="mb-5 inline-flex w-fit items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-ink shadow-sm">
              AI-generated preview &bull; 1 free generation
            </div>
            <h1 className="max-w-3xl text-4xl font-black leading-[1.04] tracking-normal text-ink sm:text-6xl">
              Upload your photo and see age variations in seconds
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              AgeLens AI creates AI-generated age previews from your uploaded
              photo for entertainment purposes.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#try"
                className="focus-ring rounded-full bg-primary px-7 py-4 text-base font-black text-white shadow-lg shadow-primary/25 transition hover:bg-[#5558e6]"
              >
                Try it free
              </a>
              <a
                href="#examples"
                className="focus-ring rounded-full bg-slate-100 px-7 py-4 text-base font-bold text-ink transition hover:bg-slate-200"
              >
                View examples
              </a>
            </div>
            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-500">
              Results are AI-generated and may not be perfectly accurate.
            </p>
          </div>

          <div className="relative min-h-[360px]">
            <div className="absolute inset-x-8 top-4 h-24 rounded-full bg-gradient-to-r from-primary/14 via-blue-400/12 to-cyan-400/14 blur-3xl" />
            <div className="relative mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-3 shadow-soft">
              <div className="grid grid-cols-2 gap-3">
                <HeroPortrait
                  label="Original"
                  image="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80"
                />
                <HeroPortrait
                  label="Age preview"
                  image="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80"
                  aged
                />
              </div>
              <div className="mt-3 rounded-xl bg-ink px-4 py-4 text-white">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-bold">
                    Upload photo - pick age - generate result
                  </span>
                  <span className="rounded-full bg-white/12 px-3 py-1 text-xs font-bold">
                    Demo
                  </span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/15">
                  <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-primary via-blue-400 to-cyan-300" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AgeGenerator />

      <TrustSection />
      <ExamplesSection />
      <PricingSection />
      <ComplianceSection />
      <Footer />
    </main>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/92 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="/" className="text-lg font-black tracking-normal text-ink">
          AgeLens AI
        </a>
        <nav className="hidden items-center gap-6 text-sm font-bold text-slate-600 md:flex">
          <a href="#examples" className="transition hover:text-ink">
            Examples
          </a>
          <a href="#pricing" className="transition hover:text-ink">
            Pricing
          </a>
          <a href="/ai-disclosure" className="transition hover:text-ink">
            AI Disclosure
          </a>
        </nav>
        <AuthNav />
      </div>
    </header>
  );
}

function TrustSection() {
  const items = [
    {
      title: "Transparent AI previews",
      copy: "Generated images are clearly labeled and framed as entertainment, not factual predictions."
    },
    {
      title: "Privacy-conscious upload flow",
      copy: "The frontend is prepared to send images only to the configured transform API endpoint."
    },
    {
      title: "Vercel-first deployment",
      copy: "Use mock previews now, then connect the Replit backend with one public endpoint variable."
    }
  ];

  return (
    <section className="border-y border-slate-100 bg-slate-50 py-12">
      <div className="mx-auto grid max-w-6xl gap-4 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h3 className="text-base font-black text-ink">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{item.copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ExamplesSection() {
  return (
    <section id="examples" className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-primary">
              Before/After examples
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-normal text-ink sm:text-4xl">
              Preview different age directions
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-slate-600">
            Demo images are examples only. Your results may vary.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {exampleImages.map((example) => (
            <div
              key={example.name}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="grid grid-cols-2">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={example.image}
                    alt={`${example.name} original`}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-black text-ink">
                    Before
                  </span>
                </div>
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={example.image}
                    alt={`${example.name} AI-generated example`}
                    className="h-full w-full object-cover"
                    style={{ filter: example.filter }}
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-ink/75 px-3 py-1 text-xs font-black text-white">
                    {example.age}
                  </span>
                </div>
              </div>
              <div className="px-5 py-4">
                <h3 className="font-black text-ink">{example.name}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  AI-generated age preview example
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  return (
    <section id="pricing" className="bg-slate-50 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-primary">Pricing</p>
          <h2 className="mt-2 text-3xl font-black tracking-normal text-ink sm:text-4xl">
            Start free, unlock when you need HD
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Paid options are shown for positioning only. Checkout will be added
            after authentication and usage gating are verified.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {pricingPlans.map((plan) => (
            <div
              key={plan.title}
              className={`rounded-xl border bg-white p-6 shadow-sm ${
                plan.featured
                  ? "border-primary shadow-primary/10"
                  : "border-slate-200"
              }`}
            >
              <p className="text-sm font-black text-slate-500">{plan.title}</p>
              <p className="mt-3 text-4xl font-black text-ink">{plan.price}</p>
              <ul className="mt-5 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-3 text-sm font-semibold text-slate-600"
                  >
                    <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href={plan.href}
                className={`focus-ring mt-6 block rounded-full px-5 py-3 text-center text-sm font-black transition ${
                  plan.featured
                    ? "bg-primary text-white shadow-lg shadow-primary/20 hover:bg-[#5558e6]"
                    : "bg-slate-100 text-ink hover:bg-slate-200"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ComplianceSection() {
  return (
    <section className="bg-white py-14 sm:py-16">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div>
          <p className="text-sm font-semibold text-primary">Clear disclosures</p>
          <h2 className="mt-2 text-3xl font-black tracking-normal text-ink sm:text-4xl">
            Built for trust before ads
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            AgeLens AI avoids accuracy guarantees, labels AI-generated face
            edits, and gives users easy access to privacy and terms pages.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <DisclosureCard
            title="Privacy Policy"
            href="/privacy"
            copy="Uploaded photos should only be used to generate the requested result."
          />
          <DisclosureCard
            title="Terms of Service"
            href="/terms"
            copy="Users must own or have permission to upload images."
          />
          <DisclosureCard
            title="AI Disclosure"
            href="/ai-disclosure"
            copy="Generated outputs may be inaccurate, unrealistic, or incomplete."
          />
          <DisclosureCard
            title="Contact"
            href="/contact"
            copy="Support and deletion requests can be sent to support@agelens.ai."
          />
        </div>
      </div>
    </section>
  );
}

function DisclosureCard({
  title,
  href,
  copy
}: {
  title: string;
  href: string;
  copy: string;
}) {
  return (
    <a
      href={href}
      className="focus-ring rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-primary/40 hover:shadow-soft"
    >
      <h3 className="font-black text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
    </a>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-ink py-10 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-start md:justify-between lg:px-8">
        <div className="max-w-md">
          <p className="text-lg font-black">AgeLens AI</p>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            AI-generated age previews for entertainment purposes. Results may
            vary and should not be treated as accurate predictions.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm font-bold text-slate-300 sm:grid-cols-4">
          <a className="transition hover:text-white" href="/privacy">
            Privacy Policy
          </a>
          <a className="transition hover:text-white" href="/terms">
            Terms of Service
          </a>
          <a className="transition hover:text-white" href="/ai-disclosure">
            AI Disclosure
          </a>
          <a className="transition hover:text-white" href="/contact">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}

function HeroPortrait({
  image,
  label,
  aged = false
}: {
  image: string;
  label: string;
  aged?: boolean;
}) {
  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-slate-100">
      <img
        src={image}
        alt={label}
        className="h-full w-full object-cover"
        style={{
          filter: aged
            ? "grayscale(0.35) sepia(0.2) contrast(1.08)"
            : "none"
        }}
      />
      {aged ? (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-slate-900/10" />
      ) : null}
      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-black text-ink">
        {label}
      </span>
    </div>
  );
}
