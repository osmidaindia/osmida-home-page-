"use client";
import { useEffect, useState } from "react";
import { CheckCheck, MessageCircle } from "lucide-react";

type Lang = "en" | "te" | "hi";
type Msg = ["lead" | "ai", string];
const L: Record<Lang, { label: string; msgs: Msg[] }> = {
  en: { label: "EN", msgs: [
    ["lead", "Hi, I saw your 3BHK ad. Is it available?"],
    ["ai", "Hello! Yes, 3BHK units are open. What's your budget range?"],
    ["lead", "Around 85L to 1 Cr."],
    ["ai", "Great fit. Lead scored HOT 🔥 Shall I book a site visit this Saturday?"],
    ["lead", "Saturday 11 AM works."],
    ["ai", "Booked ✅ Site visit Sat 11:00 AM. Sales team notified."],
  ] },
  te: { label: "తె", msgs: [
    ["lead", "హాయ్, మీ 3BHK అందుబాటులో ఉందా?"],
    ["ai", "నమస్కారం! అవును, 3BHK అందుబాటులో ఉన్నాయి. మీ బడ్జెట్ ఎంత?"],
    ["lead", "85 లక్షల నుండి 1 కోటి."],
    ["ai", "బాగుంది! శనివారం సైట్ విజిట్ బుక్ చేయమంటారా?"],
    ["lead", "శనివారం 11 గంటలకు."],
    ["ai", "బుక్ అయ్యింది ✅ శనివారం 11:00 AM."],
  ] },
  hi: { label: "हि", msgs: [
    ["lead", "नमस्ते, क्या आपका 3BHK उपलब्ध है?"],
    ["ai", "नमस्ते! हाँ, 3BHK उपलब्ध हैं। आपका बजट क्या है?"],
    ["lead", "85 लाख से 1 करोड़।"],
    ["ai", "बढ़िया! क्या शनिवार को साइट विज़िट बुक कर दूँ?"],
    ["lead", "शनिवार 11 बजे।"],
    ["ai", "बुक हो गया ✅ शनिवार 11:00 AM।"],
  ] },
};

export default function ChatDemo() {
  const [lang, setLang] = useState<Lang>("en");
  const [n, setN] = useState(3);
  const msgs = L[lang].msgs;

  useEffect(() => {
    const t = setTimeout(() => setN((v) => (v >= msgs.length ? 3 : v + 1)), n >= msgs.length ? 3500 : 1900);
    return () => clearTimeout(t);
  }, [n, msgs.length]);

  const next = msgs[n];
  return (
    <div className="w-full rounded-3xl bg-white p-4 text-ink shadow-2xl ring-1 ring-black/5">
      <div className="mb-3 flex items-center gap-2 border-b border-black/5 pb-3">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-white"><MessageCircle size={18} /></span>
        <div className="mr-auto">
          <p className="text-sm font-semibold">Osmida Real Estate AI</p>
          <p className="flex items-center gap-1.5 text-xs text-emerald-600"><span className="live-dot h-2 w-2 rounded-full bg-emerald-500" />online 24/7</p>
        </div>
        <div className="flex gap-1" role="group" aria-label="Demo language">
          {(Object.keys(L) as Lang[]).map((k) => (
            <button key={k} onClick={() => { setLang(k); setN(3); }} aria-pressed={lang === k}
              className={`h-8 min-w-8 rounded-lg px-2 text-xs font-semibold transition ${lang === k ? "bg-accent text-ink" : "bg-paper text-ink/70 hover:text-ink"}`}>{L[k].label}</button>
          ))}
        </div>
      </div>
      <div className="flex h-60 flex-col justify-end gap-2 overflow-hidden" aria-live="polite">
        {msgs.slice(0, n).slice(-4).map(([from, text], i) => (
          <div key={`${lang}-${n}-${i}`} className={`animate-pop max-w-[85%] rounded-2xl px-3 py-2 text-sm ${from === "ai" ? "self-start bg-paper" : "self-end bg-brand text-white"}`}>
            {text}{from === "lead" && <CheckCheck size={12} className="ml-1 inline text-sky-200" />}
          </div>
        ))}
        {next && next[0] === "ai" && <div className="typing self-start rounded-2xl bg-paper px-3 py-3"><span /><span /><span /></div>}
      </div>
    </div>
  );
}
