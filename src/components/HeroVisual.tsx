"use client";
import { useEffect, useState } from "react";
import { CalendarCheck, Flame, MessageCircle } from "lucide-react";

const items = [
  { icon: MessageCircle, tone: "bg-brand text-white", title: "New WhatsApp enquiry", text: "“Is the 3BHK available?”", time: "10:02" },
  { icon: Flame, tone: "bg-accent text-ink", title: "Lead scored HOT", text: "Budget ₹85L–1 Cr · qualified by AI", time: "10:02" },
  { icon: CalendarCheck, tone: "bg-emerald-500 text-white", title: "Site visit booked", text: "Saturday, 11:00 AM · team notified", time: "10:03" },
];

export default function HeroVisual() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % (items.length + 1)), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div aria-hidden className="spin-slow absolute -inset-12 rounded-full border-2 border-dashed border-white/15" />
      <div aria-hidden className="a-float absolute -right-6 -top-10 h-16 w-16 rounded-full bg-accent shadow-[0_0_60px_rgba(255,122,26,.55)]" />
      <p className="relative mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold ring-1 ring-white/15">
        <span className="live-dot h-2 w-2 rounded-full bg-emerald-400" /> Live on WhatsApp · example lead flow
      </p>
      <div className="relative space-y-3">
        {items.map((it, i) => {
          const I = it.icon;
          const shown = i <= active;
          const now = i === active;
          return (
            <div key={it.title} className={`flex items-center gap-3 rounded-2xl bg-white p-4 text-ink shadow-xl transition-all duration-500 ${shown ? "translate-y-0 opacity-100" : "translate-y-3 opacity-25"} ${now ? "scale-[1.03] ring-2 ring-accent" : ""} ${i === 1 ? "sm:ml-8" : i === 2 ? "sm:ml-2" : ""}`}>
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${it.tone}`}><I size={20} /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold">{it.title}</span>
                <span className="block truncate text-xs text-ink/70">{it.text}</span>
              </span>
              <span className="text-xs text-ink/50">{it.time}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
