"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { btnAccent } from "@/lib/ui";

const links = [["Home Services", "home-services"], ["Osmida AI", "osmida-ai"], ["How it works", "demo"], ["FAQ", "faq"], ["Contact", "contact"]] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      setScrolled(h.scrollTop > 20);
      setProgress(h.scrollTop / Math.max(h.scrollHeight - h.clientHeight, 1));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(([, id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${scrolled || open ? "bg-brand-dark/95 shadow-lg backdrop-blur-xl" : "bg-transparent"}`}>
      <a href="#doors" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-ink">Skip to content</a>
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link href="/" aria-label="Osmida home"><Logo className="h-12 w-auto rounded-xl ring-1 ring-white/20 sm:h-14" /></Link>
        <div className="hidden items-center gap-7 text-sm md:flex">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} className={`relative py-1 transition hover:text-white ${active === id ? "text-white" : "text-white/70"}`}>
              {label}
              <span className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded bg-accent transition-transform duration-300 ${active === id ? "scale-x-100" : "scale-x-0"}`} />
            </a>
          ))}
          <a href="#doors" className={`${btnAccent} !px-4 !py-2 text-sm`}>Get Started <ArrowRight size={15} /></a>
        </div>
        <button className="grid h-11 w-11 place-items-center rounded-xl text-white md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="animate-pop space-y-1 px-5 pb-5 md:hidden">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-white/90 hover:bg-white/10">{label}</a>
          ))}
        </div>
      )}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent" style={{ transform: `scaleX(${progress})` }} />
    </header>
  );
}
