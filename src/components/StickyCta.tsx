"use client";
import { useEffect, useState } from "react";
import { Building2, Home } from "lucide-react";
import { REAL_ESTATE } from "@/lib/ui";

export default function StickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => setShow(window.scrollY > 600);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <div className={`fixed inset-x-0 bottom-0 z-40 transition-transform duration-300 md:hidden ${show ? "translate-y-0" : "translate-y-full"}`}>
      <div className="m-3 grid grid-cols-2 gap-2 rounded-2xl bg-brand-dark/95 p-2 shadow-2xl ring-1 ring-white/10 backdrop-blur">
        <a href="#home-services" className="flex items-center justify-center gap-2 rounded-xl bg-white/10 py-3 text-sm font-semibold text-white"><Home size={16} /> Home · Soon</a>
        <a href={REAL_ESTATE} className="flex items-center justify-center gap-2 rounded-xl bg-accent py-3 text-sm font-semibold text-ink"><Building2 size={16} /> Real Estate AI</a>
      </div>
    </div>
  );
}
