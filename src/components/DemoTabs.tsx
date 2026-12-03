"use client";
import { useEffect, useState } from "react";
import { BarChart3, Building2, CalendarCheck, CheckCircle2, Home, UserCheck, Wrench } from "lucide-react";
import ChatDemo from "./ChatDemo";
import Counter from "./Counter";

const steps = [
  { icon: Wrench, label: "Request", sub: "Pick the help you need", title: "Request received", note: "Tell us what you need and when." },
  { icon: UserCheck, label: "Get matched", sub: "Verified helper assigned", title: "Verified partner matched", note: "A verified partner is assigned to your booking." },
  { icon: CalendarCheck, label: "Relax", sub: "Booked & on time", title: "You're booked", note: "Confirmation sent. Sit back and relax." },
];

function HomeDemo() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setStep((s) => (s + 1) % steps.length), 2400);
    return () => clearInterval(t);
  }, []);
  const Active = steps[step].icon;
  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-2">
      <ol className="space-y-3">
        {steps.map((s, i) => {
          const I = s.icon;
          const on = i === step;
          return (
            <li key={s.label} className={`flex items-center gap-4 rounded-2xl p-4 ring-1 transition duration-500 ${on ? "scale-[1.02] bg-brand text-white shadow-lg ring-brand" : "bg-paper text-ink ring-black/5"}`}>
              <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${on ? "bg-accent text-ink" : "bg-white text-brand"}`}>{i < step ? <CheckCircle2 size={22} /> : <I size={22} />}</span>
              <span>
                <span className="block font-semibold">{i + 1}. {s.label}</span>
                <span className={`block text-sm ${on ? "text-white/70" : "text-ink/70"}`}>{s.sub}</span>
              </span>
            </li>
          );
        })}
      </ol>
      <div className="flex min-h-64 flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-brand to-brand-dark p-8 text-center text-white">
        <div key={step} className="animate-pop">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-accent text-ink"><Active size={30} /></span>
          <p className="mt-4 text-xl font-bold">{steps[step].title}</p>
          <p className="mt-1 text-white/70">{steps[step].note}</p>
        </div>
        <div className="mt-6 flex gap-2">{steps.map((_, i) => <span key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i === step ? "w-8 bg-accent" : "w-3 bg-white/30"}`} />)}</div>
      </div>
    </div>
  );
}

const funnel = [["Enquiries", 120, 100], ["Qualified buyers", 74, 62], ["Site visits booked", 38, 32]] as const;

function AiDemo() {
  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-2">
      <div className="mx-auto w-full max-w-sm"><ChatDemo /></div>
      <div className="flex flex-col justify-center rounded-3xl bg-paper p-7 ring-1 ring-black/5">
        <p className="flex items-center gap-2 font-semibold text-brand"><BarChart3 size={18} /> Builder dashboard</p>
        <div className="mt-5 space-y-5">
          {funnel.map(([label, n, pct], i) => (
            <div key={label}>
              <div className="mb-1.5 flex justify-between text-sm"><span>{label}</span><b><Counter to={n} /></b></div>
              <div className="h-3 overflow-hidden rounded-full bg-brand/10">
                <div className="fill h-3 origin-left rounded-full bg-gradient-to-r from-brand to-accent" style={{ width: `${pct}%`, animationDelay: `${i * 250}ms` }} />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 text-xs text-ink/70">Illustrative example</p>
      </div>
    </div>
  );
}

export default function DemoTabs() {
  const [tab, setTab] = useState<"home" | "ai">("ai");
  const tabs = [["home", "Home Services", Home], ["ai", "Real Estate AI", Building2]] as const;
  return (
    <div>
      <div role="tablist" aria-label="Product demos" className="mx-auto mb-8 flex w-fit gap-1 rounded-full bg-paper p-1 ring-1 ring-black/5">
        {tabs.map(([id, label, I]) => (
          <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)}
            className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${tab === id ? "bg-brand text-white shadow" : "text-ink/70 hover:text-ink"}`}>
            <I size={16} />{label}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="min-h-[24rem]">{tab === "home" ? <HomeDemo /> : <AiDemo />}</div>
    </div>
  );
}
