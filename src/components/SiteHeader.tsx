import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/15 bg-[#075653]/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        <Link href="/" className="shrink-0 py-1 pr-2" aria-label="Osmida Home">
          <img
            src="/osmida-logo.png"
            alt="Osmida"
            className="h-9 w-auto object-contain sm:h-11"
          />
        </Link>

        <div className="hidden items-center gap-7 text-sm font-medium text-white/90 md:flex">
          <a href="/#home" className="border-b-2 border-[#FF7826] pb-0.5 text-white">Home</a>
          <a href="/#about" className="transition hover:text-[#FF7826]">About</a>
          <a href="/#services" className="transition hover:text-[#FF7826]">Services</a>
          <a href="/#why-osmida" className="transition hover:text-[#FF7826]">Why Osmida</a>
          <a href="/#testimonials" className="transition hover:text-[#FF7826]">Testimonials</a>
          <a href="/#contact" className="transition hover:text-[#FF7826]">Contact</a>
        </div>

        <a
          href="/#services"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#FF7826] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#e86717]"
        >
          Get Started <ArrowRight size={15} />
        </a>
      </nav>
    </header>
  );
}
