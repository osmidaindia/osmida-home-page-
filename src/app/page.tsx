import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, Clock, Flag, Home, MessageCircle, ShieldCheck, Stethoscope, Mail } from "lucide-react";
import Header from "@/components/Header";
import StickyCta from "@/components/StickyCta";
import HeroVisual from "@/components/HeroVisual";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import DemoTabs from "@/components/DemoTabs";
import Faq from "@/components/Faq";
import Logo from "@/components/Logo";
import { EMAIL, PARTNER, REAL_ESTATE, btnAccent, btnWhite } from "@/lib/ui";

const langs = ["English", "తెలుగు", "Tenglish", "हिन्दी", "தமிழ்", "ಕನ್ನಡ"];

function Heading({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      <p className="text-xs font-bold uppercase tracking-[.2em] text-accent-deep">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 text-ink/70">{sub}</p>}
    </Reveal>
  );
}

export default function Page() {
  return (
    <>
      <Header />
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-brand bg-[radial-gradient(ellipse_at_85%_15%,rgba(10,74,70,.9),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgba(255,122,26,.10),transparent_45%)] pb-32 pt-28 text-white lg:pt-36">
          <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full border-[48px] border-white/[0.04]" />
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,.06)_1px,transparent_0)] [background-size:30px_30px]" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.1fr_.9fr]">
            <div className="animate-rise">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium ring-1 ring-white/15">
                <span className="live-dot h-2 w-2 rounded-full bg-emerald-400" /> Two divisions. One trusted company.
              </p>
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl xl:text-[3.4rem]">
                <span className="block">Better Homes.</span>
                <span className="block text-accent">Smarter Businesses.</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg text-white/75">Osmida connects households with verified home help and empowers businesses with 24/7 WhatsApp AI automation, built for speed, trust, and clarity.</p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <a href={REAL_ESTATE} className={`${btnAccent} !justify-between !py-4 text-left`}>
                  <span className="flex items-center gap-3"><Building2 size={22} /><span><span className="block">Launch Real Estate AI</span><span className="block text-xs font-medium opacity-70">Live · For businesses</span></span></span>
                  <ArrowRight size={18} />
                </a>
                <a href="#home-services" className={`${btnWhite} !justify-between !py-4 text-left`}>
                  <span className="flex items-center gap-3"><Home size={22} /><span><span className="block">Home Services</span><span className="block text-xs font-medium opacity-70">Launching Soon</span></span></span>
                  <ArrowRight size={18} />
                </a>
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
                {["Verified partners", "24/7 AI desk", "Built for India"].map((t) => <li key={t} className="flex items-center gap-1.5"><CheckCircle2 size={16} className="text-accent" />{t}</li>)}
              </ul>
            </div>
            <HeroVisual />
          </div>
        </section>

        {/* STATS */}
        <section className="relative z-10 mx-auto -mt-14 max-w-6xl px-5">
          <Reveal>
            <div className="grid divide-y divide-black/5 overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-black/5 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {[
                { big: <>24/7</>, t: "AI desk, always on", s: "Instant WhatsApp replies and booking" },
                { big: <Counter to={6} />, t: "Languages understood", s: "Incl. Telugu, Hindi, Tamil, Kannada" },
                { big: <Counter to={3} />, t: "Team portals", s: "Owner, Project Manager, Sales Agent" },
              ].map((x) => (
                <div key={x.t} className="p-6">
                  <p className="text-4xl font-extrabold text-brand">{x.big}</p>
                  <p className="mt-1 font-semibold">{x.t}</p>
                  <p className="text-sm text-ink/70">{x.s}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* DOORS */}
        <section id="doors" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20">
          <Heading eyebrow="Our services" title="Choose where you want to go" sub="Trusted household assistance, or industry-ready WhatsApp AI automation." />
          <div className="grid items-stretch gap-6 md:grid-cols-2">
            <Reveal className="h-full">
              <article id="home-services" className="group flex h-full scroll-mt-28 flex-col rounded-3xl bg-white p-8 ring-1 ring-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
                <div className="flex items-center justify-between gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white transition group-hover:rotate-6"><Home /></span>
                  <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-700">Launching Soon</span>
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-widest text-accent-deep">Osmida General</p>
                <h3 className="mt-1 text-2xl font-extrabold text-brand-dark">Osmida Home Services</h3>
                <p className="mt-3 text-ink/70">Trusted household assistance, verified home help, and seamless booking for everyday home needs.</p>
                <ul className="mt-5 space-y-2 text-sm">
                  {["Verified home help", "Seamless booking", "Everyday home needs, covered"].map((t) => <li key={t} className="flex items-center gap-2"><CheckCircle2 size={18} className="text-brand" />{t}</li>)}
                </ul>
                <div className="mt-6 rounded-2xl bg-paper p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink/70">How it works</p>
                  <ol className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-semibold">
                    {["Request", "Get matched", "Relax"].map((t, i) => (
                      <li key={t}><span className="mx-auto grid h-9 w-9 place-items-center rounded-full bg-brand text-white">{i + 1}</span><span className="mt-2 block">{t}</span></li>
                    ))}
                  </ol>
                  <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-brand/10"><div className="loop-fill h-full origin-left rounded-full bg-gradient-to-r from-brand to-accent" /></div>
                </div>
                <div className="mt-auto pt-8">
                  <button disabled aria-disabled className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl bg-brand/10 px-5 py-3 font-semibold text-ink/70">Launching Soon</button>
                  <p className="mt-4 text-xs text-ink/70">Service partner? <a href={PARTNER} className="font-semibold text-brand underline">Partner Portal</a></p>
                </div>
              </article>
            </Reveal>

            <Reveal delay={120} className="h-full">
              <article id="osmida-ai" className="group flex h-full scroll-mt-28 flex-col rounded-3xl bg-gradient-to-br from-brand-soft via-brand to-brand-dark p-8 text-white shadow-xl ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-accent transition group-hover:-rotate-6"><MessageCircle /></span>
                <p className="mt-5 text-xs font-bold uppercase tracking-widest text-accent">Industry AI Automation</p>
                <h3 className="mt-1 text-2xl font-extrabold">Osmida AI</h3>
                <p className="mt-3 text-white/75">24/7 WhatsApp AI assistants, automated lead qualification, appointment/visit booking, and executive dashboards for businesses.</p>
                <div className="mt-5 rounded-2xl bg-white/10 p-4 ring-1 ring-white/10">
                  <div className="flex items-center gap-2"><Building2 size={18} className="text-accent" /><h4 className="font-bold">Real Estate AI</h4>
                    <span className="ml-auto flex items-center gap-1.5 rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-xs text-emerald-200"><span className="live-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />Live</span></div>
                  <ul className="mt-3 space-y-1.5 text-sm text-white/80">
                    {["24/7 WhatsApp buyer qualification", "Automated site-visit scheduling", "Builder sales dashboards"].map((t) => <li key={t} className="flex items-center gap-2"><CheckCircle2 size={16} className="text-accent" />{t}</li>)}
                  </ul>
                  <a href={REAL_ESTATE} className={`${btnAccent} mt-4`}>Launch Real Estate AI <ArrowRight size={16} /></a>
                </div>
                <div className="mt-3 rounded-2xl border border-dashed border-white/20 p-4 ring-1 ring-white/10">
                  <div className="flex items-center gap-2"><Stethoscope size={18} className="text-white/75" /><h4 className="font-bold text-white/90">Clinic AI</h4>
                    <span className="ml-auto rounded-full bg-amber-400/20 px-2.5 py-0.5 text-xs text-amber-200">Coming Soon</span></div>
                  <p className="mt-2 text-sm text-white/75">Automated patient appointment scheduling &amp; WhatsApp clinic desk.</p>
                  <button disabled aria-disabled className="mt-3 cursor-not-allowed rounded-xl bg-white/10 px-4 py-2 text-sm text-white/70">Coming Soon</button>
                </div>
              </article>
            </Reveal>
          </div>
        </section>

        {/* LANGUAGES */}
        <div aria-label="Languages supported" className="border-y border-black/5 bg-white py-4">
          <div className="mx-auto flex max-w-6xl items-center gap-4 px-5">
            <span className="flex shrink-0 items-center gap-2 text-sm font-semibold text-accent-deep"><MessageCircle size={16} /> Replies in</span>
            <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
              <div className="marquee flex w-max gap-10 text-lg font-semibold text-brand">{[...langs, ...langs, ...langs, ...langs].map((l, i) => <span key={i}>{l}</span>)}</div>
            </div>
          </div>
        </div>

        {/* DEMO */}
        <section id="demo" className="scroll-mt-24 bg-white px-5 pb-16 pt-20">
          <div className="mx-auto max-w-5xl">
            <Heading eyebrow="See it in action" title="Simple flows, no learning curve" sub="Switch between our two divisions and watch how each one works." />
            <Reveal><DemoTabs /></Reveal>
          </div>
        </section>

        {/* TRUST */}
        <section className="mx-auto max-w-6xl px-5 py-20">
          <Heading eyebrow="Why Osmida" title="Built on trust, speed, and clarity" />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { i: <ShieldCheck />, t: "Verified & Reliable", d: "Every partner is vetted, and every workflow is built to be dependable." },
              { i: <Flag />, t: "Built for India", d: "Designed around how Indian households and businesses work, with WhatsApp at the center." },
              { i: <Clock />, t: "24/7 Automation & Support", d: "AI that never sleeps and a team there when you need help." },
            ].map((x, k) => (
              <Reveal key={x.t} delay={k * 120} className="h-full">
                <div className="h-full rounded-3xl bg-white p-7 ring-1 ring-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white">{x.i}</span>
                  <h3 className="mt-4 text-lg font-bold text-brand-dark">{x.t}</h3>
                  <p className="mt-2 text-sm text-ink/70">{x.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl scroll-mt-24 px-5 pb-20">
          <Heading eyebrow="FAQ" title="Questions, answered" />
          <Reveal><Faq /></Reveal>
        </section>

        {/* FINAL CTA */}
        <section className="mx-auto max-w-6xl px-5 pb-20">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-soft via-brand to-brand-dark px-6 py-14 text-center text-white ring-1 ring-white/10 sm:px-12">
              <div aria-hidden className="a-float absolute -right-6 -top-6 h-24 w-24 rounded-full bg-accent/90 blur-[2px]" />
              <h2 className="relative text-3xl font-extrabold tracking-tight sm:text-4xl">Ready when you are.</h2>
              <p className="relative mx-auto mt-3 max-w-lg text-white/75">Book help for your home, or put your WhatsApp enquiries on autopilot.</p>
              <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <a href={REAL_ESTATE} className={btnAccent}>Launch Real Estate AI <ArrowRight size={18} /></a>
                <a href="#home-services" className={btnWhite}>Home Services · Launching Soon</a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer id="contact" className="scroll-mt-24 border-t border-white/10 bg-brand-dark pb-24 pt-14 text-white md:pb-10">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.2fr_1fr]">
          <div>
            <Logo className="h-16 w-auto rounded-xl ring-1 ring-white/20" />
            <p className="mt-4 max-w-sm text-sm text-white/75">Verified Home Services &amp; 24/7 WhatsApp AI Automation for modern Indian households and businesses.</p>
          </div>
          <div className="space-y-4 text-sm md:text-right">
            <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 font-semibold text-accent hover:underline"><Mail size={16} />{EMAIL}</a>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-white/70 md:justify-end">
              <a href="#home-services" className="hover:text-white">Home Services</a>
              <a href={REAL_ESTATE} className="hover:text-white">Real Estate AI</a>
              <a href={PARTNER} className="hover:text-white">Partner Portal</a>
              <Link href="/privacy" className="hover:text-white">Privacy</Link>
              <Link href="/terms" className="hover:text-white">Terms</Link>
            </div>
          </div>
        </div>
        <p className="mx-auto mt-10 max-w-6xl border-t border-white/10 px-5 pt-6 text-xs text-white/70">© {new Date().getFullYear()} Osmida. All rights reserved.</p>
      </footer>
      <StickyCta />
    </>
  );
}
